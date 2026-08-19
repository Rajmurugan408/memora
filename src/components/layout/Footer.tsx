import { Link } from 'react-router-dom'
import { Camera, Heart, Mail, MessageCircle } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { Container } from '@/components/common/Container'
import { BUSINESS, SITE_NAME } from '@/config'
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '@/utils/whatsapp'

const LINKS = [
  { label: 'Create a Surprise', href: '/create' },
  { label: 'Surprise Types', href: '/#surprises' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'FAQ', href: '/#faq' },
]

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-rose-100 bg-white">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/60">
              Personalized surprise websites filled with memories, messages, music and magic —
              crafted with love for the people you care about.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex size-10 items-center justify-center rounded-2xl bg-[#25D366]/10 text-[#1fb959] transition-colors hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="size-5" />
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                aria-label="Email"
                className="flex size-10 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
              >
                <Mail className="size-5" />
              </a>
              <a
                href={`https://instagram.com/${BUSINESS.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 transition-colors hover:bg-amber-400 hover:text-white"
              >
                <Camera className="size-5" />
              </a>
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-ink/40">Explore</h3>
            <ul className="mt-4 space-y-3">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm font-medium text-ink/70 transition-colors hover:text-rose-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-ink/40">Popular Surprises</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {[
                '🎂 Birthday',
                '❤️ Anniversary',
                '💍 Proposal',
                '👫 Best Friend',
                '🎓 Farewell',
                '💌 Confession',
                '💑 Valentine’s',
                '⏳ Countdown',
              ].map((s) => (
                <li key={s} className="text-sm font-medium text-ink/70">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-rose-50 pt-8 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-ink/50">
            © {year} {SITE_NAME}. Made with
            <Heart className="size-3.5 fill-rose-500 text-rose-500" />
            for the people you love.
          </p>
          <p className="text-xs text-ink/40">Personalized surprise websites · India</p>
        </div>
      </Container>
    </footer>
  )
}