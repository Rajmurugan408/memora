import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { SelectField, TextAreaField, TextField } from '@/components/common/Fields'
import { RELATIONSHIPS } from '@/data/catalog'

interface RecipientStepProps {
  data: {
    recipientName: string
    recipientNickname: string
    relationship: string
    eventDate: string
    personalMessage: string
    favoriteSong: string
    specialMemory: string
    customQuote: string
  }
  onChange: (patch: Partial<RecipientStepProps['data']>) => void
  onNext: () => void
  onBack: () => void
}

export function RecipientStep({ data, onChange, onNext, onBack }: RecipientStepProps) {
  const [touched, setTouched] = useState({ name: false, date: false, message: false })
  const today = new Date().toISOString().slice(0, 10)

  const nameError = !data.recipientName.trim() && touched.name ? 'Recipient name is required' : undefined
  const dateError = !data.eventDate && touched.date ? 'Event date is required' : undefined
  const messageError = !data.personalMessage.trim() && touched.message ? 'A message makes it special — please write something' : undefined

  const valid = data.recipientName.trim() && data.eventDate && data.personalMessage.trim()

  return (
    <div className="animate-fade-in mx-auto max-w-xl">
      <div className="mb-7 text-center">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">About the surprise</h2>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">
          Tell us about the lucky person and what you want to say.
        </p>
      </div>

      <div className="space-y-5 rounded-[1.75rem] border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Recipient Name"
            required
            placeholder="e.g. Priya"
            value={data.recipientName}
            onChange={(e) => onChange({ recipientName: e.target.value })}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            error={nameError}
          />
          <TextField
            label="Recipient Nickname"
            placeholder="e.g. Pihu"
            hint="Optional — used on the website"
            value={data.recipientNickname}
            onChange={(e) => onChange({ recipientNickname: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="Relationship"
            placeholder="Select relationship"
            value={data.relationship}
            onChange={(e) => onChange({ relationship: e.target.value })}
            options={RELATIONSHIPS.map((r) => ({ value: r, label: r }))}
          />
          <TextField
            label="Event Date"
            required
            type="date"
            min={today}
            value={data.eventDate}
            onChange={(e) => onChange({ eventDate: e.target.value })}
            onBlur={() => setTouched((t) => ({ ...t, date: true }))}
            error={dateError}
          />
        </div>

        <TextAreaField
          label="Personal Message"
          required
          placeholder="I want to tell them…"
          rows={4}
          maxLength={1000}
          hint={`${data.personalMessage.length}/1000 characters`}
          value={data.personalMessage}
          onChange={(e) => onChange({ personalMessage: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, message: true }))}
          error={messageError}
        />

        <div className="rounded-2xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-700">
          💡 <strong>Optional extras</strong> — a song, a memory or a quote makes the surprise even more special.
        </div>

        <TextField
          label="Favorite Song"
          placeholder="e.g. Perfect – Ed Sheeran"
          value={data.favoriteSong}
          onChange={(e) => onChange({ favoriteSong: e.target.value })}
        />
        <TextAreaField
          label="Special Memory"
          placeholder="Your favourite memory together…"
          rows={3}
          value={data.specialMemory}
          onChange={(e) => onChange({ specialMemory: e.target.value })}
        />
        <TextField
          label="Custom Quote"
          placeholder="A line that means something to both of you…"
          value={data.customQuote}
          onChange={(e) => onChange({ customQuote: e.target.value })}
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