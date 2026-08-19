import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { FullPageLoader } from '@/components/common/Spinner'

const HomePage = lazy(() => import('@/pages/HomePage'))
const CreatePage = lazy(() => import('@/pages/CreatePage'))
const SuccessPage = lazy(() => import('@/pages/SuccessPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const OwnerLoginPage = lazy(() => import('@/pages/OwnerLoginPage'))
const AdminArea = lazy(() => import('@/components/admin/AdminArea'))
const AdminDashboardPage = lazy(() => import('@/pages/AdminDashboardPage'))
const AdminOrderDetailPage = lazy(() => import('@/pages/AdminOrderDetailPage'))

function lazyFallback() {
  return <FullPageLoader />
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={lazyFallback()}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/admin" element={<OwnerLoginPage />} />
          <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
          <Route path="/admin/dashboard" element={<AdminArea />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="orders/:id" element={<AdminOrderDetailPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}