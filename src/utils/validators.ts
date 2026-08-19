/** Validate an Indian mobile number. Accepts +91 prefix, optional spaces/hyphens. */
export function isValidIndianPhone(value: string): boolean {
  const cleaned = value.replace(/[\s-]/g, '')
  if (cleaned.startsWith('+91')) {
    return /^\+91[6-9]\d{9}$/.test(cleaned)
  }
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return /^91[6-9]\d{9}$/.test(cleaned)
  }
  return /^[6-9]\d{9}$/.test(cleaned)
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

export function required(value: string): boolean {
  return value.trim().length > 0
}