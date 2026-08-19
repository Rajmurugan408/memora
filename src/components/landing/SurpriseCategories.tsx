import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { SURPRISES } from '@/data/catalog'
import { cn } from '@/utils/cn'

export function SurpriseCategories() {
  return (
    <section id="surprises" className="scroll-mt-20 bg-gradient-to-b from-transparent via-rose-50/60 to-transparent py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Surprise types"
            title="A surprise for"
            highlight="every moment"
            subtitle="Ten ready-made themes — or a fully custom creation, designed from scratch for your person."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SURPRISES.map((surprise, i) => (
            <Reveal key={surprise.id} delay={(i % 5) * 70}>
              <div className="group flex h-full flex-col rounded-3xl border border-rose-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-200 hover:shadow-lift">
                <div
                  className={cn(
                    'flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl shadow-soft transition-transform duration-300 group-hover:scale-110',
                    surprise.gradient,
                  )}
                >
                  {surprise.emoji}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{surprise.title}</h3>
                <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-ink/55">{surprise.description}</p>
                <Link
                  to="/create"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-rose-600 transition-colors hover:text-rose-700"
                >
                  Create Now
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}