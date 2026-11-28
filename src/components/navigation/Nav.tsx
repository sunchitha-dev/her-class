import { Search, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../../lib/store'
import { cn } from '../../lib/utils'

export function Nav({ overlay: _overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [show, setShow] = useState(true)
  const lastY = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const nav = useNavigate()
  const { user, signOut } = useStore()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (open) { setShow(true); lastY.current = y; return }
      if (y < 40) setShow(true)
      else if (y > lastY.current) setShow(true)
      else setShow(false)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (q.trim()) nav(`/explore?q=${encodeURIComponent(q.trim())}`)
    else nav('/explore')
    setOpen(false)
  }

  const link = 'text-sm text-[var(--ink)]/80 hover:text-[var(--ink)] transition-colors'
  return (
    <header className={cn('fixed top-0 inset-x-0 z-[160] transition-transform duration-300', show ? 'translate-y-0' : '-translate-y-full', 'bg-white/30 backdrop-blur-xl border-b border-white/30 shadow-[0_2px_16px_rgba(0,0,0,0.04)]')}>
      <div className="container relative flex items-center justify-end lg:justify-between gap-4 py-4">
        <Link to="/" className="flex items-center gap-3 shrink-0 lg:static absolute left-1/2 -translate-x-1/2 lg:translate-x-0" aria-label="HERCLASS home">
          <div className="font-display font-extrabold leading-[0.92] tracking-[-0.04em] text-[1.35rem]">
            <div>HER</div><div>CLASS</div>
          </div>
          <div className="hidden sm:block text-[10px] tracking-[0.22em] text-[var(--mute)] uppercase leading-tight">Women<br/>Teaching<br/>Women</div>
        </Link>

        <form onSubmit={submit} className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-4 px-4 py-2.5 rounded-full border border-[var(--line)] bg-white/50 backdrop-blur-sm">
          <Search size={16} className="text-[var(--mute)] shrink-0" />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a skill, course or mentor" className="w-full bg-transparent outline-none text-sm placeholder:text-[var(--mute)]" aria-label="Search courses" />
          <kbd className="text-[10px] text-[var(--mute)] border border-[var(--line)] rounded px-1.5 py-0.5">/</kbd>
        </form>

        <nav className="hidden lg:flex items-center gap-5">
          <NavLink to="/explore" className={link}>Explore</NavLink>
          <NavLink to="/teach" className={link}>Teach on HERCLASS</NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
              <button onClick={signOut} className={link}>Sign out</button>
              <Link to="/my-learning" className="pill pill-primary text-sm !py-2 !px-4">My Learning</Link>
            </>
          ) : (
            <>
              <NavLink to="/login" className={link}>Sign in</NavLink>
              <Link to="/signup" className="pill pill-primary text-sm !py-2.5 !px-5">Join HERCLASS</Link>
            </>
          )}
        </nav>

        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28, ease: 'easeOut' }} className="lg:hidden border-t border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-md px-6 py-5 flex flex-col gap-4 overflow-hidden">
            <form onSubmit={submit} className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--line)] bg-white/50">
              <Search size={16} className="text-[var(--mute)]" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a skill, course or mentor" className="w-full bg-transparent outline-none text-sm" aria-label="Search courses" />
            </form>
            {[['Explore','/explore'],['Teach on HERCLASS','/teach'],...(user ? [['Dashboard','/dashboard'],['My Learning','/my-learning']] : [['Sign in','/login']])].map(([label, to], i) => (
              <motion.div key={to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 + i * 0.04, duration: 0.25 }}>
                <Link to={to} onClick={() => setOpen(false)} className={link}>{label}</Link>
              </motion.div>
            ))}
            {user ? (
              <motion.button initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.25 }} onClick={() => { signOut(); setOpen(false) }} className="text-left text-sm text-[var(--mute)]">Sign out</motion.button>
            ) : (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.16, duration: 0.25 }}>
                <Link to="/signup" onClick={() => setOpen(false)} className="pill pill-primary text-sm w-fit">Join HERCLASS</Link>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
