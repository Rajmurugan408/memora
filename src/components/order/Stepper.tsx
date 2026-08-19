import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'

export const ORDER_STEPS = ['Surprise', 'Package', 'Your Details', 'Recipient', 'Uploads', 'Review'] as const

export type OrderStepIndex = number

interface StepperProps {
  current: number
  onStepClick?: (step: number) => void
}

export function Stepper({ current }: StepperProps) {
  return (
    <ol className="flex items-center gap-1 sm:gap-2" aria-label="Order progress">
      {ORDER_STEPS.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={label} className={cn('flex items-center', i < ORDER_STEPS.length - 1 && 'flex-1')}>
            <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2">
              <span
                role={active ? 'status' : undefined}
                aria-current={active ? 'step' : undefined}
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 sm:size-9 sm:text-sm',
                  done && 'bg-emerald-500 text-white',
                  active && 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-soft ring-4 ring-rose-200',
                  !done && !active && 'bg-rose-50 text-ink/35',
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} /> : i + 1}
              </span>
              <span
                className={cn(
                  'hidden text-[11px] font-semibold sm:block sm:text-xs',
                  active ? 'text-rose-600' : done ? 'text-emerald-600' : 'text-ink/35',
                )}
              >
                {label}
              </span>
            </div>
            {i < ORDER_STEPS.length - 1 && (
              <span
                className={cn('mx-1 h-0.5 flex-1 rounded-full transition-colors duration-300 sm:mx-2', i < current ? 'bg-emerald-400' : 'bg-rose-100')}
                aria-hidden="true"
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}