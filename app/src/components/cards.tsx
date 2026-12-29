import { BrainCircuit, Check, Briefcase, Clapperboard, Clock, Code2, FileText, MapPin, Megaphone, Palette, PenTool, Smartphone, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, categoryName, type DemoFreelancer, type DemoProject } from '../data/demo'
import { Badge } from './ui'
import { budget, money } from '../lib/format'

const icons: Record<string, LucideIcon> = { Code2, Smartphone, PenTool, Palette, FileText, Megaphone, Clapperboard, BrainCircuit, Briefcase }

export function CategoryIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Briefcase
  return <Icon size={size} aria-hidden="true" />
}


const cardClass = 'rounded-card border border-line bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift'

export function CategoryCard({ c }: { c: (typeof categories)[number] }) {
  return (
    <Link to={`/projects?category=${c.slug}`} className={`${cardClass} flex items-start gap-4`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet"><CategoryIcon name={c.icon} /></span>
      <span>
        <span className="block font-display font-semibold">{c.name}</span>
        <span className="block text-sm text-ink-muted">{c.blurb}</span>
      </span>
    </Link>
  )
}

export function ProjectCard({ p }: { p: DemoProject }) {
  return (
    <article className={`${cardClass} relative`}>
      <div className="flex items-center justify-between gap-3">
        <Badge>{categoryName(p.category)}</Badge>
        {p.applied ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-mint-700"><Check size={13} aria-hidden="true" />Applied</span>
        ) : p.proposals !== undefined ? (
          <span className="text-xs text-ink-muted tabular">{p.proposals} {p.proposals === 1 ? 'proposal' : 'proposals'}</span>
        ) : null}
      </div>
      <h3 className="mt-3 text-lg"><Link to={`/projects/${p.id}`} className="after:absolute after:inset-0 hover:text-violet-700">{p.title}</Link></h3>
      <p className="mt-1 text-sm text-ink-muted">{p.summary}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Required skills">
        {p.skills.map((s) => <li key={s}><Badge>{s}</Badge></li>)}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
        <span className="font-semibold tabular">{budget(p.budgetMin, p.budgetMax)}<span className="ml-1 font-normal text-ink-muted">budget</span></span>
        <span className="inline-flex items-center gap-1 text-ink-muted"><Clock size={14} aria-hidden="true" />{p.duration}</span>
      </div>
    </article>
  )
}

export function FreelancerCard({ f }: { f: DemoFreelancer }) {
  const initials = f.name.split(' ').map((w) => w[0]).join('')
  return (
    <article className={cardClass}>
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-violet-50 font-display font-bold text-violet-700" aria-hidden="true">{initials}</span>
        <div>
          <h3 className="text-base">{f.name}</h3>
          <p className="inline-flex items-center gap-1 text-sm text-ink-muted"><MapPin size={13} aria-hidden="true" />{f.location}</p>
        </div>
      </div>
      <p className="mt-3 text-sm">{f.headline}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Skills">
        {f.skills.map((s) => <li key={s}><Badge>{s}</Badge></li>)}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
        <span className="font-semibold tabular">{money(f.rate)}<span className="font-normal text-ink-muted"> / hour (indicative)</span></span>
        <span className="text-ink-muted">{f.availability}</span>
      </div>
    </article>
  )
}
