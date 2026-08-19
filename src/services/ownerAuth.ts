import { supabaseConfigured } from '@/lib/supabase'
import { signInWithEmail, signOut, getSession, checkIsAdmin } from '@/services/auth'

/**
 * Owner authentication with two modes:
 *
 * 1. PRODUCTION (Supabase configured):
 *    The owner signs in as a Supabase Auth user listed in `admin_users`.
 *    No plaintext password ever lives in the frontend.
 *
 * 2. LOCAL DEVELOPMENT (Supabase NOT configured):
 *    Credentials come from `VITE_ADMIN_USERNAME` / `VITE_ADMIN_PASSWORD`
 *    in `.env` — never hardcoded in source, never committed. The plaintext
 *    password is never shipped to the browser: only its SHA-256 hash is
 *    inlined (computed at build time in vite.config.ts) and the login
 *    compares hashes.
 */

const LOCAL_SESSION_KEY = 'memora.owner.session'

export type OwnerAuthMode = 'local' | 'supabase' | null

export interface OwnerSession {
  mode: 'local' | 'supabase'
  /** display name — local username or Supabase email */
  username: string
}

/** The username is a public login identifier; the password is a SHA-256 hash. */
export function getEnvAdminCredentials(): { username: string; passwordHash: string } | null {
  const username = (import.meta.env.VITE_ADMIN_USERNAME as string | undefined)?.trim() ?? ''
  const passwordHash = (import.meta.env.VITE_ADMIN_PASSWORD_HASH as string | undefined) ?? ''
  if (!username || !passwordHash) return null
  return { username, passwordHash }
}

/** True when the owner has at least one usable authentication method. */
export function isOwnerAuthConfigured(): boolean {
  return supabaseConfigured || getEnvAdminCredentials() !== null
}

export function getOwnerAuthMode(): OwnerAuthMode {
  if (supabaseConfigured) return 'supabase'
  if (getEnvAdminCredentials()) return 'local'
  return null
}

// ---------- local development session (localStorage only, no secrets) ----------

interface LocalSessionRecord {
  user: string
  at: number
}

function getLocalSession(): LocalSessionRecord | null {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as LocalSessionRecord
    if (!parsed || typeof parsed.user !== 'string' || !parsed.user) return null
    return parsed
  } catch {
    return null
  }
}

function setLocalSession(username: string): void {
  try {
    const record: LocalSessionRecord = { user: username, at: Date.now() }
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(record))
  } catch {
    /* storage unavailable — session just won't persist */
  }
}

function clearLocalSession(): void {
  try {
    localStorage.removeItem(LOCAL_SESSION_KEY)
  } catch {
    /* ignore */
  }
}

// ---------- login / logout ----------

export interface OwnerLoginResult {
  ok: boolean
  error: string | null
}

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

/**
 * Attempts an owner login using the active authentication mode.
 * Failure always reads as "Invalid username or password." — no internal
 * Supabase configuration details are ever shown to the user.
 */
export async function loginOwner(username: string, password: string): Promise<OwnerLoginResult> {
  const cleanUser = username.trim()
  if (!cleanUser || !password) {
    return { ok: false, error: 'Invalid username or password.' }
  }

  // Production path: Supabase Auth (username field accepts the admin email)
  if (supabaseConfigured) {
    const { error } = await signInWithEmail(cleanUser, password)
    if (error) return { ok: false, error: 'Invalid username or password.' }

    const isAdmin = await checkIsAdmin()
    if (!isAdmin) {
      // Signed in but not listed in admin_users — reject and sign back out.
      await signOut().catch(() => undefined)
      return { ok: false, error: 'Invalid username or password.' }
    }
    return { ok: true, error: null }
  }

  // Local development path: .env credentials (compared via SHA-256 hash)
  const envCreds = getEnvAdminCredentials()
  if (!envCreds) {
    return {
      ok: false,
      error:
        'Owner login is not configured. For local development, add VITE_ADMIN_USERNAME and VITE_ADMIN_PASSWORD to your .env file.',
    }
  }

  const userOk = envCreds.username === cleanUser
  const passOk = userOk && (await sha256Hex(password)) === envCreds.passwordHash
  if (!userOk || !passOk) {
    return { ok: false, error: 'Invalid username or password.' }
  }

  setLocalSession(cleanUser)
  return { ok: true, error: null }
}

/** Returns the currently active owner session (if any). */
export async function getOwnerSession(): Promise<OwnerSession | null> {
  // Local dev session
  const local = getLocalSession()
  if (local) return { mode: 'local', username: local.user }

  // Supabase session (only when configured)
  if (supabaseConfigured) {
    const session = await getSession()
    if (!session) return null
    const isAdmin = await checkIsAdmin()
    if (!isAdmin) return null
    return { mode: 'supabase', username: session.user.email ?? 'Owner' }
  }

  return null
}

/** Signs the owner out and clears any local session. */
export async function logoutOwner(): Promise<void> {
  clearLocalSession()
  if (supabaseConfigured) {
    await signOut()
  }
}