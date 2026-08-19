import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { ButtonLink } from '@/components/common/Button'
import { cn } from '@/utils/cn'

const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works', id: 'how-it-works' },
  { label: 'Surprises', href: '/#surprises', id: 'surprises' },
  { label: 'Pricing', href: '/#pricing', id: 'pricing' },
  { label: 'FAQ', href: '/#faq', id: 'faq' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  /**
   * SPA-safe section link click:
   * - already on the home page → smooth scroll, no reload
   * - anywhere else → React Router navigates to /#section, and PublicLayout
   *   scrolls to the section after the home page renders
   */
  const handleSectionClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false)
    if (location.pathname === '/') {
      event.preventDefault()
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled ? 'glass shadow-soft' : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[4.5rem] sm:px-6 lg:px-8" aria-label="Main">
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={(e) => handleSectionClick(e, link.id)}
              className="text-sm font-semibold text-ink/70 transition-colors hover:text-rose-600"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink to="/#surprises" size="sm" variant="secondary">
            Explore Surprises
          </ButtonLink>
          <ButtonLink to="/create" size="sm">
            Create a Surprise
          </ButtonLink>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-2xl border border-rose-100 bg-white text-ink shadow-sm lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-4 mb-4 overflow-hidden rounded-3xl border border-rose-100 bg-white/95 p-4 shadow-lift backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => handleSectionClick(e, link.id)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink/80 transition-colors hover:bg-rose-50 hover:text-rose-600"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-rose-50 pt-4">
              <ButtonLink to="/create" fullWidth>
                Create a Surprise
              </ButtonLink>
              <Link
                to="/#surprises"
                onClick={() => {
                  setOpen(false)
                  if (location.pathname === '/') {
                    document.getElementById('surprises')?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                Explore Surprises
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}