import { ButtonLink, Container, PageHeader, SectionHeading } from '../components/ui'

const client = [
  ['Register as a client', 'Create an account and add basic profile information.'],
  ['Publish a project', 'Describe the work, category, skills, budget guidance, and desired delivery date.'],
  ['Receive proposals', 'Freelancers respond with a price, timeline, scope, and a message tailored to your project.'],
  ['Compare and shortlist', 'Weigh price, delivery time, experience, portfolio relevance, and reviews. Message candidates if you have questions.'],
  ['Accept a proposal', 'Choose your freelancer and agree the scope before work begins.'],
  ['Review the work', 'Approve completion and leave feedback.'],
]
const freelancer = [
  ['Register as a freelancer', 'Build a profile with your skills, experience, and languages.'],
  ['Add portfolio work', 'Show relevant examples so clients can judge fit.'],
  ['Discover projects', 'Search and filter open projects by category, skills, and budget.'],
  ['Submit a quotation', 'Set your own price and delivery estimate, and explain your approach.'],
  ['Track your proposals', 'See whether each is submitted, shortlisted, or accepted.'],
  ['Deliver and build reputation', 'Complete the agreed work and earn reviews from completed projects.'],
]

function Steps({ title, items }: { title: string; items: string[][] }) {
  return (
    <div>
      <h2 className="text-2xl">{title}</h2>
      <ol className="mt-6 space-y-5">
        {items.map(([t, d], i) => (
          <li key={t} className="flex gap-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet text-sm font-bold text-white tabular" aria-hidden="true">{i + 1}</span>
            <div>
              <h3 className="text-base">{t}</h3>
              <p className="text-ink-muted">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <>
      <PageHeader title="How Worksy works">Clients publish projects. Freelancers send quotations. Together they agree on the right scope, price, and timeline.</PageHeader>
      <Container className="grid gap-14 py-16 md:grid-cols-2">
        <Steps title="For clients" items={client} />
        <Steps title="For freelancers" items={freelancer} />
      </Container>
      <Container className="pb-4">
        <div className="rounded-card border border-line bg-white p-8">
          <SectionHeading title="Not a race to the lowest price">
            Proposals are compared on price, delivery time, skills, portfolio relevance, and reviews, so clients can find the best value, not just the cheapest offer.
          </SectionHeading>
          <p className="mt-4 max-w-2xl text-sm text-ink-muted">Early test version: you can create an account, sign in, and apply to sample projects. Posting projects, messaging, contracts, and payments are not available yet.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/join">Join Worksy</ButtonLink>
            <ButtonLink to="/projects" variant="secondary">Explore projects</ButtonLink>
          </div>
        </div>
      </Container>
    </>
  )
}
