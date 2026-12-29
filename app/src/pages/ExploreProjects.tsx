import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/context'
import { ProjectCard } from '../components/cards'
import { Filters } from '../components/Filters'
import { Container, DemoNotice, EmptyState, PageHeader } from '../components/ui'
import type { DemoProject } from '../data/demo'
import { api } from '../lib/api'

export default function ExploreProjects() {
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const [projects, setProjects] = useState<DemoProject[] | null>(null)
  const [error, setError] = useState('')
  const q = params.get('q') ?? ''
  const category = params.get('category') ?? ''

  useEffect(() => {
    api<{ projects: DemoProject[] }>('/projects')
      .then((r) => { setProjects(r.projects); setError('') })
      .catch((e: Error) => setError(e.message))
  }, [user?.id]) // refetch so "Applied" reflects the signed-in user

  const set = (key: string) => (v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(key, v); else next.delete(key)
    setParams(next, { replace: true })
  }

  const needle = q.trim().toLowerCase()
  const results = (projects ?? []).filter((p) =>
    (!category || p.category === category) &&
    (!needle || [p.title, p.summary, ...p.skills].some((t) => t.toLowerCase().includes(needle))),
  )

  return (
    <>
      <PageHeader title="Find projects">{user ? `Welcome, ${user.name.split(' ')[0]}. Pick a project and send your quotation.` : 'Browse open projects. Create a free account to apply.'}</PageHeader>
      <Container className="py-10">
        <Filters label="Filter projects" q={q} category={category} onQ={set('q')} onCategory={set('category')} />
        <div className="mt-4"><DemoNotice>These projects are fictional samples for testing.</DemoNotice></div>
        {error ? (
          <div className="mt-6"><EmptyState title="Couldn't load projects">{error}</EmptyState></div>
        ) : projects === null ? (
          <p className="mt-6 text-ink-muted" role="status">Loading projects…</p>
        ) : (
          <>
            <p className="mt-6 text-sm text-ink-muted" aria-live="polite">{results.length} {results.length === 1 ? 'project' : 'projects'}</p>
            {results.length ? (
              <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{results.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
            ) : (
              <div className="mt-4"><EmptyState title="No projects match">Try a different keyword or clear the category filter.</EmptyState></div>
            )}
          </>
        )}
      </Container>
    </>
  )
}
