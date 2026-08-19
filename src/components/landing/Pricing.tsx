import { Check, Crown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { PACKAGES } from '@/data/catalog'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/format'

const accentStyles = {
  rose: 'from-rose-500 to-pink-500',
  red: 'from-rose-600 to-red-500',
  violet: 'from-violet-500 to-purple-600',
  amber: 'from-amber-400 to-orange-500',
}

const checkStyles = {
  rose: 'bg-rose-100 text-rose-600',
  red: 'bg-red-100 text-red-600',
  violet: 'bg-violet-100 text-violet-600',
  amber: 'bg-amber-100 text-amber-600',
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Honest prices,"
            highlight="happy surprises"
            subtitle="No hidden charges. Pay only after we confirm your order on WhatsApp."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 80}>
              <div
                className={cn(
                  'relative flex h-full flex-col rounded-[1.75rem] border bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7',
                  pkg.popular
                    ? 'border-rose-200 shadow-lift ring-2 ring-rose-500/40'
                    : 'border-rose-100 shadow-sm hover:shadow-lift',
                )}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-soft">
                    <Crown className="size-3.5" /> Most Popular
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <span className={cn('flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-xl', accentStyles[pkg.accent])}>
                    {pkg.emoji}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{pkg.name}</h3>
                    <p className="text-xs font-medium text-ink/50">{pkg.tagline}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-ink">{pkg.priceLabel}</span>
                  {pkg.id === 'custom' && <span className="ml-1 text-sm font-medium text-ink/50">/ project</span>}
                  {pkg.id !== 'custom' && <span className="ml-1 text-sm font-medium text-ink/50">/ one-time</span>}
                </div>

                <ul className="mt-6 flex-1 space-y-2.5">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink/70">
                      <span className={cn('mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full', checkStyles[pkg.accent])}>
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/create?package=${pkg.id}`}
                  className={cn(
                    'mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition-all duration-200 active:scale-[0.98]',
                    pkg.popular
                      ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-soft hover:shadow-lift'
                      : 'border border-rose-200 bg-white text-rose-600 hover:border-rose-300 hover:bg-rose-50',
                  )}
                >
                  Choose Package · {formatCurrency(pkg.price)}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-sm text-ink/50">
            Not sure which one?{' '}
            <span className="font-semibold text-rose-600">Message us on WhatsApp</span> and we’ll recommend the
            perfect fit for your budget.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}