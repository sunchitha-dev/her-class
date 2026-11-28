import { Link } from 'react-router-dom'
import { Users, BookOpen, IndianRupee, Star, ArrowRight } from 'lucide-react'
import AnimatedContent from '../components/ui/AnimatedContent'

const stats = [
  { icon: <Users size={18} />, label: 'Total learners', value: '1,284' },
  { icon: <BookOpen size={18} />, label: 'Published courses', value: '3' },
  { icon: <IndianRupee size={18} />, label: 'Revenue (demo)', value: '₹84,200' },
  { icon: <Star size={18} />, label: 'Avg rating', value: '4.8' },
]

export default function InstructorDashboardPage() {
  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--line)] pb-10">
        <div><p className="eyebrow mb-4">Instructor dashboard</p><h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold tracking-[-0.05em] leading-[0.9]">Your teaching studio.</h1></div>
        <div className="flex flex-wrap gap-3"><Link to="/instructor/create-course" className="pill pill-primary text-sm">Create course</Link><Link to="/instructor/courses" className="pill text-sm">My courses</Link><Link to="/instructor/earnings" className="pill text-sm">Earnings</Link></div>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => <div key={s.label} className="rounded-[24px] border border-[var(--line)] bg-white/35 p-6"><div className="w-10 h-10 rounded-full bg-[var(--accent)]/55 flex items-center justify-center mb-5">{s.icon}</div><div className="font-display text-3xl font-bold">{s.value}</div><div className="text-sm text-[var(--mute)] mt-1">{s.label}</div></div>)}
      </div>
      <div className="mt-12 rounded-[28px] border border-[var(--line)] bg-white/35 p-7">
        <div className="flex items-center justify-between gap-4 mb-5"><h2 className="font-display text-2xl font-semibold">Recent activity</h2><Link to="/instructor/courses" className="editorial-link">Manage <ArrowRight size={14} /></Link></div>
        <div className="text-sm">{[['New review on UI/UX Design', '2h ago'], ['12 new enrollments this week', 'This week'], ['Payout scheduled (demo)', 'Nov 30']].map(([a, t]) => <div key={a} className="flex justify-between py-4 border-b last:border-b-0 border-[var(--line)]"><span>{a}</span><span className="text-[var(--mute)]">{t}</span></div>)}</div>
      </div>
    </AnimatedContent></main>
  )
}
