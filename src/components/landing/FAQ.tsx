import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { cn } from '@/utils/cn'

const FAQS = [
  {
    q: 'How does this work?',
    a: 'You fill a short form with the surprise type, package, your details and memories (photos, music, message). We create a beautiful private website and send you the link on WhatsApp before the event date.',
  },
  {
    q: 'How long does it take?',
    a: 'Most surprises are delivered within 48 hours of confirmation. If your event is sooner, message us on WhatsApp — we offer express delivery.',
  },
  {
    q: 'When do I pay?',
    a: 'We confirm your order details and requirements on WhatsApp first. Payment happens after confirmation, before we start designing. Accepted via UPI, GPay, PhonePe and bank transfer.',
  },
  {
    q: 'What if I need changes after delivery?',
    a: 'Every order includes a free revision round. Found something you want to tweak? Just tell us on WhatsApp and we’ll fix it.',
  },
  {
    q: 'Will the person know it’s from me?',
    a: 'Only if you want them to. The link is private — only you and your recipient can open it. No public listing, ever.',
  },
  {
    q: 'I don’t have many photos. Is that okay?',
    a: 'Totally. Even 5–10 photos are enough for a beautiful surprise. If you have zero, we can design it with text, quotes and animations alone.',
  },
  {
    q: 'Can I order for a friend without them knowing?',
    a: 'That’s the whole point 😉. Your details stay private with us, and the surprise link goes directly to them when you share it.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 bg-gradient-to-b from-transparent via-rose-50/50 to-transparent py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions?"
            highlight="Answered"
            subtitle="Everything you might want to know before creating your surprise."
          />
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i
            return (
              <Reveal key={faq.q} delay={i * 40}>
                <div className={cn('overflow-hidden rounded-3xl border bg-white transition-all duration-300', open ? 'border-rose-200 shadow-soft' : 'border-rose-100 shadow-sm')}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                  >
                    <span className="font-display text-sm font-bold text-ink sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={cn('size-5 shrink-0 text-rose-500 transition-transform duration-300', open && 'rotate-180')}
                    />
                  </button>
                  <div className={cn('grid transition-all duration-300', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink/60 sm:px-6">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}