import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpDown,
  CheckCircle2,
  Clock,
  Eye,
  Inbox,
  Loader2,
  Package,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react'
import { PageLoader } from '@/components/common/Spinner'
import { Alert } from '@/components/common/Alert'
import { StatusBadge, PaymentBadge } from '@/components/admin/Badges'
import { StatCard } from '@/components/admin/StatCard'
import { usePageMeta } from '@/hooks/usePageMeta'
import { listOrders, getOrderStats, deleteOrder } from '@/services/orders'
import { ORDER_STATUSES, ORDER_STATUS_LABELS, PAYMENT_STATUSES, PAYMENT_STATUS_LABELS, PACKAGES, SURPRISES } from '@/data/catalog'
import type { Order, OrderStatus, PaymentStatus } from '@/types'
import { formatCurrency, formatDateTime } from '@/utils/format'
import { SURPRISE_MAP } from '@/data/catalog'

interface Filters {
  search: string
  surpriseType: string
  packageName: string
  status: string
  paymentStatus: string
  sortBy: 'newest' | 'oldest' | 'event_date'
}

const DEFAULT_FILTERS: Filters = {
  search: '',
  surpriseType: '',
  packageName: '',
  status: '',
  paymentStatus: '',
  sortBy: 'newest',
}

export default function AdminDashboardPage() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [orders, setOrders] = useState<Order[]>([])
  const [stats, setStats] = useState<{
    count: number
    totalPaid: number
    status: Record<string, number>
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [statsLoading, setStatsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Order | null>(null)
  const [deleting, setDeleting] = useState(false)

  usePageMeta('Admin Dashboard | Memora')

  const loadStats = useCallback(async () => {
    setStatsLoading(true)
    const { stats: s, error: err } = await getOrderStats()
    if (!err && s) {
      setStats({
        count: s.count,
        totalPaid: s.totalPaid,
        status: s.status as unknown as Record<string, number>,
      })
    }
    setStatsLoading(false)
  }, [])

  const loadOrders = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { orders: data, error: err } = await listOrders({
      search: filters.search,
      surpriseType: filters.surpriseType,
      packageName: filters.packageName,
      status: filters.status,
      paymentStatus: filters.paymentStatus,
      sortBy: filters.sortBy,
    })
    setOrders(data)
    if (err) setError(err)
    setLoading(false)
  }, [filters])

  useEffect(() => {
    const timer = setTimeout(() => void loadOrders(), 250)
    return () => clearTimeout(timer)
  }, [loadOrders])

  useEffect(() => {
    void loadStats()
  }, [loadStats])

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { new: 0, contacted: 0, in_progress: 0, completed: 0, cancelled: 0 }
    for (const o of orders) counts[o.status] = (counts[o.status] ?? 0) + 1
    return counts
  }, [orders])

  const cardCounts = stats?.status ?? statusCounts

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    await deleteOrder(deleteTarget.id)
    setDeleting(false)
    setDeleteTarget(null)
    void loadOrders()
    void loadStats()
  }

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS)
  }

  const hasActiveFilters = Object.values(filters).some((v) => v !== '' && v !== 'newest')

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Total Orders" value={statsLoading ? '…' : (stats?.count ?? 0)} icon={Package} tone="rose" />
        <StatCard label="New Orders" value={statsLoading ? '…' : (cardCounts.new ?? 0)} icon={Sparkles} tone="sky" />
        <StatCard label="In Progress" value={statsLoading ? '…' : (cardCounts.in_progress ?? 0)} icon={Clock} tone="violet" />
        <StatCard label="Completed" value={statsLoading ? '…' : (cardCounts.completed ?? 0)} icon={CheckCircle2} tone="emerald" />
        <StatCard
          label="Paid Revenue"
          value={statsLoading ? '…' : formatCurrency(stats?.totalPaid ?? 0)}
          icon={Wallet}
          tone="amber"
          hint="Only paid orders count"
        />
      </div>

      {/* Filters */}
      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              placeholder="Search by name, phone, email or order ID…"
              aria-label="Search orders"
              className="w-full rounded-2xl border border-slate-100 bg-slate-50 py-3 pl-11 pr-4 text-sm text-ink placeholder:text-slate-400 transition-all focus:border-rose-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-rose-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex">
            <select
              value={filters.surpriseType}
              onChange={(e) => setFilters((f) => ({ ...f, surpriseType: e.target.value }))}
              aria-label="Filter by surprise type"
              className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-3 text-xs font-semibold text-ink focus:border-rose-300 focus:outline-none focus:ring-4 focus:ring-rose-100"
            >
              <option value="">All Surprises</option>
              {SURPRISES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.emoji} {s.title}
                </option>
              ))}
            </select>

            <select
              value={filters.packageName}
              onChange={(e) => setFilters((f) => ({ ...f, packageName: e.target.value }))}
              aria-label="Filter by package"
              className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-3 text-xs font-semibold text-ink focus:border-rose-300 focus:outline-none focus:ring-4 focus:ring-rose-100"
            >
              <option value="">All Packages</option>
              {PACKAGES.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.emoji} {p.name}
                </option>
              ))}
            </select>

            <select
              value={filters.status}
              onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
              aria-label="Filter by status"
              className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-3 text-xs font-semibold text-ink focus:border-rose-300 focus:outline-none focus:ring-4 focus:ring-rose-100"
            >
              <option value="">All Status</option>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {ORDER_STATUS_LABELS[s]}
                </option>
              ))}
            </select>

            <select
              value={filters.paymentStatus}
              onChange={(e) => setFilters((f) => ({ ...f, paymentStatus: e.target.value }))}
              aria-label="Filter by payment status"
              className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-3 text-xs font-semibold text-ink focus:border-rose-300 focus:outline-none focus:ring-4 focus:ring-rose-100"
            >
              <option value="">All Payments</option>
              {PAYMENT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {PAYMENT_STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, sortBy: f.sortBy === 'newest' ? 'oldest' : f.sortBy === 'oldest' ? 'event_date' : 'newest' }))}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-rose-200 hover:bg-rose-50"
          >
            <ArrowUpDown className="size-4 text-rose-500" />
            {filters.sortBy === 'newest' ? 'Newest first' : filters.sortBy === 'oldest' ? 'Oldest first' : 'By event date'}
          </button>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Filtered · {orders.length} order{orders.length === 1 ? '' : 's'} found
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700"
            >
              <X className="size-3.5" /> Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      {error && (
        <Alert variant="error" title="Could not load orders">
          {error}
        </Alert>
      )}

      {loading ? (
        <PageLoader label="Loading orders…" />
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white py-16 text-center">
          <span className="flex size-16 items-center justify-center rounded-3xl bg-slate-50">
            <Inbox className="size-8 text-slate-300" />
          </span>
          <h3 className="mt-5 font-display text-lg font-bold text-ink">No orders found</h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            {hasActiveFilters
              ? 'Try adjusting your search or filters.'
              : 'When customers submit surprise requests, they will appear here.'}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-50 text-left text-sm">
              <thead>
                <tr className="bg-slate-50/70 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3.5 sm:px-5">Order ID</th>
                  <th className="px-4 py-3.5 sm:px-5">Customer</th>
                  <th className="hidden px-4 py-3.5 sm:table-cell sm:px-5">Surprise</th>
                  <th className="hidden px-4 py-3.5 md:table-cell md:px-5">Package</th>
                  <th className="hidden px-4 py-3.5 md:table-cell md:px-5">Price</th>
                  <th className="hidden px-4 py-3.5 lg:table-cell lg:px-5">Event Date</th>
                  <th className="px-4 py-3.5 sm:px-5">Status</th>
                  <th className="hidden px-4 py-3.5 lg:table-cell lg:px-5">Payment</th>
                  <th className="hidden px-4 py-3.5 xl:table-cell xl:px-5">Created</th>
                  <th className="px-4 py-3.5 text-right sm:px-5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {orders.map((order) => {
                  const surprise = SURPRISE_MAP[order.surprise_type as keyof typeof SURPRISE_MAP]
                  return (
                    <tr key={order.id} className="transition-colors hover:bg-rose-50/40">
                      <td className="whitespace-nowrap px-4 py-4 sm:px-5">
                        <span className="font-display font-bold text-rose-600">{order.order_number}</span>
                      </td>
                      <td className="px-4 py-4 sm:px-5">
                        <p className="font-semibold text-ink">{order.customer_name}</p>
                        <p className="text-xs text-slate-400">WhatsApp: {order.phone}</p>
                        {order.email && <p className="text-xs text-slate-400">Email: {order.email}</p>}
                      </td>
                      <td className="hidden whitespace-nowrap px-4 py-4 sm:table-cell sm:px-5">
                        <span className="text-slate-600">
                          {surprise?.emoji} {surprise?.title ?? order.surprise_type}
                        </span>
                      </td>
                      <td className="hidden whitespace-nowrap px-4 py-4 md:table-cell md:px-5">
                        <span className="text-slate-600">{order.package_name}</span>
                      </td>
                      <td className="hidden whitespace-nowrap px-4 py-4 font-bold text-ink md:table-cell md:px-5">
                        {formatCurrency(order.package_price)}
                      </td>
                      <td className="hidden whitespace-nowrap px-4 py-4 text-slate-600 lg:table-cell lg:px-5">
                        {formatDateTime(order.event_date)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 sm:px-5">
                        <StatusBadge status={order.status as OrderStatus} />
                      </td>
                      <td className="hidden whitespace-nowrap px-4 py-4 lg:table-cell lg:px-5">
                        <PaymentBadge status={order.payment_status as PaymentStatus} />
                      </td>
                      <td className="hidden whitespace-nowrap px-4 py-4 text-xs text-slate-500 xl:table-cell xl:px-5">
                        {formatDateTime(order.created_at)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-right sm:px-5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/admin/orders/${order.id}`}
                            aria-label={`View order ${order.order_number}`}
                            className="flex size-9 items-center justify-center rounded-xl border border-slate-100 text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Eye className="size-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(order)}
                            aria-label={`Delete order ${order.order_number}`}
                            className="flex size-9 items-center justify-center rounded-xl border border-slate-100 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Revenue note */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <TrendingUp className="size-3.5 text-emerald-500" />
        Revenue counts only orders with payment status <strong>Paid</strong>. Pending payments are not included.
      </div>

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-lift">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-red-50">
              <Trash2 className="size-6 text-red-500" />
            </div>
            <h3 className="mt-4 text-center font-display text-lg font-bold text-ink">Delete this order?</h3>
            <p className="mt-2 text-center text-sm text-slate-500">
              Order <strong>{deleteTarget.order_number}</strong> for <strong>{deleteTarget.customer_name}</strong> and
              its uploaded files will be permanently removed.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-red-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-600 disabled:opacity-50"
              >
                {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}