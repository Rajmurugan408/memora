import { ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from '@/data/catalog'
import type { OrderStatus, PaymentStatus } from '@/types'
import { cn } from '@/utils/cn'

const statusStyles: Record<OrderStatus, string> = {
  new: 'bg-sky-100 text-sky-700 border-sky-200',
  contacted: 'bg-amber-100 text-amber-700 border-amber-200',
  in_progress: 'bg-violet-100 text-violet-700 border-violet-200',
  completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  cancelled: 'bg-red-100 text-red-600 border-red-200',
}

const paymentStyles: Record<PaymentStatus, string> = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  paid: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  failed: 'bg-red-100 text-red-600 border-red-200',
  refunded: 'bg-slate-100 text-slate-600 border-slate-200',
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold capitalize', statusStyles[status])}>
      {ORDER_STATUS_LABELS[status]}
    </span>
  )
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold capitalize', paymentStyles[status])}>
      {PAYMENT_STATUS_LABELS[status]}
    </span>
  )
}