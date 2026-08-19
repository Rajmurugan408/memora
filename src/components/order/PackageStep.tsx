import { ArrowLeft, ArrowRight, Check, Crown } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { PACKAGES } from '@/data/catalog'
import type { PackageId } from '@/types'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/format'

interface PackageStepProps {
  value: PackageId | null
  onChange: (id: PackageId) => void
  onNext: () => void
  onBack: () => void
}

export function PackageStep({ value, onChange, onNext, onBack }: PackageStepProps) {
  return (
    <div className="animate-fade-in">
      <div className="mb-7 text-center">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Choose your package</h2>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">Every package is fully personalized for your person.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PACKAGES.map((pkg) => {
          const selected = value === pkg.id
          return (
            <button
              key={pkg.id}
              type="button"
              onClick={() => onChange(pkg.id)}
              aria-pressed={selected}
              className={cn(
                'relative flex h-full flex-col rounded-[1.75rem] border-2 p-6 text-left transition-all duration-200',
                selected
                  ? 'border-rose-500 bg-rose-50/80 shadow-soft'
                  : 'border-rose-100 bg-white shadow-sm hover:-translate-y-1 hover:border-rose-200 hover:shadow-lift',
              )}
            >
              {pkg.popular && (
                <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-soft">
                  <Crown className="size-3" /> Most Popular
                </span>
              )}
              <div className="flex items-center gap-3">
                <span className="text-2xl">{pkg.emoji}</span>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">{pkg.name}</h3>
                  <p className="text-xs text-ink/50">{pkg.tagline}</p>
                </div>
              </div>
              <p className="mt-4 font-display text-3xl font-extrabold text-ink">{pkg.priceLabel}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-ink/70">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-rose-500" strokeWidth={3} />
                    {f}
                  </li>
                ))}
              </ul>
              <span
                className={cn(
                  'mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold transition-all',
                  selected ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-soft' : 'bg-rose-50 text-rose-600',
                )}
              >
                {formatCurrency(pkg.price)} {pkg.id === 'custom' ? '+' : ''}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <Button onClick={onNext} disabled={!value} size="lg">
          Continue
          <ArrowRight className="size-5" />
        </Button>
      </div>
    </div>
  )
}