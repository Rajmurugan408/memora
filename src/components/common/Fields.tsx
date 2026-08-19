import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

const fieldBase =
  'w-full rounded-2xl border border-rose-100 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 shadow-sm transition-all focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-100'

interface FieldShellProps {
  label: string
  required?: boolean
  hint?: string
  error?: string
  htmlFor: string
  children: React.ReactNode
}

function FieldShell({ label, required, hint, error, htmlFor, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink/45">{hint}</p>}
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
  containerClassName?: string
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, required, id, className, containerClassName, ...rest },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <div className={containerClassName}>
      <FieldShell label={label} required={required} hint={hint} error={error} htmlFor={inputId}>
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={Boolean(error)}
          className={cn(fieldBase, error && 'border-red-300 focus:border-red-400 focus:ring-red-100', className)}
          {...rest}
        />
      </FieldShell>
    </div>
  )
})

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  hint?: string
  error?: string
  options: Array<{ value: string; label: string }>
  placeholder?: string
}

export function SelectField({ label, hint, error, required, id, className, options, placeholder, ...rest }: SelectFieldProps) {
  const autoId = useId()
  const selectId = id ?? autoId
  return (
    <div>
      <FieldShell label={label} required={required} hint={hint} error={error} htmlFor={selectId}>
        <select
          id={selectId}
          required={required}
          aria-invalid={Boolean(error)}
          className={cn(fieldBase, 'appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22none%22%20stroke%3D%22%2371717a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m4%206%204%204%204-4%22%2F%3E%3C%2Fsvg%3E")] bg-[right_1rem_center] bg-no-repeat pr-10', error && 'border-red-300 focus:border-red-400 focus:ring-red-100', className)}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </FieldShell>
    </div>
  )
}

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  hint?: string
  error?: string
}

export function TextAreaField({ label, hint, error, required, id, className, ...rest }: TextAreaFieldProps) {
  const autoId = useId()
  const areaId = id ?? autoId
  return (
    <div>
      <FieldShell label={label} required={required} hint={hint} error={error} htmlFor={areaId}>
        <textarea
          id={areaId}
          required={required}
          aria-invalid={Boolean(error)}
          className={cn(fieldBase, 'min-h-28 resize-y', error && 'border-red-300 focus:border-red-400 focus:ring-red-100', className)}
          {...rest}
        />
      </FieldShell>
    </div>
  )
}