import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { api } from '../lib/api'
import { withNext } from '../lib/nav'
import { AuthContext, useAuth, type AuthValue, type User } from './context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api<{ user: User | null }>('/auth/me')
      .then((r) => setUser(r.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo<AuthValue>(() => ({
    user,
    loading,
    register: async (input) => setUser((await api<{ user: User }>('/auth/register', { method: 'POST', body: input })).user),
    login: async (input) => setUser((await api<{ user: User }>('/auth/login', { method: 'POST', body: input })).user),
    logout: async () => {
      await api('/auth/logout', { method: 'POST' }).catch(() => undefined)
      setUser(null)
    },
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// UX guard only; the API enforces authentication on every protected endpoint.
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <p className="p-10 text-center text-ink-muted" role="status">Loading…</p>
  if (!user) return <Navigate to={withNext('/sign-in', location.pathname)} replace />
  return children
}
