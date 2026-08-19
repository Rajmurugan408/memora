import { useEffect, useState } from 'react'
import { getOwnerSession } from '@/services/ownerAuth'
import type { OwnerAuthMode } from '@/services/ownerAuth'
import { onAuthChange } from '@/services/auth'

interface OwnerAuthState {
  loading: boolean
  authenticated: boolean
  /** display name — local username or Supabase email */
  username: string | null
  mode: OwnerAuthMode
}

const ANONYMOUS: OwnerAuthState = {
  loading: false,
  authenticated: false,
  username: null,
  mode: null,
}

/**
 * Unified owner session state covering both auth modes:
 * - local development session (persisted in localStorage)
 * - Supabase Auth session (refreshed live via onAuthStateChange)
 */
export function useOwnerAuth(): OwnerAuthState {
  const [state, setState] = useState<OwnerAuthState>({ ...ANONYMOUS, loading: true })

  useEffect(() => {
    let active = true

    const refresh = async () => {
      const session = await getOwnerSession()
      if (!active) return
      if (!session) {
        setState({ ...ANONYMOUS })
        return
      }
      setState({
        loading: false,
        authenticated: true,
        username: session.username,
        mode: session.mode,
      })
    }

    void refresh()
    const unsubscribe = onAuthChange(() => void refresh())

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  return state
}