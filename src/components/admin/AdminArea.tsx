import { AdminRoute } from '@/components/admin/AdminRoute'
import { AdminLayout } from '@/components/admin/AdminLayout'

/** Lazy boundary — keeps Supabase out of the customer landing-page bundle. */
export default function AdminArea() {
  return (
    <AdminRoute>
      <AdminLayout />
    </AdminRoute>
  )
}