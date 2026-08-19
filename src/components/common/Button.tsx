import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark' | 'whatsapp'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-soft hover:shadow-lift hover:-translate-y-0.5',
  secondary: 'bg-white text-ink border border-rose-100 shadow-sm hover:border-rose-200 hover:shadow-soft',
  ghost: 'text-rose-600 hover:bg-rose-50',
  dark: 'bg-ink text-white hover:bg-ink/90 shadow-lift',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#1fb959] shadow-soft hover:-translate-y-0.5',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:px-6',
  lg: 'px-6 py-3.5 text-base sm:px-8 sm:py-4',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
}

export function Button({ variant = 'primary', size = 'md', fullWidth, className, children, ...rest }: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      {...rest}
    >
      {children}
    </button>
  )
}

interface ButtonLinkProps {
  to: string
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  className?: string
  children: ReactNode
  external?: boolean
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  fullWidth,
  className,
  children,
  external,
}: ButtonLinkProps) {
  const cls = cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  )
}