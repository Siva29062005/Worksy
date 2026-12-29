import { Navigate, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { ButtonLink, Container } from '../components/ui'
import { useProject } from '../lib/useProject'

export default function Applied() {
  const { id } = useParams()
  const { project, error } = useProject(id)

  if (error) return <Navigate to="/projects" replace />
  if (!project) return <p className="p-16 text-center text-ink-muted" role="status">Loading…</p>
  if (!project.applied) return <Navigate to={`/projects/${project.id}`} replace />

  return (
    <Container className="py-10 sm:py-16">
      <div className="reveal mx-auto max-w-md rounded-card border border-line bg-white p-6 text-center shadow-card sm:p-8" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint/15 text-mint-700"><Check size={32} aria-hidden="true" /></span>
        <h1 className="mt-5 text-2xl sm:text-3xl">Application submitted</h1>
        <p className="mt-2 text-ink-muted">Your quotation for <span className="font-semibold text-ink">{project.title}</span> has been sent.</p>

        <div className="mt-6 rounded-xl bg-cloud p-4 text-left text-sm">
          <p className="font-semibold">What happens next</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-muted">
            <li>Your application is saved to your account as <span className="font-medium text-ink">Submitted</span>.</li>
            <li>You can review or withdraw it anytime in My Applications.</li>
          </ul>
        </div>

        <div className="mt-6 grid gap-3">
          <ButtonLink to="/applications">View my applications</ButtonLink>
          <ButtonLink to="/projects" variant="secondary">Find more jobs</ButtonLink>
        </div>
      </div>
    </Container>
  )
}
