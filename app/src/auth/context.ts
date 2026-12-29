import { createContext, useContext } from 'react'

export interface User { id: number; name: string; username: string; email: string }
export interface AuthValue {
  user: User | null
  loading: boolean
  register: (input: { name: string; username: string; email: string; password: string }) => Promise<void>
  login: (input: { username: string; password: string }) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthValue | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
