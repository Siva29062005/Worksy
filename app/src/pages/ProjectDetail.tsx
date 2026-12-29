import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Clock, Share2, Wallet } from 'lucide-react'
import { useAuth } from '../auth/context'
import { Badge, ButtonLink, Container, EmptyState } from '../components/ui'
import { categoryName, type CategorySlug, type DemoProject } from '../data/demo'
import { budget } from '../lib/format'
import { withNext } from '../lib/nav'
import { useProject } from '../lib/useProject'

function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title, url })
      else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000) }
    } catch { /* user dismissed the share sheet */ }
  }
  return (
    <button type="button" onClick={share} className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-semibold hover:bg-violet-50">
      <Share2 size={16} aria-hidden="true" />{copied ? 'Link copied' : 'Share'}
    </button>
  )
}

function ApplyAction({ project, className = '' }: { project: DemoProject; className?: string }) {
  const { user, loading } = useAuth()
  if (loading) return <span className={`${className} h-12 animate-pulse rounded-xl bg-line`} aria-hidden="true" />
  if (project.applied)
    return <ButtonLink to="/applications" variant="secondary" className={`${className} !text-mint-700`}><Check size={18} aria-hidden="true" />Applied</ButtonLink>
  const to = user ? `/projects/${project.id}/apply` : withNext('/join', `/projects/${project.id}`)
  return <ButtonLink to={to} className={className}>Apply now</ButtonLink>
}

export default function ProjectDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { project, error } = useProject(id)

  if (error) return <Container className="py-16"><EmptyState title="Job unavailable">{error}</EmptyState><div className="mt-6 text-center"><ButtonLink to="/projects" variant="secondary">Browse jobs</ButtonLink></div></Container>
  if (!project) return <p className="p-16 text-center text-ink-muted" role="status">Loading job…</p>

  return (
    <>
      <Container className="pb-28 pt-6 lg:pb-12 lg:pt-10">
        <Link to="/projects" className="inline-flex h-11 items-center gap-1 text-sm font-medium text-violet-700 hover:underline"><ArrowLeft size={16} aria-hidden="true" />All jobs</Link>

        <div className="mt-2 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
          <article className="rounded-card border border-line bg-white p-5 shadow-card sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-mint/15 px-2.5 py-0.5 text-xs font-semibold text-mint-700">Open for applications</span>
              <Badge>{categoryName(project.category as CategorySlug)}</Badge>
            </div>
            <h1 className="mt-3 text-2xl sm:text-3xl">{project.title}</h1>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-cloud p-3">
                <dt className="flex items-center gap-1 text-xs text-ink-muted"><Wallet size={13} aria-hidden="true" />Budget</dt>
                <dd className="mt-0.5 font-semibold tabular">{budget(project.budgetMin, project.budgetMax)}</dd>
              </div>
              <div className="rounded-xl bg-cloud p-3">
                <dt className="flex items-center gap-1 text-xs text-ink-muted"><Clock size={13} aria-hidden="true" />Duration</dt>
                <dd className="mt-0.5 font-semibold">{project.duration}</dd>
              </div>
            </dl>

            <h2 className="mt-7 text-lg">Project description</h2>
            <div className="mt-2 space-y-3 text-ink-muted">
              {(project.description?.length ? project.description : [project.summary]).map((para) => <p key={para}>{para}</p>)}
            </div>

            {!!project.deliverables?.length && (
              <>
                <h2 className="mt-7 text-lg">What to deliver</h2>
                <ul className="mt-3 space-y-2">
                  {project.deliverables.map((d) => (
                    <li key={d} className="flex gap-2 text-ink-muted"><Check size={18} className="mt-0.5 shrink-0 text-mint-700" aria-hidden="true" />{d}</li>
                  ))}
                </ul>
              </>
            )}

            {!!project.references?.length && (
              <>
                <h2 className="mt-7 text-lg">Reference layouts</h2>
                <p className="mt-1 text-sm text-ink-muted">Simple wireframes showing the look and structure the client has in mind.</p>
                <ul className="mt-3 grid gap-4 sm:grid-cols-2">
                  {project.references.map((r) => (
                    <li key={r.src}>
                      <figure>
                        <img src={r.src} alt={r.caption} loading="lazy" className="w-full rounded-xl border border-line" />
                        <figcaption className="mt-1.5 text-sm text-ink-muted">{r.caption}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-7 text-lg">Timeline</h2>
            <p className="mt-2 flex items-center gap-2 text-ink-muted"><Clock size={16} aria-hidden="true" />Expected delivery: <span className="font-semibold text-ink">{project.duration}</span></p>

            <h2 className="mt-7 text-lg">Skills needed</h2>
            <ul className="mt-2 flex flex-wrap gap-2">{project.skills.map((s) => <li key={s}><Badge>{s}</Badge></li>)}</ul>

            {project.client && (
              <div className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-violet-50 font-display font-bold text-violet-700" aria-hidden="true">{project.client.split(' ').map((w) => w[0]).join('')}</span>
                <div><p className="text-xs text-ink-muted">Posted by</p><p className="font-semibold">{project.client}</p></div>
              </div>
            )}

            <p className="mt-5 text-sm text-ink-muted tabular">{project.proposals ?? 0} {project.proposals === 1 ? 'freelancer has' : 'freelancers have'} applied so far.</p>
          </article>

          <aside className="hidden h-fit rounded-card border border-line bg-white p-6 shadow-card lg:block">
            <p className="text-sm text-ink-muted">Budget guidance</p>
            <p className="font-display text-2xl font-bold tabular">{budget(project.budgetMin, project.budgetMax)}</p>
            <ApplyAction project={project} className="mt-5 w-full" />
            {!user && <p className="mt-3 text-sm text-ink-muted">You'll create a free account first. It takes under a minute.</p>}
            <div className="mt-4"><ShareButton title={project.title} /></div>
          </aside>
        </div>

        <div className="mt-6 lg:hidden"><ShareButton title={project.title} /></div>
      </Container>

      {/* Mobile sticky apply bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-ink-muted">Budget</p>
            <p className="truncate font-semibold tabular">{budget(project.budgetMin, project.budgetMax)}</p>
          </div>
          <ApplyAction project={project} className="flex-1" />
        </div>
      </div>
    </>
  )
}
