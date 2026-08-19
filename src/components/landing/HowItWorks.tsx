import { Container } from '@/components/common/Container'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'

const STEPS = [
  {
    emoji: '❤️',
    step: '01',
    title: 'Choose Your Surprise',
    description: 'Pick from birthdays, proposals, farewells and more — or go fully custom.',
  },
  {
    emoji: '📸',
    step: '02',
    title: 'Share Your Memories',
    description: 'Upload photos, videos, music and write the message that says it all.',
  },
  {
    emoji: '✨',
    step: '03',
    title: 'We Create Your Website',
    description: 'Our team designs a beautiful surprise website just for them, within 48 hours.',
  },
  {
    emoji: '🎁',
    step: '04',
    title: 'Send The Surprise',
    description: 'Get your private link, share it on WhatsApp or Instagram, and watch the magic.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Surprising them is"
            highlight="this simple"
            subtitle="Four tiny steps between you and the most unforgettable gift they’ll ever open."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.step} delay={i * 90}>
              <div className="group relative h-full rounded-3xl border border-rose-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="absolute right-5 top-5 font-display text-4xl font-extrabold text-rose-50 transition-colors group-hover:text-rose-100">
                  {step.step}
                </span>
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 text-2xl">
                  {step.emoji}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}