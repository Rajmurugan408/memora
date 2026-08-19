import { Link } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Page Not Found | Memora')

  return (
    <section className="flex min-h-[60vh] items-center py-16">
      <Container>
        <div className="mx-auto max-w-md text-center">
          <p className="text-6xl">🥀</p>
          <h1 className="mt-6 font-display text-3xl font-extrabold text-ink">Oops, this page got lost</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            The page you’re looking for doesn’t exist — but your surprise ideas do.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-7 py-3.5 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
          >
            Back to Home
          </Link>
        </div>
      </Container>
    </section>
  )
}