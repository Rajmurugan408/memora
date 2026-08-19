import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { SITE_NAME } from '@/config'
import { cn } from '@/utils/cn'

interface LogoProps {
  className?: string
  to?: string
}

export function Logo({ className, to = '/' }: LogoProps) {
  return (
    <Link to={to} className={cn('group inline-flex items-center gap-2.5', className)} aria-label={SITE_NAME}>
      <span className="relative flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-rose-700 shadow-soft">
        <Heart className="size-5 fill-white text-white" />
        <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-white bg-amber-400" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-ink">
        {SITE_NAME}
        <span className="text-rose-600">.</span>
      </span>
    </Link>
  )
}