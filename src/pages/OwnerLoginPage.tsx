import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Lock, ShieldCheck, User } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { Spinner } from '@/components/common/Spinner'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useOwnerAuth } from '@/hooks/useOwnerAuth'
import { isOwnerAuthConfigured, loginOwner, getOwnerAuthMode } from '@/services/ownerAuth'
import { cn } from '@/utils/cn'

export default function OwnerLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { loading: sessionLoading, authenticated } = useOwnerAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  usePageMeta('Owner Login | Memora')

  const authConfigured = isOwnerAuthConfigured()
  const mode = getOwnerAuthMode()

  // Already signed in? Straight to the dashboard.
  useEffect(() => {
    if (!sessionLoading && authenticated) {
      navigate('/admin/dashboard', { replace: true })
    }
  }, [sessionLoading, authenticated, navigate])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setError(null)

    if (!authConfigured) {
      setError(
        'Owner login is not configured yet. For local development, add VITE_ADMIN_USERNAME and VITE_ADMIN_PASSWORD to your .env file (see .env.example).',
      )
      return
    }

    setSubmitting(true)
    const result = await loginOwner(username, password)
    setSubmitting(false)

    if (!result.ok) {
      setError(result.error ?? 'Invalid username or password.')
      return
    }

    const from = (location.state as { from?: string } | null)?.from
    navigate(from?.startsWith('/admin') ? from : '/admin/dashboard', { replace: true })
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 via-cream to-amber-50 px-4 py-12">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-br from-rose-200/60 to-amber-100/50 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 size-72 rounded-full bg-gradient-to-br from-amber-100/50 to-rose-200/40 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-md">
          <div className="mb-8 text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-rose-500 to-rose-700 shadow-lift">
              <LayoutDashboard className="size-7 text-white" />
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink">MEMORA</h1>
            <p className="mt-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
              Owner Dashboard
            </p>
            <p className="mt-2 text-sm text-ink/55">Sign in to manage incoming surprise orders.</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-[1.75rem] border border-rose-100 bg-white/90 p-7 shadow-lift backdrop-blur-xl sm:p-8"
          >
            <div>
              <label htmlFor="owner-username" className="mb-1.5 block text-sm font-semibold text-ink">
                Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/30" />
                <input
                  id="owner-username"
                  type="text"
                  required
                  autoComplete="username"
                  placeholder={mode === 'supabase' ? 'you@example.com' : 'Your username'}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-2xl border border-rose-100 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-ink/35 shadow-sm transition-all focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="owner-password" className="mb-1.5 block text-sm font-semibold text-ink">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/30" />
                <input
                  id="owner-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-rose-100 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-ink/35 shadow-sm transition-all focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-100"
                />
              </div>
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <Button type="submit" fullWidth size="lg" disabled={submitting || sessionLoading}>
              {submitting ? <Spinner className="border-white/60" /> : 'Login'}
            </Button>

            {authConfigured && (
              <div className="flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-ink/45">
                <ShieldCheck className="size-3.5" />
                <span
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-2.5 py-1',
                    mode === 'supabase' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700',
                  )}
                >
                  {mode === 'supabase' ? 'Secure login · Supabase Auth' : 'Local development login'}
                </span>
              </div>
            )}
          </form>

          <p className="mt-6 text-center text-xs text-ink/40">
            Protected area — only the Memora owner can access orders and revenue.
          </p>
        </div>
      </Container>
    </section>
  )
}