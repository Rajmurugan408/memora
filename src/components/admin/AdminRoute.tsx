import { Navigate, useLocation } from 'react-router-dom'
import { FullPageLoader } from '@/components/common/Spinner'
import { useOwnerAuth } from '@/hooks/useOwnerAuth'

interface AdminRouteProps {
  children: React.ReactNode
}

/**
 * Protects owner-only pages. No Supabase configuration gate here:
 * the login page handles both auth modes, so this guard only checks
 * whether the owner is actually authenticated.
 */
export function AdminRoute({ children }: AdminRouteProps) {
  const location = useLocation()
  const { authenticated, loading } = useOwnerAuth()

  if (loading) return <FullPageLoader />

  if (!authenticated) {
    return <Navigate to="/admin" state={{ from: location.pathname }} replace />
  }

  return <>{children}</>
}