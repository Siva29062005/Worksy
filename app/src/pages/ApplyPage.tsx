import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Field, FormError } from '../components/Field'
import { Button, Container, EmptyState } from '../components/ui'
import { api, ApiError } from '../lib/api'
import { budget } from '../lib/format'
import { useProject } from '../lib/useProject'

export default function ApplyPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { project, error: loadError } = useProject(id)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})

  useEffect(() => {
    if (project?.applied) navigate(`/projects/${project.id}`, { replace: true })
  }, [project, navigate])

  if (loadError) return <Container className="py-16"><EmptyState title="Job unavailable">{loadError}</EmptyState></Container>
  if (!project) return <p className="p-16 text-center text-ink-muted" role="status">Loading…</p>

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    setBusy(true); setError(''); setFields({})
    try {
      await api(`/projects/${project.id}/applications`, { method: 'POST', body: { price: Number(d.get('price')), days: Number(d.get('days')), message: String(d.get('message')) } })
      navigate(`/projects/${project.id}/applied`, { replace: true })
    } catch (err) {
      if (err instanceof ApiError) { setFields(err.fields); setError(Object.keys(err.fields).length ? '' : err.message) }
      else setError('Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  return (
    <Container className="py-6 sm:py-12">
      <div className="mx-auto max-w-xl">
        <Link to={`/projects/${project.id}`} className="inline-flex h-11 items-center gap-1 text-sm font-medium text-violet-700 hover:underline"><ArrowLeft size={16} aria-hidden="true" />Back to job</Link>
        <div className="rounded-card border border-line bg-white p-5 shadow-card sm:p-8">
          <p className="text-sm text-ink-muted">Applying for</p>
          <h1 className="text-xl sm:text-2xl">{project.title}</h1>
          <form onSubmit={submit} noValidate className="mt-6 space-y-5">
            <FormError>{error}</FormError>
            <Field id="price" label="Your price (₹ INR)" type="number" inputMode="numeric" min={1} step={1} required error={fields.price} hint={`Client budget: ${budget(project.budgetMin, project.budgetMax)}`} />
            <Field id="days" label="Delivery time (days)" type="number" inputMode="numeric" min={1} max={365} step={1} required error={fields.days} hint={`Client expects: ${project.duration}`} />
            <Field id="message" label="Cover message" multiline required minLength={20} maxLength={2000} error={fields.message} hint="Briefly explain your approach and why you're a good fit." />
            <Button type="submit" disabled={busy} className="w-full">{busy ? 'Submitting…' : 'Submit application'}</Button>
          </form>
        </div>
      </div>
    </Container>
  )
}
