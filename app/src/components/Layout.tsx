import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useAuth } from '../auth/context'
import { Logo } from './Logo'
import { Button, ButtonLink, Container } from './ui'

const nav = [
  { to: '/projects', label: 'Find Projects' },
  { to: '/freelancers', label: 'Explore Freelancers' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/categories', label: 'Categories' },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'text-violet-700' : 'text-ink hover:text-violet-700'}`

function Header() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cloud/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" aria-label="Worksy home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => <NavLink key={n.to} to={n.to} className={linkClass}>{n.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <NavLink to="/applications" className={linkClass}>My Applications</NavLink>
              <span className="px-2 text-sm text-ink-muted">{user.name.split(' ')[0]}</span>
              <Button variant="secondary" onClick={logout}>Sign out</Button>
            </>
          ) : (
            <>
              <ButtonLink to="/sign-in" variant="ghost">Sign In</ButtonLink>
              <ButtonLink to="/join">Join Worksy</ButtonLink>
            </>
          )}
        </div>
        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-xl hover:bg-violet-50 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>
      {open && (
        <div id="mobile-menu" onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)} className="reveal border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((n) => <NavLink key={n.to} to={n.to} className={({ isActive }) => `${linkClass({ isActive })} py-3 text-base`}>{n.label}</NavLink>)}
            {user ? (
              <div className="mt-3 grid gap-2">
                <NavLink to="/applications" className={({ isActive }) => `${linkClass({ isActive })} py-3 text-base`}>My Applications</NavLink>
                <Button variant="secondary" onClick={() => { setOpen(false); void logout() }}>Sign out ({user.name.split(' ')[0]})</Button>
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <ButtonLink to="/sign-in" variant="secondary">Sign In</ButtonLink>
                <ButtonLink to="/join">Join Worksy</ButtonLink>
              </div>
            )}
          </Container>
        </div>
      )}
    </header>
  )
}

const YEAR = new Date().getFullYear()

function Footer() {
  const cols = [
    { title: 'Clients', links: [['/projects', 'Explore Projects'], ['/freelancers', 'Explore Freelancers'], ['/how-it-works', 'How It Works']] },
    { title: 'Freelancers', links: [['/join', 'Join Worksy'], ['/categories', 'Categories'], ['/sign-in', 'Sign In']] },
  ]
  return (
    <footer className="mt-24 bg-ink text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm text-white/70">Work smarter. Hire better. A world of talent, and a better way to work.</p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="font-display text-sm font-semibold text-white">{c.title}</h2>
            <ul className="mt-3 space-y-2">
              {c.links.map(([to, label]) => (
                <li key={to + label}><Link to={to} className="text-sm text-white/70 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-sm text-white/60">© {YEAR} Worksy. Early preview: listings and profiles shown are sample data.</Container>
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
