import { ArrowLeft, MessageCircle, Pencil, Send } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { SURPRISE_MAP, PACKAGE_MAP } from '@/data/catalog'
import type { OrderFormData } from '@/types'
import { formatDate, formatIndianPhone } from '@/utils/format'
import { cn } from '@/utils/cn'
import { whatsappLink } from '@/utils/whatsapp'

interface ReviewStepProps {
  form: OrderFormData
  uploadedCount: { photos: number; videos: number; audio: number }
  onEdit: (step: number) => void
  onBack: () => void
  onSubmit: () => void
  submitting: boolean
  error: string | null
}

function ReviewRow({ label, value, muted }: { label: string; value?: string | null; muted?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <span className="text-sm text-ink/50">{label}</span>
      <span className={cn('text-right text-sm font-semibold text-ink', muted && 'text-ink/60')}>
        {value || '—'}
      </span>
    </div>
  )
}

function ReviewSection({
  title,
  step,
  onEdit,
  children,
}: {
  title: string
  step: number
  onEdit: (step: number) => void
  children: React.ReactNode
}) {
  return (
    <section className="rounded-3xl border border-rose-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-2 flex items-center justify-between border-b border-rose-50 pb-3">
        <h3 className="font-display text-sm font-bold uppercase tracking-widest text-ink/60">{title}</h3>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-50"
        >
          <Pencil className="size-3.5" /> Edit
        </button>
      </div>
      {children}
    </section>
  )
}

export function ReviewStep({ form, uploadedCount, onEdit, onBack, onSubmit, submitting, error }: ReviewStepProps) {
  const surprise = form.surprise ? SURPRISE_MAP[form.surprise] : null
  const pkg = form.package ? PACKAGE_MAP[form.package] : null

  return (
    <div className="animate-fade-in mx-auto max-w-2xl">
      <div className="mb-7 text-center">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Almost there 🎉</h2>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">
          One last look before we start creating their surprise.
        </p>
      </div>

      <div className="space-y-5">
        <ReviewSection title="Surprise & Package" step={0} onEdit={onEdit}>
          <ReviewRow label="Surprise" value={surprise ? `${surprise.emoji} ${surprise.title}` : ''} />
          <ReviewRow label="Package" value={pkg ? `${pkg.emoji} ${pkg.name}` : ''} />
          <ReviewRow label="Price" value={pkg ? `₹${pkg.price.toLocaleString('en-IN')}` : ''} />
        </ReviewSection>

        <ReviewSection title="Your Details" step={2} onEdit={onEdit}>
          <ReviewRow label="Name" value={form.customerName} />
          <ReviewRow label="WhatsApp" value={formatIndianPhone(form.phone)} />
          <ReviewRow label="Email" value={form.email} />
        </ReviewSection>

        <ReviewSection title="Recipient" step={3} onEdit={onEdit}>
          <ReviewRow label="Name" value={form.recipientName} />
          <ReviewRow label="Nickname" value={form.recipientNickname} muted />
          <ReviewRow label="Relationship" value={form.relationship} muted />
          <ReviewRow label="Event Date" value={formatDate(form.eventDate)} />
        </ReviewSection>

        <ReviewSection title="Their Message" step={3} onEdit={onEdit}>
          <p className="py-2.5 text-sm leading-relaxed text-ink/80">“{form.personalMessage}”</p>
          {form.favoriteSong && <ReviewRow label="Favorite Song" value={form.favoriteSong} muted />}
          {form.specialMemory && <ReviewRow label="Special Memory" value={form.specialMemory} muted />}
          {form.customQuote && <ReviewRow label="Custom Quote" value={form.customQuote} muted />}
        </ReviewSection>

        <ReviewSection title="Uploaded Content" step={4} onEdit={onEdit}>
          <ReviewRow label="Photos" value={String(uploadedCount.photos)} />
          <ReviewRow label="Videos" value={String(uploadedCount.videos)} />
          <ReviewRow label="Music" value={String(uploadedCount.audio)} />
        </ReviewSection>
      </div>

      {error && (
        <div className="mt-5">
          <Alert variant="error" title="Could not submit your order">
            {error}
          </Alert>
        </div>
      )}

      <div className="mt-8 rounded-3xl bg-ink p-5 text-center sm:p-6">
        <p className="text-sm font-semibold text-white">Total</p>
        <p className="mt-1 font-display text-3xl font-extrabold text-white">
          {pkg ? `₹${pkg.price.toLocaleString('en-IN')}` : '—'}
        </p>
        <p className="mt-2 text-xs text-white/60">
          Payment is collected after we confirm your order on WhatsApp.
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <Button variant="ghost" onClick={onBack} disabled={submitting}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <Button onClick={onSubmit} size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? 'Submitting your surprise…' : 'Submit Order'}
          {!submitting && <Send className="size-4" />}
        </Button>
      </div>

      {error && (
        <div className="mt-5">
          <Alert variant="error" title="Could not submit your order">
            {error}
          </Alert>
          <a
            href={whatsappLink(`Hi! I tried placing an order but it failed. Here are my details — Name: ${form.customerName || '—'}, Phone: ${form.phone || '—'}, ${form.surprise ? SURPRISE_MAP[form.surprise].title : 'Surprise: —'}, ${pkg ? pkg.name : 'Package: —'}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 sm:w-auto"
          >
            <MessageCircle className="size-4" />
            Contact Us on WhatsApp
          </a>
        </div>
      )}
    </div>
  )
}