// Temporary geometric "W" mark (two sides connecting). Replace this file when the final logo asset exists.
export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#6757E8" />
      <path d="M6.5 9.5 11 22.5 16 13l5 9.5 4.5-13" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="8.5" r="1.8" fill="#A99CFB" />
    </svg>
  )
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark />
      <span className={`font-display text-[1.4rem] font-bold tracking-tight ${onDark ? 'text-white' : 'text-ink'}`}>
        worksy<span className={onDark ? 'text-lavender' : 'text-violet'}>.</span>
      </span>
      <span className="sr-only">Worksy home</span>
    </span>
  )
}
