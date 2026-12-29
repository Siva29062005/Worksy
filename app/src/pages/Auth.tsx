import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/context'
import { Field, FormError } from '../components/Field'
import { Button, Container } from '../components/ui'
import { ApiError } from '../lib/api'
import { safeNext, withNext } from '../lib/nav'

function Shell({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <Container className="py-8 sm:py-16">
      <div className="reveal mx-auto max-w-md rounded-card border border-line bg-white p-5 shadow-card sm:p-8">
        <h1 className="text-2xl sm:text-3xl">{title}</h1>
        <p className="mt-2 text-ink-muted">{sub}</p>
        {children}
      </div>
    </Container>
  )
}

function useSubmit(action: (data: FormData) => Promise<void>) {
  const navigate = useNavigate()
  const next = safeNext(useSearchParams()[0].get('next'))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBusy(true); setError(''); setFields({})
    try {
      await action(new FormData(e.currentTarget))
      navigate(next, { replace: true })
    } catch (err) {
      if (err instanceof ApiError) { setError(Object.keys(err.fields).length ? '' : err.message); setFields(err.fields) }
      else setError('Something went wrong. Please try again.')
    } finally { setBusy(false) }
  }
  return { onSubmit, busy, error, fields, next }
}

const text = (d: FormData, k: string) => String(d.get(k) ?? '')

export function SignIn() {
  const { login } = useAuth()
  const { onSubmit, busy, error, fields, next } = useSubmit((d) => login({ username: text(d, 'username'), password: text(d, 'password') }))
  return (
    <Shell title="Welcome back" sub="Sign in to apply for freelance work.">
      <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
        <FormError>{error}</FormError>
        <Field id="username" label="Username or email" autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} required error={fields.username} />
        <Field id="password" label="Password" type="password" autoComplete="current-password" required error={fields.password} />
        <Button type="submit" disabled={busy} className="w-full">{busy ? 'Signing in…' : 'Sign In'}</Button>
      </form>
      <p className="mt-6 text-sm text-ink-muted">New to Worksy? <Link to={withNext('/join', next)} className="font-semibold text-violet-700 hover:underline">Create an account</Link></p>
    </Shell>
  )
}

export function Join() {
  const { register } = useAuth()
  const { onSubmit, busy, error, fields, next } = useSubmit((d) => register({ name: text(d, 'name'), email: text(d, 'email'), username: text(d, 'username'), password: text(d, 'password') }))
  const applying = next.startsWith('/projects/')
  return (
    <Shell title="Create your account" sub={applying ? 'Just a few details, then you can apply for this job.' : 'Create an account to apply for freelance work.'}>
      <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
        <FormError>{error}</FormError>
        <Field id="name" label="Full name" autoComplete="name" required error={fields.name} />
        <Field id="email" label="Email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" required error={fields.email} />
        <Field id="username" label="Username" autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} required hint="3–20 letters, numbers or underscores." error={fields.username} />
        <Field id="password" label="Password" type="password" autoComplete="new-password" required minLength={8} hint="At least 8 characters." error={fields.password} />
        <Button type="submit" disabled={busy} className="w-full">{busy ? 'Creating account…' : 'Create account'}</Button>
      </form>
      <p className="mt-6 text-sm text-ink-muted">Already have an account? <Link to={withNext('/sign-in', next)} className="font-semibold text-violet-700 hover:underline">Sign In</Link></p>
    </Shell>
  )
}
