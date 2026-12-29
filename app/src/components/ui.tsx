import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50'
const variants: Record<Variant, string> = {
  primary: 'bg-violet text-white hover:bg-violet-700',
  secondary: 'border border-line bg-white text-ink hover:border-lavender hover:bg-violet-50',
  ghost: 'text-ink hover:bg-violet-50',
}

export function ButtonLink({ to, variant = 'primary', children, className = '' }: { to: string; variant?: Variant; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}

export function Button({ variant = 'primary', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button {...props} className={`${base} ${variants[variant]} ${className}`} />
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

export function SectionHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-violet-700">{eyebrow}</p>}
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-lg text-ink-muted">{children}</p>}
    </div>
  )
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border-b border-line bg-white">
      <Container className="py-12 sm:py-16">
        <h1 className="reveal text-4xl sm:text-5xl">{title}</h1>
        {children && <p className="reveal mt-4 max-w-2xl text-lg text-ink-muted" style={{ '--d': '80ms' } as React.CSSProperties}>{children}</p>}
      </Container>
    </div>
  )
}

export function DemoNotice({ children = 'Sample data for demonstration only. These are fictional people and projects, not verified users.' }: { children?: ReactNode }) {
  return (
    <p className="inline-flex items-start gap-2 rounded-lg bg-violet-50 px-3 py-2 text-sm text-violet-700" role="note">
      <span className="font-semibold">Demo data:</span> <span>{children}</span>
    </p>
  )
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-cloud px-2.5 py-0.5 text-xs font-medium text-ink-muted ring-1 ring-line">{children}</span>
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-line bg-white p-10 text-center" role="status">
      <h3 className="text-lg">{title}</h3>
      <p className="mt-1 text-ink-muted">{children}</p>
    </div>
  )
}
