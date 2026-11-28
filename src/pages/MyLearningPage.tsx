import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { getCourseById } from '../lib/data'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function MyLearningPage() {
  const { enrollments } = useStore()
  const items = enrollments.map((e) => ({ e, c: getCourseById(e.courseId) })).filter((x) => x.c)
  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <p className="eyebrow mb-4">My learning</p>
      <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.9] tracking-[-0.05em] mb-10">Your courses.</h1>
      <div className="space-y-5">
        {items.map(({ e, c }) => c && (
          <div key={c.id} className="rounded-[28px] border border-[var(--line)] bg-white/35 p-5 md:p-6 grid md:grid-cols-[220px_1fr_auto] gap-6 items-center">
            <img src={c.thumbnail} alt="" className="w-full h-44 md:h-52 object-cover rounded-[20px]" />
            <div>
              <p className="eyebrow mb-2">{c.category}</p>
              <h2 className="font-display text-3xl font-semibold leading-[1.05]">{c.title}</h2>
              <p className="text-sm text-[var(--mute)] mt-2">{c.instructor}</p>
              <div className="mt-5 max-w-md h-1.5 bg-[var(--line)] rounded-full overflow-hidden"><div className="h-full bg-[var(--ink)]" style={{ width: `${e.progress}%` }} /></div>
              <div className="text-xs text-[var(--mute)] mt-2">{e.progress}% complete · {e.completedLessons.length} lessons done</div>
            </div>
            <Link to={`/learn/${c.id}`} className="pill pill-primary text-sm justify-self-start md:justify-self-end">Continue</Link>
          </div>
        ))}
        {items.length === 0 && <div className="text-[var(--mute)]">No courses yet. <Link to="/explore" className="underline">Find your first class</Link>.</div>}
      </div>
    </AnimatedContent></main>
  )
}
