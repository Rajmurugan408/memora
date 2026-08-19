import type { OrderStatus, PackageOption, PaymentStatus, Surprise } from '@/types'

export const SURPRISES: Surprise[] = [
  {
    id: 'birthday',
    emoji: '🎂',
    title: 'Birthday Surprise',
    description: 'A glowing birthday website with photos, wishes and music for their big day.',
    gradient: 'from-rose-500 to-pink-500',
    tagline: 'Make their day magical',
  },
  {
    id: 'anniversary',
    emoji: '❤️',
    title: 'Anniversary Surprise',
    description: 'Celebrate the journey with a timeline of love, memories and sweet notes.',
    gradient: 'from-red-500 to-rose-600',
    tagline: 'Celebrate your journey',
  },
  {
    id: 'proposal',
    emoji: '💍',
    title: 'Proposal Website',
    description: 'A stunning digital proposal page that ends with the question they’ll never forget.',
    gradient: 'from-fuchsia-500 to-purple-600',
    tagline: 'Say YES to forever',
  },
  {
    id: 'best_friend',
    emoji: '👫',
    title: 'Best Friend Surprise',
    description: 'A friendship website full of goofy photos, inside jokes and heartfelt words.',
    gradient: 'from-amber-400 to-orange-500',
    tagline: 'For your ride-or-die',
  },
  {
    id: 'farewell',
    emoji: '🎓',
    title: 'Farewell Website',
    description: 'Send off your friends with a beautiful memory website for their farewell.',
    gradient: 'from-sky-500 to-indigo-500',
    tagline: 'The perfect goodbye',
  },
  {
    id: 'crush',
    emoji: '💌',
    title: 'Crush / Confession Website',
    description: 'Confess your feelings in the most adorable, unforgettable way possible.',
    gradient: 'from-pink-500 to-rose-400',
    tagline: 'Say it with a website',
  },
  {
    id: 'family',
    emoji: '👨‍👩‍👧',
    title: 'Family Surprise',
    description: 'A heartwarming website for parents, siblings and everyone you love.',
    gradient: 'from-emerald-500 to-teal-500',
    tagline: 'For the ones who matter',
  },
  {
    id: 'friendship_day',
    emoji: '🎉',
    title: 'Friendship Day',
    description: 'A fun celebration website for the squad on Friendship Day.',
    gradient: 'from-yellow-400 to-amber-500',
    tagline: 'For the squad',
  },
  {
    id: 'valentines',
    emoji: '💑',
    title: "Valentine's Day",
    description: 'A romantic website with love notes, music and surprises for your special one.',
    gradient: 'from-rose-500 to-red-500',
    tagline: 'Love, in one link',
  },
  {
    id: 'countdown',
    emoji: '⏳',
    title: 'Birthday Countdown',
    description: 'A live countdown website that builds the excitement until the big day.',
    gradient: 'from-violet-500 to-purple-500',
    tagline: 'The hype begins now',
  },
]

export const SURPRISE_MAP = Object.fromEntries(SURPRISES.map((s) => [s.id, s])) as Record<
  Surprise['id'],
  Surprise
>

export const PACKAGES: PackageOption[] = [
  {
    id: 'basic',
    emoji: '💗',
    name: 'Basic',
    price: 299,
    priceLabel: '₹299',
    tagline: 'Perfect for a heartfelt start',
    features: ['Photos', 'Personalized wishes', 'Beautiful animations'],
    accent: 'rose',
  },
  {
    id: 'premium',
    emoji: '❤️',
    name: 'Premium',
    price: 599,
    priceLabel: '₹599',
    tagline: 'The crowd favourite',
    popular: true,
    features: ['Photos', 'Music', 'Timeline', 'Personalized wishes', 'Animations'],
    accent: 'red',
  },
  {
    id: 'ultimate',
    emoji: '💎',
    name: 'Ultimate',
    price: 999,
    priceLabel: '₹999',
    tagline: 'Everything, and a little more',
    features: [
      'Custom design',
      'Photos',
      'Music',
      'Video',
      'Timeline',
      'Interactive surprises',
      'Advanced animations',
    ],
    accent: 'violet',
  },
  {
    id: 'custom',
    emoji: '👑',
    name: 'Fully Custom',
    price: 1499,
    priceLabel: '₹1,499+',
    tagline: 'Made exactly like you dreamt it',
    features: [
      'Completely personalized design',
      'Custom sections',
      'Custom animations',
      'Custom interactions',
      'Priority customization',
    ],
    accent: 'amber',
  },
]

export const PACKAGE_MAP = Object.fromEntries(PACKAGES.map((p) => [p.id, p])) as Record<
  PackageOption['id'],
  PackageOption
>

export const RELATIONSHIPS = [
  'Girlfriend',
  'Boyfriend',
  'Best Friend',
  'Brother',
  'Sister',
  'Parents',
  'Crush',
  'Partner',
  'Classmate',
  'Other',
]

export const ORDER_STATUSES = ['new', 'contacted', 'in_progress', 'completed', 'cancelled'] as const

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export const PAYMENT_STATUSES = ['pending', 'paid', 'failed', 'refunded'] as const

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: 'Pending',
  paid: 'Paid',
  failed: 'Failed',
  refunded: 'Refunded',
}

export const FILE_LIMITS: Record<'photo' | 'video' | 'audio', { maxFiles: number; maxSizeMB: number; accept: string }> = {
  photo: { maxFiles: 12, maxSizeMB: 8, accept: 'image/jpeg,image/png,image/webp,image/gif' },
  video: { maxFiles: 3, maxSizeMB: 100, accept: 'video/mp4,video/webm,video/quicktime' },
  audio: { maxFiles: 3, maxSizeMB: 25, accept: 'audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/aac' },
}

export const FILE_TYPE_META: Record<'photo' | 'video' | 'audio', { label: string; emoji: string; hint: string }> = {
  photo: { label: 'Photos', emoji: '📸', hint: 'JPG, PNG, WEBP, GIF · up to 8 MB each' },
  video: { label: 'Video', emoji: '🎬', hint: 'MP4, WEBM, MOV · up to 100 MB' },
  audio: { label: 'Music / Audio', emoji: '🎵', hint: 'MP3, WAV, OGG, AAC · up to 25 MB' },
}