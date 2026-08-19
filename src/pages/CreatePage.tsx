import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { Stepper, ORDER_STEPS } from '@/components/order/Stepper'
import { SurpriseStep } from '@/components/order/SurpriseStep'
import { PackageStep } from '@/components/order/PackageStep'
import { CustomerStep } from '@/components/order/CustomerStep'
import { RecipientStep } from '@/components/order/RecipientStep'
import { UploadStep } from '@/components/order/UploadStep'
import { ReviewStep } from '@/components/order/ReviewStep'
import { useUploadManager } from '@/hooks/useUploadManager'
import { usePageMeta } from '@/hooks/usePageMeta'
import { createOrder } from '@/services/orders'
import { removeOrderFiles } from '@/services/files'
import { FILE_LIMITS } from '@/data/catalog'
import type { FileType, OrderFormData, SurpriseType } from '@/types'

const STORAGE_KEY = 'memora-order-draft'
const ORDER_ID_KEY = 'memora-order-client-id'

const EMPTY_FORM: OrderFormData = {
  surprise: null,
  package: null,
  customerName: '',
  phone: '',
  email: '',
  recipientName: '',
  recipientNickname: '',
  relationship: '',
  eventDate: '',
  personalMessage: '',
  favoriteSong: '',
  specialMemory: '',
  customQuote: '',
}

function loadDraft(): OrderFormData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_FORM
    return { ...EMPTY_FORM, ...(JSON.parse(raw) as Partial<OrderFormData>) }
  } catch {
    return EMPTY_FORM
  }
}

function getOrCreateClientOrderId(): string {
  try {
    const existing = localStorage.getItem(ORDER_ID_KEY)
    if (existing && /^[0-9a-f-]{36}$/i.test(existing)) return existing
  } catch {
    /* ignore */
  }
  const id = crypto.randomUUID()
  try {
    localStorage.setItem(ORDER_ID_KEY, id)
  } catch {
    /* ignore */
  }
  return id
}

export default function CreatePage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<OrderFormData>(loadDraft)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [prefillApplied, setPrefillApplied] = useState(false)

  const [clientOrderId] = useState(getOrCreateClientOrderId)
  const uploads = useUploadManager(clientOrderId)

  usePageMeta('Create Your Surprise | Memora', 'Order your personalized surprise website in 6 easy steps.')

  useEffect(() => {
    const saved = JSON.stringify(form)
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, saved)
      } catch {
        /* ignore */
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [form])

  // Support ?package=basic|premium|ultimate|custom deep links from pricing cards
  useEffect(() => {
    if (prefillApplied) return
    const pkg = params.get('package')
    const type = params.get('type')
    setForm((prev) => ({
      ...prev,
      package: (pkg as OrderFormData['package']) ?? prev.package,
      surprise: (type as OrderFormData['surprise']) ?? prev.surprise,
    }))
    setPrefillApplied(true)
  }, [params, prefillApplied])

  const patchForm = useCallback((patch: Partial<OrderFormData>) => {
    setForm((prev) => ({ ...prev, ...patch }))
  }, [])

  const next = useCallback(() => {
    setStep((s) => Math.min(s + 1, ORDER_STEPS.length - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const back = useCallback(() => {
    setStep((s) => Math.max(s - 1, 0))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const jumpTo = useCallback((target: number) => {
    if (target < step) {
      setStep(target)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [step])

  const validateAdd = useCallback((fileType: FileType, file: File): string | null => {
    const limits = FILE_LIMITS[fileType]
    const allowed = limits.accept.split(',')
    if (!allowed.includes(file.type)) return `Invalid file type: ${file.type || 'unknown'}`
    if (file.size > limits.maxSizeMB * 1024 * 1024) {
      return `${file.name} is larger than ${limits.maxSizeMB} MB`
    }
    return null
  }, [])

  const handleAddFiles = useCallback(
    (fileType: FileType, files: File[]) => {
      const accepted: File[] = []
      for (const file of files) {
        const error = validateAdd(fileType, file)
        if (error) {
          alert(error)
        } else {
          accepted.push(file)
        }
      }
      if (accepted.length) {
        const existing = uploads.pending.filter((p) => p.fileType === fileType).length
        const max = FILE_LIMITS[fileType].maxFiles
        const room = Math.max(0, max - existing)
        uploads.addFiles(accepted.slice(0, room), fileType)
        if (accepted.length > room) alert(`You can upload up to ${max} ${fileType}s in one order.`)
      }
    },
    [uploads, validateAdd],
  )

  const handleSubmit = useCallback(async () => {
    setSubmitting(true)
    setSubmitError(null)
    const uploaded = uploads.getUploaded()
    const result = await createOrder(form, clientOrderId, uploaded)

    if (!result.order) {
      // Clean up orphaned uploads so nothing is left behind
      await removeOrderFiles(clientOrderId, uploaded.map((u) => u.storage_path)).catch(() => undefined)
      setSubmitError(result.error ?? 'Something went wrong. Please try again.')
      setSubmitting(false)
      return
    }

    try {
      localStorage.removeItem(STORAGE_KEY)
      localStorage.removeItem(ORDER_ID_KEY)
    } catch {
      /* ignore */
    }
    navigate('/success', {
      state: {
        orderId: result.order.order_number,
        surpriseEmoji:
          (form.surprise
            ? ({ birthday: '🎂', anniversary: '❤️', proposal: '💍', best_friend: '👫', farewell: '🎓', crush: '💌', family: '👨‍👩‍👧', friendship_day: '🎉', valentines: '💑', countdown: '⏳' } as Record<SurpriseType, string>)[
                form.surprise
              ]
            : '🎉') ?? '🎉',
      },
      replace: true,
    })
  }, [form, navigate, uploads])

  const summaryCounts = useMemo(
    () => ({
      photos: uploads.pending.filter((p) => p.fileType === 'photo' && p.status === 'done').length,
      videos: uploads.pending.filter((p) => p.fileType === 'video' && p.status === 'done').length,
      audio: uploads.pending.filter((p) => p.fileType === 'audio' && p.status === 'done').length,
    }),
    [uploads.pending],
  )

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-br from-rose-200/60 to-amber-100/50 blur-3xl" />
      </div>

      <Container className="relative py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 sm:mb-10">
            <Stepper current={step} />
          </div>

          <div className="mb-6 text-center text-xs font-semibold text-ink/40 sm:hidden">
            Step {step + 1} of {ORDER_STEPS.length} · {ORDER_STEPS[step]}
          </div>

          {step === 0 && <SurpriseStep value={form.surprise} onChange={(s) => patchForm({ surprise: s })} onNext={next} />}
          {step === 1 && <PackageStep value={form.package} onChange={(p) => patchForm({ package: p })} onNext={next} onBack={back} />}
          {step === 2 && <CustomerStep data={form} onChange={patchForm} onNext={next} onBack={back} />}
          {step === 3 && <RecipientStep data={form} onChange={patchForm} onNext={next} onBack={back} />}
          {step === 4 && (
            <UploadStep
              uploads={uploads}
              onNext={next}
              onBack={back}
              onAddFiles={handleAddFiles}
              submitting={submitting}
            />
          )}
          {step === 5 && (
            <ReviewStep
              form={form}
              uploadedCount={summaryCounts}
              onEdit={jumpTo}
              onBack={back}
              onSubmit={handleSubmit}
              submitting={submitting}
              error={submitError}
            />
          )}
        </div>
      </Container>
    </section>
  )
}