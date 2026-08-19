import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, LogOut, Menu, Package, X } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { logoutOwner } from '@/services/ownerAuth'
import { useOwnerAuth } from '@/hooks/useOwnerAuth'
import { cn } from '@/utils/cn'

const NAV = [{ label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard, end: true }]

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const { username } = useOwnerAuth()

  const handleSignOut = async () => {
    await logoutOwner()
    navigate('/admin', { replace: true })
  }

  const navContent = (
    <>
      <div className="px-2 pb-6">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-slate-400">Memora</p>
        <p className="text-xs text-slate-500">Owner Dashboard · Orders</p>
      </div>
      <nav className="flex flex-col gap-1.5" aria-label="Owner">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors',
                isActive ? 'bg-rose-600 text-white shadow-soft' : 'text-slate-600 hover:bg-rose-50 hover:text-rose-600',
              )
            }
          >
            <item.icon className="size-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={handleSignOut}
        className="mt-auto flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
      >
        <LogOut className="size-5" />
        Logout
      </button>
    </>
  )

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-100 bg-white p-4 lg:flex">
        {navContent}
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-slate-100 bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-rose-700">
            <Package className="size-4 text-white" />
          </span>
          <p className="font-display text-sm font-bold text-ink">Memora Owner Dashboard</p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex size-10 items-center justify-center rounded-xl border border-slate-100 text-slate-600"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)}>
          <aside
            className="absolute inset-y-0 right-0 flex w-72 flex-col bg-white p-4 shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            {navContent}
          </aside>
        </div>
      )}

      <main className="flex-1 px-4 pb-16 pt-20 sm:px-6 lg:ml-64 lg:pt-8">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          {username && (
            <div className="mb-6 hidden items-center justify-between lg:flex">
              <h1 className="font-display text-xl font-bold text-ink">Memora Owner Dashboard</h1>
              <p className="text-sm text-slate-500">
                Signed in as <span className="font-semibold text-ink">{username}</span>
              </p>
            </div>
          )}
          <Outlet />
        </Container>
      </main>
    </div>
  )
}