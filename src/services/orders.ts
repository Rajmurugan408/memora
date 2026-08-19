import { supabase, supabaseConfigured } from '@/lib/supabase'
import type { Order, OrderFile, OrderFormData, OrderStatus, OrderWithFiles, PaymentStatus } from '@/types'
import { SURPRISE_MAP, PACKAGE_MAP } from '@/data/catalog'

export interface CreateOrderResult {
  order: Order | null
  error: string | null
}

export interface UploadedFileEntry {
  file_type: 'photo' | 'video' | 'audio'
  file_name: string
  storage_path: string
  file_size: number
}

export const UNAVAILABLE_MESSAGE =
  'Online order submission is temporarily unavailable. Please configure Supabase or contact us on WhatsApp.'

/** Create the order via a security-definer RPC so customers can never read other orders. */
export async function createOrder(
  form: OrderFormData,
  orderId: string,
  uploadedFiles: UploadedFileEntry[],
): Promise<CreateOrderResult> {
  if (!supabaseConfigured) {
    return { order: null, error: UNAVAILABLE_MESSAGE }
  }

  const surprise = form.surprise ? SURPRISE_MAP[form.surprise] : null
  const pkg = form.package ? PACKAGE_MAP[form.package] : null

  const { data, error } = await supabase.rpc('create_order', {
    payload: {
      id: orderId,
      customer_name: form.customerName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      surprise_type: surprise?.id ?? '',
      surprise_title: surprise?.title ?? '',
      package_name: pkg?.name ?? '',
      package_price: pkg?.price ?? 0,
      recipient_name: form.recipientName.trim(),
      recipient_nickname: form.recipientNickname.trim() || null,
      relationship: form.relationship || null,
      event_date: form.eventDate,
      personal_message: form.personalMessage.trim(),
      favorite_song: form.favoriteSong.trim() || null,
      special_memory: form.specialMemory.trim() || null,
      custom_quote: form.customQuote.trim() || null,
    },
  })

  if (error) {
    return { order: null, error: friendlyDbError(error.message) }
  }

  const order = (data ?? null) as unknown as Order | null

  // Attach uploaded files to the order (best-effort; orphaned files are cleaned up later).
  if (order) {
    for (const f of uploadedFiles) {
      await supabase.rpc('create_order_file', {
        p_order_id: order.id,
        p_file_type: f.file_type,
        p_file_name: f.file_name,
        p_storage_path: f.storage_path,
        p_file_size: f.file_size,
      })
    }
  }

  return { order, error: null }
}

export interface OrderFilters {
  search?: string
  surpriseType?: string
  packageName?: string
  status?: string
  paymentStatus?: string
  sortBy?: 'newest' | 'oldest' | 'event_date'
}

export async function listOrders(filters: OrderFilters = {}): Promise<{ orders: Order[]; error: string | null }> {
  let query = supabase.from('orders').select('*')

  if (filters.search?.trim()) {
    const term = `%${filters.search.trim()}%`
    query = query.or(
      `customer_name.ilike.${term},phone.ilike.${term},email.ilike.${term},order_number.ilike.${term}`,
    )
  }
  if (filters.surpriseType) query = query.eq('surprise_type', filters.surpriseType)
  if (filters.packageName) query = query.eq('package_name', filters.packageName)
  if (filters.status) query = query.eq('status', filters.status)
  if (filters.paymentStatus) query = query.eq('payment_status', filters.paymentStatus)

  switch (filters.sortBy) {
    case 'oldest':
      query = query.order('created_at', { ascending: true })
      break
    case 'event_date':
      query = query.order('event_date', { ascending: false })
      break
    default:
      query = query.order('created_at', { ascending: false })
  }

  query = query.limit(500)

  const { data, error } = await query
  if (error) return { orders: [], error: friendlyDbError(error.message) }
  return { orders: (data ?? []) as unknown as Order[], error: null }
}

export async function getOrderById(id: string): Promise<{ order: OrderWithFiles | null; error: string | null }> {
  const { data: order, error } = await supabase.from('orders').select('*').eq('id', id).maybeSingle()
  if (error || !order) {
    return { order: null, error: error ? friendlyDbError(error.message) : 'Order not found' }
  }

  const { data: files, error: filesError } = await supabase
    .from('order_files')
    .select('*')
    .eq('order_id', id)
    .order('created_at', { ascending: true })

  return {
    order: {
      ...(order as unknown as Order),
      files: filesError ? [] : ((files ?? []) as unknown as OrderFile[]),
    },
    error: null,
  }
}

export async function updateOrder(
  id: string,
  patch: Partial<Pick<Order, 'status' | 'payment_status' | 'admin_notes' | 'website_url' | 'customer_name' | 'phone' | 'email' | 'event_date' | 'recipient_name'>>,
): Promise<{ error: string | null }> {
  const { error } = await supabase.from('orders').update(patch).eq('id', id)
  return { error: error ? friendlyDbError(error.message) : null }
}

export async function deleteOrder(id: string): Promise<{ error: string | null }> {
  const { error } = await supabase.from('orders').delete().eq('id', id)
  return { error: error ? friendlyDbError(error.message) : null }
}

/** Lightweight aggregate query used for the admin stat cards. */
export async function getOrderStats(): Promise<{
  stats: { status: OrderStatus; payment: PaymentStatus; totalPaid: number; count: number } | null
  error: string | null
}> {
  const { data, error } = await supabase.from('orders').select('status, payment_status, package_price')
  if (error) return { stats: null, error: friendlyDbError(error.message) }

  const rows = (data ?? []) as unknown as Array<{ status: OrderStatus; payment_status: PaymentStatus; package_price: number }>
  let totalPaid = 0
  let count = 0
  const status: Record<string, number> = { new: 0, contacted: 0, in_progress: 0, completed: 0, cancelled: 0 }
  const payment: Record<string, number> = { pending: 0, paid: 0, failed: 0, refunded: 0 }

  for (const r of rows) {
    count += 1
    status[r.status] = (status[r.status] ?? 0) + 1
    payment[r.payment_status] = (payment[r.payment_status] ?? 0) + 1
    if (r.payment_status === 'paid') totalPaid += Number(r.package_price) || 0
  }

  return {
    stats: {
      status: status as unknown as OrderStatus,
      payment: payment as unknown as PaymentStatus,
      totalPaid,
      count,
    },
    error: null,
  }
}

function friendlyDbError(message: string): string {
  if (/invalid input/i.test(message)) return 'Something went wrong. Please try again.'
  if (/duplicate/i.test(message)) return 'Looks like this was already submitted. Please contact us on WhatsApp.'
  if (/network/i.test(message)) return 'Network issue. Please check your connection and try again.'
  return message
}
