import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Award, Clock, Flame } from 'lucide-react'
import { useStore } from '../lib/store'
import { getCourseById, getCourses } from '../lib/data'
import { CourseCard } from '../components/ui/CourseCard'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function StudentDashboardPage() {
  const { user, enrollments } = useStore()
  const enrolledCourses = enrollments.map((e) => ({ e, c: getCourseById(e.courseId) })).filter((x) => x.c)
  const completed = enrollments.filter((e) => e.progress >= 100).length
  const active = enrollments.filter((e) => e.progress < 100).length
  const recs = getCourses().filter((c) => !enrollments.some((e) => e.courseId === c.id)).slice(0, 3)

  return (
    <main className="container py-12 md:py-16">
      <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end border-b border-[var(--line)] pb-10">
        <div>
          <p className="eyebrow mb-4">Student dashboard</p>
          <h1 className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.05em]">Welcome{user ? `, ${user.name.split(' ')[0]}` : ''}.</h1>
        </div>
        <div className="flex gap-3"><Link to="/my-learning" className="pill text-sm">My learning</Link><Link to="/my-shelf" className="pill text-sm">My shelf</Link></div>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[{ icon: <BookOpen size={18} />, label: 'Active courses', value: active }, { icon: <Award size={18} />, label: 'Completed', value: completed }, { icon: <Clock size={18} />, label: 'Enrolled', value: enrollments.length }, { icon: <Flame size={18} />, label: 'Learning streak', value: '3 days' }].map((s) => (
          <div key={s.label} className="rounded-[24px] border border-[var(--line)] bg-white/35 p-6">
            <div className="w-10 h-10 rounded-full bg-[var(--accent)]/55 flex items-center justify-center mb-5">{s.icon}</div>
            <div className="font-display text-3xl font-bold">{s.value}</div>
            <div className="text-sm text-[var(--mute)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <section data-reveal className="mt-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="flex items-end justify-between gap-4 mb-8"><div><p className="eyebrow mb-3">Continue</p><h2 className="font-display text-3xl font-bold">Pick up where you left off</h2></div><Link to="/my-learning" className="editorial-link">All courses <ArrowRight size={15} /></Link></div>
        <div className="grid lg:grid-cols-3 gap-5">
          {enrolledCourses.slice(0, 3).map(({ e, c }) => c && (
            <Link key={c.id} to={`/learn/${c.id}`} className="group rounded-[28px] border border-[var(--line)] bg-white/35 p-5 hover:bg-white/55 transition-colors">
              <img src={c.thumbnail} alt="" className="w-full h-48 object-cover rounded-[20px]" />
              <div className="pt-5">
                <p className="eyebrow mb-2">{c.category}</p>
                <h3 className="font-display text-2xl font-semibold leading-[1.05]">{c.title}</h3>
                <p className="text-sm text-[var(--mute)] mt-2">{c.instructor}</p>
                <div className="mt-5 h-1.5 bg-[var(--line)] rounded-full overflow-hidden"><div className="h-full bg-[var(--ink)]" style={{ width: `${e.progress}%` }} /></div>
                <div className="mt-2 text-xs text-[var(--mute)]">{e.progress}% complete</div>
              </div>
            </Link>
          ))}
          {enrolledCourses.length === 0 && <div className="text-[var(--mute)]">No enrollments yet. <Link to="/explore" className="underline">Explore courses</Link>.</div>}
        </div>
      </AnimatedContent></section>

      <section data-reveal className="mt-20"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="flex items-end justify-between gap-4 mb-8"><div><p className="eyebrow mb-3">Recommended</p><h2 className="font-display text-3xl font-bold">Courses for you</h2></div><Link to="/explore" className="editorial-link">Explore <ArrowRight size={15} /></Link></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">{recs.map((c) => <CourseCard key={c.id} course={c} />)}</div>
      </AnimatedContent></section>
    </main>
  )
}
