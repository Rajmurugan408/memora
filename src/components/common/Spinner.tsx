import { cn } from '@/utils/cn'

interface SpinnerProps {
  className?: string
}

export function Spinner({ className }: SpinnerProps) {
  return (
    <span
      className={cn(
        'inline-block size-5 animate-spin rounded-full border-2 border-rose-600 border-t-transparent',
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  )
}

export function PageLoader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <Spinner className="size-8 border-rose-300" />
      <p className="text-sm font-medium text-ink/50">{label}</p>
    </div>
  )
}

export function FullPageLoader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-cream">
      <Spinner className="size-9" />
      <p className="text-sm font-semibold text-ink/50">Loading your surprise…</p>
    </div>
  )
}