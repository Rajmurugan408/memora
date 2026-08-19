export type SurpriseType =
  | 'birthday'
  | 'anniversary'
  | 'proposal'
  | 'best_friend'
  | 'farewell'
  | 'crush'
  | 'family'
  | 'friendship_day'
  | 'valentines'
  | 'countdown'

export type PackageId = 'basic' | 'premium' | 'ultimate' | 'custom'

export type FileType = 'photo' | 'video' | 'audio'

export type OrderStatus = 'new' | 'contacted' | 'in_progress' | 'completed' | 'cancelled'

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface Surprise {
  id: SurpriseType
  emoji: string
  title: string
  description: string
  /** Tailwind gradient classes for the icon chip */
  gradient: string
  tagline: string
}

export interface PackageOption {
  id: PackageId
  emoji: string
  name: string
  price: number
  priceLabel: string
  tagline: string
  features: string[]
  popular?: boolean
  accent: 'rose' | 'red' | 'violet' | 'amber'
}

export interface OrderFile {
  id: string
  order_id: string
  file_type: FileType
  file_name: string
  storage_path: string
  file_size: number
  created_at: string
}

export interface Order {
  id: string
  order_number: string
  customer_name: string
  phone: string
  email: string
  surprise_type: SurpriseType
  package_name: string
  package_price: number
  recipient_name: string
  recipient_nickname: string | null
  relationship: string | null
  event_date: string
  personal_message: string
  favorite_song: string | null
  special_memory: string | null
  custom_quote: string | null
  status: OrderStatus
  payment_status: PaymentStatus
  website_url: string | null
  admin_notes: string | null
  created_at: string
  updated_at: string
}

export type OrderWithFiles = Order & { files?: OrderFile[] }

/** Data captured by the multi-step order form. */
export interface OrderFormData {
  surprise: SurpriseType | null
  package: PackageId | null
  customerName: string
  phone: string
  email: string
  recipientName: string
  recipientNickname: string
  relationship: string
  eventDate: string
  personalMessage: string
  favoriteSong: string
  specialMemory: string
  customQuote: string
}