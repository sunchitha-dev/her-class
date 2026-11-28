import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.55, delay, ease: 'easeOut' as const },
})

export function Footer() {
  return (
    <footer className="mt-28 border-t border-[var(--line)]">
      <div className="container py-16 md:py-20 grid gap-12 lg:grid-cols-[1.2fr_.7fr_.7fr_.9fr]">
        <motion.div {...reveal(0)}>
          <div className="font-display font-extrabold text-[2.5rem] leading-[0.88] tracking-[-0.05em]">HER<br/>CLASS</div>
          <p className="text-sm text-[var(--mute)] mt-5 max-w-[28ch] leading-relaxed">Women teach here. Women learn here. Skills move from one person to another.</p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Link to="/explore" className="pill text-sm">Explore courses</Link>
            <Link to="/teach" className="pill text-sm">Teach</Link>
          </div>
        </motion.div>
        <motion.div {...reveal(0.08)} className="text-sm flex flex-col gap-3">
          <div className="eyebrow mb-2">Discover</div>
          <Link to="/explore" className="text-[var(--mute)] hover:text-[var(--ink)]">Courses</Link>
          <Link to="/community" className="text-[var(--mute)] hover:text-[var(--ink)]">Community</Link>
          <Link to="/teach" className="text-[var(--mute)] hover:text-[var(--ink)]">Teach on HERCLASS</Link>
        </motion.div>
        <motion.div {...reveal(0.16)} className="text-sm flex flex-col gap-3">
          <div className="eyebrow mb-2">Your space</div>
          <Link to="/dashboard" className="text-[var(--mute)] hover:text-[var(--ink)]">Dashboard</Link>
          <Link to="/my-learning" className="text-[var(--mute)] hover:text-[var(--ink)]">My Learning</Link>
          <Link to="/my-shelf" className="text-[var(--mute)] hover:text-[var(--ink)]">My Shelf</Link>
        </motion.div>
        <motion.div {...reveal(0.24)} className="text-sm flex flex-col gap-3">
          <div className="eyebrow mb-2">Platform note</div>
          <p className="text-[var(--mute)] leading-relaxed">Frontend demo with mock data adapter. Supabase, Razorpay, and secure video are architecture targets, not fake-connected features.</p>
          <Link to="/admin" className="text-[var(--mute)] hover:text-[var(--ink)]">Admin</Link>
        </motion.div>
      </div>
      <motion.div {...reveal(0.1)} className="container py-6 border-t border-[var(--line)] text-xs tracking-[0.04em] text-[var(--mute)] flex flex-wrap justify-between gap-3">
        <span>© 2026 HERCLASS</span>
        <span>Learn from her. Grow with her.</span>
      </motion.div>
    </footer>
  )
}
