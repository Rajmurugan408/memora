import { ArrowRight, MessageCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Reveal } from '@/components/common/Reveal'
import { ButtonLink } from '@/components/common/Button'
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '@/utils/whatsapp'

export function CTA() {
  return (
    <section className="pb-20 pt-8 sm:pb-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -left-20 -top-24 size-72 rounded-full bg-rose-600/30 blur-3xl" />
              <div className="absolute -bottom-24 -right-16 size-72 rounded-full bg-purple-600/30 blur-3xl" />
              <div className="absolute left-1/2 top-1/2 h-64 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-3xl" />
            </div>

            <div className="relative">
              <span className="text-5xl">💝</span>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                Someone’s big day is coming.
                <span className="text-gradient block">Make it unforgettable.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-lg">
                The best gifts aren’t bought — they’re made. Start your surprise today and give them a memory
                they’ll replay forever.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink to="/create" size="lg" className="w-full sm:w-auto">
                  Create Your Surprise
                  <ArrowRight className="size-5" />
                </ButtonLink>
                <ButtonLink
                  to={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                  external
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="size-5" />
                  Ask on WhatsApp
                </ButtonLink>
              </div>
              <p className="mt-6 text-xs font-medium text-white/50">
                Starting at ₹299 · Free revisions · 48-hour delivery
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}