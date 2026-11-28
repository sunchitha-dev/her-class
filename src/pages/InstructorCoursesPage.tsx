import { Link } from 'react-router-dom'
import { getCourses, formatPrice } from '../lib/data'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function InstructorCoursesPage() {
  const mine = getCourses().slice(0, 3)
  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-10"><div><p className="eyebrow mb-4">Instructor</p><h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold tracking-[-0.05em] leading-[0.9]">My courses.</h1></div><Link to="/instructor/create-course" className="pill pill-primary text-sm">Create course</Link></div>
      <div className="mt-10 space-y-4">
        {mine.map((c) => (
          <div key={c.id} className="rounded-[24px] border border-[var(--line)] bg-white/35 p-5 flex flex-col md:flex-row md:items-center gap-5">
            <img src={c.thumbnail} alt="" className="w-28 h-36 object-cover rounded-[18px] shrink-0" />
            <div className="flex-1"><div className="font-display text-2xl font-semibold">{c.title}</div><div className="text-sm text-[var(--mute)] mt-2">{c.status} · {c.students.toLocaleString()} learners · {formatPrice(c.price)}</div></div>
            <div className="flex gap-2"><Link to={`/course/${c.id}`} className="pill text-sm">View</Link><Link to="/instructor/create-course" className="pill text-sm">Edit</Link></div>
          </div>
        ))}
      </div>
    </AnimatedContent></main>
  )
}
