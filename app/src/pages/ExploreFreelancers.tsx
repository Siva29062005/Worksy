import { useSearchParams } from 'react-router-dom'
import { FreelancerCard } from '../components/cards'
import { Filters } from '../components/Filters'
import { Container, DemoNotice, EmptyState, PageHeader } from '../components/ui'
import { freelancers } from '../data/demo'

export default function ExploreFreelancers() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const set = (key: string) => (v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(key, v); else next.delete(key)
    setParams(next, { replace: true })
  }

  const needle = q.trim().toLowerCase()
  const results = freelancers.filter((f) =>
    (!category || f.category === category) &&
    (!needle || [f.name, f.headline, ...f.skills].some((t) => t.toLowerCase().includes(needle))),
  )

  return (
    <>
      <PageHeader title="Explore freelancers">Preview the kind of profiles clients will browse. Ratings and reviews appear once real projects are completed.</PageHeader>
      <Container className="py-10">
        <Filters label="Filter freelancers" q={q} category={category} onQ={set('q')} onCategory={set('category')} />
        <div className="mt-4"><DemoNotice /></div>
        <p className="mt-6 text-sm text-ink-muted" aria-live="polite">{results.length} {results.length === 1 ? 'freelancer' : 'freelancers'}</p>
        {results.length ? (
          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{results.map((f) => <FreelancerCard key={f.id} f={f} />)}</div>
        ) : (
          <div className="mt-4"><EmptyState title="No freelancers match">Try a different keyword or clear the category filter.</EmptyState></div>
        )}
      </Container>
    </>
  )
}
