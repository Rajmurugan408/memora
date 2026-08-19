import { Hero } from '@/components/landing/Hero'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { SurpriseCategories } from '@/components/landing/SurpriseCategories'
import { Pricing } from '@/components/landing/Pricing'
import { WhyChooseUs } from '@/components/landing/WhyChooseUs'
import { Preview } from '@/components/landing/Preview'
import { FAQ } from '@/components/landing/FAQ'
import { CTA } from '@/components/landing/CTA'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function HomePage() {
  usePageMeta(
    'Create Beautiful Surprise Websites | Memora',
    'Create a personalized surprise website filled with memories, messages, music and magic. Birthday, anniversary, proposal, farewell and more — delivered as a beautiful digital gift.',
  )

  return (
    <>
      <Hero />
      <HowItWorks />
      <SurpriseCategories />
      <Pricing />
      <WhyChooseUs />
      <Preview />
      <FAQ />
      <CTA />
    </>
  )
}