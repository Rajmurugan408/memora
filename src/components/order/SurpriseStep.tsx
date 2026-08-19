import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { SURPRISES } from '@/data/catalog'
import type { SurpriseType } from '@/types'
import { cn } from '@/utils/cn'

interface SurpriseStepProps {
  value: SurpriseType | null
  onChange: (id: SurpriseType) => void
  onNext: () => void
}

export function SurpriseStep({ value, onChange, onNext }: SurpriseStepProps) {
  return (
    <div className="animate-fade-in">
      <div className="mb-7 text-center">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">What’s the occasion?</h2>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">Pick the surprise you want to create.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SURPRISES.map((s) => {
          const selected = value === s.id
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onChange(s.id)}
              aria-pressed={selected}
              className={cn(
                'group relative flex items-start gap-3.5 rounded-3xl border-2 p-4 text-left transition-all duration-200 sm:p-5',
                selected
                  ? 'border-rose-500 bg-rose-50/80 shadow-soft'
                  : 'border-rose-100 bg-white shadow-sm hover:-translate-y-0.5 hover:border-rose-200 hover:shadow-lift',
              )}
            >
              <span
                className={cn(
                  'flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-xl transition-transform duration-200 group-hover:scale-105 sm:size-14 sm:text-2xl',
                  s.gradient,
                )}
              >
                {s.emoji}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-bold text-ink sm:text-base">{s.title}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-ink/55 sm:text-[13px]">{s.description}</span>
              </span>
              <span
                className={cn(
                  'absolute right-3.5 top-3.5 flex size-5 items-center justify-center rounded-full border-2 transition-all',
                  selected ? 'border-rose-500 bg-rose-500' : 'border-rose-200 bg-white group-hover:border-rose-300',
                )}
              >
                {selected && <Check className="size-3 text-white" strokeWidth={3.5} />}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-8 flex justify-end">
        <Button onClick={onNext} disabled={!value} size="lg">
          Continue
          <ArrowRight className="size-5" />
        </Button>
      </div>
    </div>
  )
}