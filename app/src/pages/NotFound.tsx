import { ButtonLink, Container } from '../components/ui'

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-3 text-ink-muted">That page doesn't exist or has moved.</p>
      <div className="mt-6"><ButtonLink to="/">Back to home</ButtonLink></div>
    </Container>
  )
}
