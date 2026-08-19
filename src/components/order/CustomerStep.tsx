import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { TextField } from '@/components/common/Fields'
import { isValidIndianPhone, isValidEmail } from '@/utils/validators'

interface CustomerStepProps {
  data: { customerName: string; phone: string; email: string }
  onChange: (patch: Partial<{ customerName: string; phone: string; email: string }>) => void
  onNext: () => void
  onBack: () => void
}

export function CustomerStep({ data, onChange, onNext, onBack }: CustomerStepProps) {
  const [touched, setTouched] = useState({ name: false, phone: false, email: false })

  const nameError = !data.customerName.trim() && touched.name ? 'Please enter your name' : undefined
  const phoneError = data.phone.trim() && !isValidIndianPhone(data.phone)
    ? 'Enter a valid Indian mobile number (e.g. +91 98765 43210)'
    : !data.phone.trim() && touched.phone
      ? 'WhatsApp number is required so we can contact you'
      : undefined
  const emailError = data.email.trim() && !isValidEmail(data.email)
    ? 'Enter a valid email address'
    : !data.email.trim() && touched.email
      ? 'Email is required'
      : undefined

  const valid =
    data.customerName.trim().length > 0 &&
    isValidIndianPhone(data.phone) &&
    isValidEmail(data.email)

  return (
    <div className="animate-fade-in mx-auto max-w-xl">
      <div className="mb-7 text-center">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Tell us about you</h2>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">
          So we can confirm your order and deliver your surprise link.
        </p>
      </div>

      <div className="space-y-5 rounded-[1.75rem] border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
        <TextField
          label="Your Full Name"
          required
          placeholder="e.g. Raj Sharma"
          autoComplete="name"
          value={data.customerName}
          onChange={(e) => onChange({ customerName: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
          error={nameError}
        />
        <TextField
          label="WhatsApp Number"
          required
          type="tel"
          inputMode="tel"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          hint="We’ll confirm your order on this number."
          value={data.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
          error={phoneError}
        />
        <TextField
          label="Email Address"
          required
          type="email"
          inputMode="email"
          placeholder="you@example.com"
          autoComplete="email"
          hint="Order updates and your surprise link will be sent here."
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={emailError}
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <Button onClick={onNext} disabled={!valid} size="lg">
          Continue
          <ArrowRight className="size-5" />
        </Button>
      </div>
    </div>
  )
}