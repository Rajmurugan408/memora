import { MessageCircle } from 'lucide-react'
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '@/utils/whatsapp'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105 active:scale-95"
    >
      <MessageCircle className="size-6 fill-white" />
    </a>
  )
}