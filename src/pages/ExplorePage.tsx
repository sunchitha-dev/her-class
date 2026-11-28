import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { CourseCard } from '../components/ui/CourseCard'
import { categories, searchCourses } from '../lib/data'
import AnimatedContent from '../components/ui/AnimatedContent'

const sorts = ['Most popular', 'Highest rated', 'Newest', 'Price low to high', 'Price high to low']
const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced']
const prices = ['All', 'Free', 'Paid']

export default function ExplorePage() {
  const [sp, setSp] = useSearchParams()
  const [q, setQ] = useState(sp.get('q') || '')
  const [cat, setCat] = useState(sp.get('category') || 'All')
  const [diff, setDiff] = useState('All')
  const [price, setPrice] = useState('All')
  const [sort, setSort] = useState('Most popular')
  const [open, setOpen] = useState(false)

  // eslint-disable-next-line react-hooks/set-state-in-effect -- sync local filter state from URL
  useEffect(() => { setQ(sp.get('q') || ''); setCat(sp.get('category') || 'All') }, [sp])
  const results = useMemo(() => searchCourses(q, { category: cat, difficulty: diff, price, sort }), [q, cat, diff, price, sort])
  const activeFilters = [cat !== 'All' ? cat : null, diff !== 'All' ? diff : null, price !== 'All' ? price : null].filter(Boolean) as string[]

  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <div className="grid lg:grid-cols-[1fr_.8fr] gap-8 items-end border-b border-[var(--line)] pb-10 md:pb-14">
        <div>
          <p className="eyebrow mb-4">Course catalogue</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,6.2rem)] font-bold leading-[0.9] tracking-[-0.05em] max-w-[8ch]">Find your next skill.</h1>
        </div>
        <p className="text-[var(--mute)] text-lg leading-relaxed max-w-[34ch] lg:pb-2">A curated catalogue of women teaching design, code, finance, craft, business, and more.</p>
      </div>

      <div className="mt-8 flex flex-col lg:flex-row gap-3">
        <div className="flex-1 flex items-center gap-3 px-5 py-3.5 rounded-full border border-[var(--line)] bg-white/45">
          <Search size={18} className="text-[var(--mute)]" />
          <input value={q} onChange={(e) => { const v = e.target.value; setQ(v); setSp((p) => { if (v) p.set('q', v); else p.delete('q'); return p }, { replace: true }) }} placeholder="Search courses, skills, instructors..." className="w-full bg-transparent outline-none text-sm" aria-label="Search courses" />
        </div>
        <button onClick={() => setOpen(!open)} className="pill text-sm"><SlidersHorizontal size={16} /> Filters</button>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="pill text-sm bg-white/45 outline-none" aria-label="Sort courses">{sorts.map((s) => <option key={s}>{s}</option>)}</select>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button onClick={() => { setCat('All'); setSp((p) => { p.delete('category'); return p }, { replace: true }) }} className={`px-4 py-2 rounded-full text-sm border transition-colors ${cat === 'All' ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]' : 'border-[var(--line)] text-[var(--mute)] hover:text-[var(--ink)]'}`}>All</button>
        {categories.map((c) => <button key={c} onClick={() => { setCat(c); setSp((p) => { p.set('category', c); return p }, { replace: true }) }} className={`px-4 py-2 rounded-full text-sm border transition-colors ${cat === c ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]' : 'border-[var(--line)] text-[var(--mute)] hover:text-[var(--ink)]'}`}>{c}</button>)}
      </div>

      {open && (
        <div className="mt-5 p-6 rounded-[28px] border border-[var(--line)] bg-white/40 grid sm:grid-cols-3 gap-5">
          <label className="text-sm flex flex-col gap-2"><span className="eyebrow">Difficulty</span><select value={diff} onChange={(e) => setDiff(e.target.value)} className="px-4 py-3 rounded-xl border border-[var(--line)] bg-white/80 outline-none">{difficulties.map((d) => <option key={d}>{d}</option>)}</select></label>
          <label className="text-sm flex flex-col gap-2"><span className="eyebrow">Price</span><select value={price} onChange={(e) => setPrice(e.target.value)} className="px-4 py-3 rounded-xl border border-[var(--line)] bg-white/80 outline-none">{prices.map((p) => <option key={p}>{p}</option>)}</select></label>
          <div className="text-sm flex flex-col gap-2"><span className="eyebrow">Results</span><div className="px-4 py-3 rounded-xl border border-[var(--line)] bg-[var(--paper)]">{results.length} courses</div></div>
        </div>
      )}

      {activeFilters.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {activeFilters.map((f) => <span key={f} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent)]/45 text-sm">{f}</span>)}
          <button onClick={() => { setCat('All'); setDiff('All'); setPrice('All'); setSp({}) }} className="text-sm text-[var(--mute)] hover:text-[var(--ink)] inline-flex items-center gap-1"><X size={14} /> Clear</button>
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">
        {results.map((c) => <CourseCard key={c.id} course={c} />)}
      </div>
      {results.length === 0 && <div className="py-24 text-center"><p className="font-display text-3xl font-semibold">No matches</p><p className="text-[var(--mute)] mt-2">Try a different search or filter.</p></div>}
    </AnimatedContent></main>
  )
}
