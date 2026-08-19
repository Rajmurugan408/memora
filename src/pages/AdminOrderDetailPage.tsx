import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Save,
} from 'lucide-react'
import { PageLoader } from '@/components/common/Spinner'
import { Alert } from '@/components/common/Alert'
import { StatusBadge, PaymentBadge } from '@/components/admin/Badges'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getOrderById, updateOrder } from '@/services/orders'
import { getSignedUrl } from '@/services/files'
import { ORDER_STATUSES, ORDER_STATUS_LABELS, PAYMENT_STATUSES, PAYMENT_STATUS_LABELS, SURPRISE_MAP, FILE_TYPE_META } from '@/data/catalog'
import type { Order, OrderFile, OrderStatus, PaymentStatus } from '@/types'
import { cn } from '@/utils/cn'
import { formatBytes, formatDate, formatDateTime, formatIndianPhone } from '@/utils/format'
import { whatsappLink } from '@/utils/whatsapp'

function InfoItem({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-medium text-ink">{value || '—'}</p>
    </div>
  )
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-slate-500">{title}</h3>
      {children}
    </section>
  )
}

export default function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [order, setOrder] = useState<Order | null>(null)
  const [files, setFiles] = useState<OrderFile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [status, setStatus] = useState<OrderStatus>('new')
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('pending')
  const [adminNotes, setAdminNotes] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [signing, setSigning] = useState<Record<string, boolean>>({})

  usePageMeta('Order Details | Admin | Memora')

  useEffect(() => {
    if (!id) return
    let active = true
    void getOrderById(id).then(({ order: o, error: err }) => {
      if (!active) return
      if (o) {
        setOrder(o)
        setFiles(o.files ?? [])
        setStatus(o.status)
        setPaymentStatus(o.payment_status)
        setAdminNotes(o.admin_notes ?? '')
        setWebsiteUrl(o.website_url ?? '')
      }
      setError(err)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [id])

  const handleSave = async () => {
    if (!order) return
    setSaving(true)
    setSaveError(null)
    setSaveSuccess(false)
    const { error: err } = await updateOrder(order.id, {
      status,
      payment_status: paymentStatus,
      admin_notes: adminNotes.trim() || null,
      website_url: websiteUrl.trim() || null,
    })
    setSaving(false)
    if (err) {
      setSaveError(err)
      return
    }
    setSaveSuccess(true)
    setOrder((prev) =>
      prev ? { ...prev, status, payment_status: paymentStatus, admin_notes: adminNotes.trim(), website_url: websiteUrl.trim() } : prev,
    )
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleDownload = useCallback(async (file: OrderFile) => {
    setSigning((s) => ({ ...s, [file.id]: true }))
    try {
      const url = await getSignedUrl(file.storage_path)
      const a = document.createElement('a')
      a.href = url
      a.download = file.file_name
      a.rel = 'noopener'
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch {
      setSaveError('Could not generate a download link for this file.')
    } finally {
      setSigning((s) => ({ ...s, [file.id]: false }))
    }
  }, [])

  const surprise = order ? SURPRISE_MAP[order.surprise_type as keyof typeof SURPRISE_MAP] : null

  if (loading) return <PageLoader label="Loading order…" />

  if (error || !order) {
    return (
      <div className="space-y-4">
        <Alert variant="error" title="Order not found">
          {error ?? 'This order does not exist or was deleted.'}
        </Alert>
        <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-rose-600 hover:text-rose-700">
          <ArrowLeft className="size-4" /> Back to dashboard
        </Link>
      </div>
    )
  }

  const groupedFiles = {
    photo: files.filter((f) => f.file_type === 'photo'),
    video: files.filter((f) => f.file_type === 'video'),
    audio: files.filter((f) => f.file_type === 'audio'),
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 rounded-full border border-slate-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm transition-colors hover:text-rose-600"
        >
          <ArrowLeft className="size-4" /> Dashboard
        </Link>
        <div className="flex items-center gap-3">
          <StatusBadge status={status} />
          <PaymentBadge status={paymentStatus} />
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-ink">{order.order_number}</h2>
          <p className="text-sm text-slate-500">Created {formatDateTime(order.created_at)}</p>
        </div>
        <a
          href={whatsappLink(`Hi! Regarding your order ${order.order_number} (${order.customer_name})…`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5"
        >
          <MessageCircle className="size-4" /> WhatsApp Customer
        </a>
      </div>

      {saveSuccess && <Alert variant="success">Order updated successfully.</Alert>}
      {saveError && <Alert variant="error">{saveError}</Alert>}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <SectionCard title="Customer">
            <div className="grid gap-5 sm:grid-cols-3">
              <InfoItem label="Name" value={order.customer_name} />
              <InfoItem label="Phone" value={order.phone} />
              <InfoItem label="Email" value={order.email} />
            </div>
          </SectionCard>

          <SectionCard title="Surprise">
            <div className="grid gap-5 sm:grid-cols-3">
              <InfoItem
                label="Type"
                value={surprise ? `${surprise.emoji} ${surprise.title}` : order.surprise_type}
              />
              <InfoItem label="Package" value={order.package_name} />
              <InfoItem label="Price" value={`₹${order.package_price.toLocaleString('en-IN')}`} />
            </div>
          </SectionCard>

          <SectionCard title="Recipient">
            <div className="grid gap-5 sm:grid-cols-3">
              <InfoItem label="Name" value={order.recipient_name} />
              <InfoItem label="Nickname" value={order.recipient_nickname} />
              <InfoItem label="Relationship" value={order.relationship} />
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="flex items-center gap-2 rounded-2xl bg-rose-50 p-4">
                <CalendarDays className="size-4 shrink-0 text-rose-500" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">Event Date</p>
                  <p className="text-sm font-bold text-ink">{formatDate(order.event_date)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-amber-50 p-4">
                <Phone className="size-4 shrink-0 text-amber-500" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-500">WhatsApp</p>
                  <p className="text-sm font-bold text-ink">{formatIndianPhone(order.phone)}</p>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="The Message">
            <div className="space-y-4">
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-sm italic leading-relaxed text-ink/80">“{order.personal_message}”</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <InfoItem label="Favorite Song" value={order.favorite_song} />
                <InfoItem label="Special Memory" value={order.special_memory} />
                <InfoItem label="Custom Quote" value={order.custom_quote} />
              </div>
            </div>
          </SectionCard>

          <SectionCard title={`Uploaded Files (${files.length})`}>
            {files.length === 0 ? (
              <p className="text-sm text-slate-400">No files uploaded for this order yet.</p>
            ) : (
              <div className="space-y-4">
                {(['photo', 'video', 'audio'] as const).map((type) => {
                  const group = groupedFiles[type]
                  if (!group.length) return null
                  const meta = FILE_TYPE_META[type]
                  return (
                    <div key={type}>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                        {meta.label} {meta.emoji} · {group.length}
                      </p>
                      <ul className="space-y-2">
                        {group.map((file) => (
                          <li
                            key={file.id}
                            className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-50 bg-cream p-3"
                          >
                            <FileText className="size-4 shrink-0 text-slate-400" />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-ink">{file.file_name}</p>
                              <p className="text-xs text-slate-400">
                                {formatBytes(file.file_size)} · {formatDateTime(file.created_at)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDownload(file)}
                              disabled={signing[file.id]}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:border-rose-200 hover:text-rose-600"
                            >
                              {signing[file.id] ? <Loader2 className="size-3.5 animate-spin" /> : <Download className="size-3.5" />}
                              Download
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            )}
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Update Order">
            <div className="space-y-4">
              <div>
                <label htmlFor="order-status" className="mb-1.5 block text-sm font-semibold text-ink">
                  Status
                </label>
                <select
                  id="order-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as OrderStatus)}
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-ink focus:border-rose-300 focus:outline-none focus:ring-4 focus:ring-rose-100"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {ORDER_STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="payment-status" className="mb-1.5 block text-sm font-semibold text-ink">
                  Payment Status
                </label>
                <select
                  id="payment-status"
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value as PaymentStatus)}
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-ink focus:border-rose-300 focus:outline-none focus:ring-4 focus:ring-rose-100"
                >
                  {PAYMENT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {PAYMENT_STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="website-url" className="mb-1.5 block text-sm font-semibold text-ink">
                  Surprise Website URL
                </label>
                <div className="flex gap-2">
                  <input
                    id="website-url"
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://yourbrand.com/s/abc123"
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-rose-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-rose-100"
                  />
                  {websiteUrl && (
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open surprise website"
                      className="flex w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-100 text-slate-500 transition-colors hover:border-rose-200 hover:text-rose-600"
                    >
                      <ExternalLink className="size-4" />
                    </a>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="admin-notes" className="mb-1.5 block text-sm font-semibold text-ink">
                  Admin Notes
                </label>
                <textarea
                  id="admin-notes"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  rows={5}
                  placeholder="Internal notes — customer cannot see these."
                  className="w-full resize-y rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-rose-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-rose-100"
                />
              </div>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className={cn(
                  'flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition-all',
                  saveSuccess ? 'bg-emerald-500' : 'bg-rose-600 hover:bg-rose-700',
                  saving && 'opacity-60',
                )}
              >
                {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                {saveSuccess ? 'Saved!' : 'Save Changes'}
              </button>
            </div>
          </SectionCard>

          <SectionCard title="Quick Actions">
            <div className="space-y-2.5">
              <a
                href={`mailto:${order.email}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 text-sm font-semibold text-ink transition-colors hover:border-rose-200 hover:bg-rose-50"
              >
                <Mail className="size-4 text-rose-500" /> Email {order.email}
              </a>
              <a
                href={whatsappLink(`Hi ${order.customer_name}! Regarding your surprise order ${order.order_number}…`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 text-sm font-semibold text-ink transition-colors hover:border-rose-200 hover:bg-rose-50"
              >
                <MessageCircle className="size-4 text-emerald-500" /> Message on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => navigate('/admin/dashboard')}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 p-3.5 text-left text-sm font-semibold text-ink transition-colors hover:border-rose-200 hover:bg-rose-50"
              >
                <ArrowLeft className="size-4 text-slate-400" /> Back to all orders
              </button>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}