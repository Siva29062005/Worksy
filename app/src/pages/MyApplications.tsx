import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, EmptyState, PageHeader, Badge, ButtonLink } from '../components/ui'
import { api } from '../lib/api'
import { money } from '../lib/format'

interface Application { id: number; projectId: string; projectTitle: string; price: number; days: number; message: string; status: 'SUBMITTED' | 'WITHDRAWN'; createdAt: string }

export default function MyApplications() {
  const [apps, setApps] = useState<Application[] | null>(null)
  const [error, setError] = useState('')

  const load = () => api<{ applications: Application[] }>('/applications').then((r) => setApps(r.applications)).catch((e: Error) => setError(e.message))
  useEffect(() => { void load() }, [])

  const withdraw = async (id: number) => {
    if (!window.confirm('Withdraw this application?')) return
    try { await api(`/applications/${id}`, { method: 'DELETE' }); setError(''); await load() }
    catch (e) { setError((e as Error).message) }
  }

  return (
    <>
      <PageHeader title="My applications">Track the quotations you've sent.</PageHeader>
      <Container className="py-10">
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
        {apps === null ? (
          !error && <p className="text-ink-muted" role="status">Loading…</p>
        ) : apps.length === 0 ? (
          <EmptyState title="No applications yet"><span className="block">Find a project that fits your skills and send your first quotation.</span><span className="mt-4 inline-block"><ButtonLink to="/projects">Find projects</ButtonLink></span></EmptyState>
        ) : (
          <ul className="space-y-4">
            {apps.map((a) => (
              <li key={a.id} className="rounded-card border border-line bg-white p-5 shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="text-lg"><Link to={`/projects/${a.projectId}`} className="hover:text-violet-700">{a.projectTitle}</Link></h2>
                  <Badge>{a.status === 'SUBMITTED' ? 'Submitted' : 'Withdrawn'}</Badge>
                </div>
                <p className="mt-2 text-sm font-semibold tabular">{money(a.price)} · {a.days} days</p>
                <p className="mt-2 whitespace-pre-line text-sm text-ink-muted">{a.message}</p>
                {a.status === 'SUBMITTED' && (
                  <button type="button" onClick={() => withdraw(a.id)} className="mt-3 text-sm font-semibold text-red-700 hover:underline">Withdraw application</button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  )
}
