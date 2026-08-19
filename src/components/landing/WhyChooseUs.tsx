import { Heart, ShieldCheck, Sparkles, Timer, Wallet, Zap } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'

const FEATURES = [
  {
    icon: Heart,
    title: 'Made with real emotion',
    description: 'Every website is crafted by hand — your photos, your words, your story.',
    color: 'text-rose-600 bg-rose-100',
  },
  {
    icon: Zap,
    title: 'Delivered within 48 hours',
    description: 'Order today, get your private link before the big day. Rush delivery available.',
    color: 'text-amber-600 bg-amber-100',
  },
  {
    icon: ShieldCheck,
    title: 'Private & secure',
    description: 'Your surprise stays a secret. Only you and your loved one get the link.',
    color: 'text-emerald-600 bg-emerald-100',
  },
  {
    icon: Wallet,
    title: 'Pay after confirmation',
    description: 'We confirm everything on WhatsApp first. No advance without a proper chat.',
    color: 'text-sky-600 bg-sky-100',
  },
  {
    icon: Sparkles,
    title: 'Personalized to the core',
    description: 'Names, songs, inside jokes, memories — everything is custom-made for them.',
    color: 'text-violet-600 bg-violet-100',
  },
  {
    icon: Timer,
    title: 'Works on every phone',
    description: 'Opens beautifully on any phone, tablet or laptop — no app needed.',
    color: 'text-pink-600 bg-pink-100',
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-gradient-to-b from-transparent via-amber-50/50 to-transparent py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Memora"
            title="Why thousands choose"
            highlight="Memora"
            subtitle="Because a website is not a card — it’s an experience they can replay forever."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 80}>
              <div className="group h-full rounded-3xl border border-rose-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                <span className={`flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${feature.color}`}>
                  <feature.icon className="size-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}