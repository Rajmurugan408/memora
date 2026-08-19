import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  highlight?: string
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
}

export function SectionHeading({ eyebrow, title, highlight, subtitle, align = 'center', className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-10 sm:mb-14', align === 'center' ? 'text-center' : 'text-left', className)}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-rose-600">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && <p className="mx-auto mt-4 max-w-2xl text-base text-ink/60 sm:text-lg">{subtitle}</p>}
    </div>
  )
}