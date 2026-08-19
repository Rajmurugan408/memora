import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2, Home, MessageCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { ButtonLink } from '@/components/common/Button'
import { usePageMeta } from '@/hooks/usePageMeta'
import { whatsappLink } from '@/utils/whatsapp'

interface SuccessState {
  orderId?: string
  surpriseEmoji?: string
}

export default function SuccessPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = (location.state ?? {}) as SuccessState

  usePageMeta('Order Received 🎉 | Memora')

  useEffect(() => {
    if (!state.orderId) {
      navigate('/', { replace: true })
    }
  }, [state.orderId, navigate])

  if (!state.orderId) return null

  const message = `Hi! I just placed an order (${state.orderId}) for a surprise website. Please confirm it.`

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 h-96 w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-br from-rose-200/70 to-amber-100/60 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lift">
            <CheckCircle2 className="size-12 text-white" />
          </div>

          <h1 className="mt-8 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            {state.surpriseEmoji} Your request has been received!
          </h1>

          <div className="mt-6 rounded-3xl border border-rose-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-ink/60">Your Order ID</p>
            <p className="mt-1 font-display text-2xl font-extrabold tracking-wide text-rose-600 sm:text-3xl">
              {state.orderId}
            </p>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink/60 sm:text-base">
            We’ll contact you on <strong className="text-ink">WhatsApp or email</strong> to confirm your order
            and payment within a few hours. Keep an eye on your phone!
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink to={whatsappLink(message)} external variant="whatsapp" size="lg" className="w-full sm:w-auto">
              <MessageCircle className="size-5" />
              Contact Us on WhatsApp
            </ButtonLink>
            <ButtonLink to="/" variant="secondary" size="lg" className="w-full sm:w-auto">
              <Home className="size-4" />
              Back to Home
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => navigate('/create')}
            className="mt-6 text-sm font-semibold text-rose-600 hover:text-rose-700"
          >
            Create another surprise →
          </button>
        </div>
      </Container>
    </section>
  )
}