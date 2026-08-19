import { BUSINESS } from '@/config'

export function getWhatsappNumber(): string {
  const fromEnv = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? ''
  return fromEnv.replace(/\D/g, '') || BUSINESS.whatsappNumber.replace(/\D/g, '')
}

export function whatsappLink(message: string): string {
  const number = getWhatsappNumber()
  if (!number) return 'https://wa.me/'
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_DEFAULT_MESSAGE = 'Hi, I want to create a surprise website.'