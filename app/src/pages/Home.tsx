import { ClipboardList, FileSearch, Handshake, ArrowRight, Scale, ShieldCheck, Globe2 } from 'lucide-react'
import { CategoryCard, ProjectCard } from '../components/cards'
import { money } from '../lib/format'
import { ButtonLink, Container, DemoNotice, SectionHeading } from '../components/ui'
import { categories, projects } from '../data/demo'

const steps = [
  { icon: ClipboardList, title: 'Tell us what you want to build', text: 'Clients publish a project with scope, skills, budget guidance, and a target delivery date.' },
  { icon: FileSearch, title: 'Make your offer count', text: 'Freelancers send a personalised quotation with their own price, timeline, and approach.' },
  { icon: Handshake, title: 'The right talent, at the right value', text: 'Compare proposals side by side and choose the freelancer who fits your project best.' },
]

const sampleProposals = [
  { name: 'Amara O.', price: 2800, days: 28, note: 'Strong match: built similar booking tools' },
  { name: 'Diego R.', price: 2400, days: 30, note: 'Lower price, longer timeline' },
  { name: 'Studio Nine', price: 3500, days: 21, note: 'Includes design and 30 days of support' },
]

export default function Home() {
  return (
    <>
      <section className="bg-white">
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="reveal mb-4 inline-block rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-700">Your talent. Your terms.</p>
            <h1 className="reveal text-4xl sm:text-6xl" style={{ '--d': '60ms' } as React.CSSProperties}>
              Great work starts <span className="text-violet">here.</span>
            </h1>
            <p className="reveal mt-5 max-w-xl text-lg text-ink-muted" style={{ '--d': '120ms' } as React.CSSProperties}>
              Worksy connects clients with independent professionals. Publish a project, receive personalised quotations, and choose on value, not just price.
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3" style={{ '--d': '180ms' } as React.CSSProperties}>
              <ButtonLink to="/join">Find talent <ArrowRight size={16} aria-hidden="true" /></ButtonLink>
              <ButtonLink to="/projects" variant="secondary">Explore projects</ButtonLink>
            </div>
          </div>

          <div className="reveal rounded-card border border-line bg-cloud p-5" style={{ '--d': '240ms' } as React.CSSProperties}>
            <p className="font-display font-semibold">Coffee shop website (HTML &amp; CSS)</p>
            <p className="text-sm text-ink-muted">3 proposals, compared on more than price</p>
            <ul className="mt-4 space-y-3">
              {sampleProposals.map((p) => (
                <li key={p.name} className="rounded-xl border border-line bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{p.name}</span>
                    <span className="font-semibold tabular">{money(p.price)}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-sm text-ink-muted">
                    <span>{p.note}</span>
                    <span className="tabular">{p.days} days</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4"><DemoNotice>Illustrative example, not real proposals.</DemoNotice></div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="How it works" title="A clearer way to hire and get hired">Three steps from idea to agreed scope.</SectionHeading>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal rounded-card border border-line bg-white p-6 shadow-card" style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet"><s.icon size={22} aria-hidden="true" /></span>
                <h3 className="mt-4 text-lg"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                <p className="mt-2 text-ink-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8"><ButtonLink to="/how-it-works" variant="secondary">Learn more</ButtonLink></div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-20">
        <Container>
          <SectionHeading eyebrow="Why Worksy" title="Value over the lowest bid" />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              { icon: Scale, t: 'Transparent pricing', d: 'Freelancers set their own price and scope, so clients can see exactly what they are comparing.' },
              { icon: ShieldCheck, t: 'Expectations up front', d: 'Price, scope, and delivery are clear before work begins.' },
              { icon: Globe2, t: 'A world of talent', d: 'Opportunity for everyone, with skills and delivery quality counting as much as price.' },
            ].map((x) => (
              <div key={x.t}>
                <x.icon className="text-violet" size={24} aria-hidden="true" />
                <h3 className="mt-3 text-lg">{x.t}</h3>
                <p className="mt-1 text-ink-muted">{x.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Categories" title="Work across every discipline" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((c) => <CategoryCard key={c.slug} c={c} />)}
          </div>
          <div className="mt-8"><ButtonLink to="/categories" variant="secondary">All categories</ButtonLink></div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Open projects" title="Projects looking for people" />
            <DemoNotice />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {projects.slice(0, 3).map((p) => <ProjectCard key={p.id} p={p} />)}
          </div>
          <div className="mt-8"><ButtonLink to="/projects" variant="secondary">Explore all projects</ButtonLink></div>
        </Container>
      </section>

      <section className="pb-4">
        <Container>
          <div className="rounded-[20px] bg-ink px-6 py-14 text-center text-white sm:px-12">
            <h2 className="text-3xl sm:text-4xl">Great projects deserve great people.</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/70">Join Worksy as a client or a freelancer.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/join">Join Worksy</ButtonLink>
              <ButtonLink to="/sign-in" variant="secondary">Sign In</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
