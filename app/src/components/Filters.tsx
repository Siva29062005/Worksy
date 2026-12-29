import { Search } from 'lucide-react'
import { categories } from '../data/demo'

const field = 'h-12 w-full rounded-xl border border-line bg-white px-3 text-base focus:border-violet'

export function Filters({ q, category, onQ, onCategory, label }: { q: string; category: string; onQ: (v: string) => void; onCategory: (v: string) => void; label: string }) {
  return (
    <form role="search" aria-label={label} className="grid gap-3 sm:grid-cols-[1fr_16rem]" onSubmit={(e) => e.preventDefault()}>
      <div className="relative">
        <label htmlFor="q" className="sr-only">Search by keyword or skill</label>
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
        <input id="q" type="search" value={q} onChange={(e) => onQ(e.target.value)} placeholder="Search by keyword or skill" className={`${field} pl-9`} />
      </div>
      <div>
        <label htmlFor="cat" className="sr-only">Category</label>
        <select id="cat" value={category} onChange={(e) => onCategory(e.target.value)} className={field}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
    </form>
  )
}
