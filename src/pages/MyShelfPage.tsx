import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { getCourseById } from '../lib/data'
import { CourseCard } from '../components/ui/CourseCard'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function MyShelfPage() {
  const { shelf, wishlist } = useStore()
  const shelfCourses = shelf.map(getCourseById).filter(Boolean)
  const wishCourses = wishlist.map(getCourseById).filter(Boolean)
  return (
    <main className="container py-12 md:py-16">
      <p className="eyebrow mb-4">My shelf</p>
      <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.9] tracking-[-0.05em]">Saved for later.</h1>
      <p className="text-[var(--mute)] mt-5 max-w-[40ch] leading-relaxed">A personal collection of courses you want close by.</p>

      <section data-reveal className="mt-14"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="flex items-end justify-between mb-6"><h2 className="font-display text-3xl font-bold">Shelf</h2></div>
        <div className="flex flex-wrap gap-5">
          {shelfCourses.map((c) => c && (
            <Link key={c.id} to={`/course/${c.id}`} className="w-32 md:w-40 group">
              <img src={c.thumbnail} alt={c.title} className="w-full aspect-[3/4] object-cover rounded-[20px] border border-[var(--line)] group-hover:-translate-y-1 transition-transform duration-300" />
              <div className="text-sm mt-3 font-medium leading-snug">{c.title}</div>
              <div className="text-xs text-[var(--mute)] mt-1">{c.instructor}</div>
            </Link>
          ))}
          {shelfCourses.length === 0 && <div className="text-sm text-[var(--mute)]">Shelf empty. Save courses from course pages.</div>}
        </div>
      </AnimatedContent></section>

      <section data-reveal className="mt-20"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <h2 className="font-display text-3xl font-bold mb-8">Wishlist</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">{wishCourses.map((c) => c && <CourseCard key={c.id} course={c} />)}</div>
        {wishCourses.length === 0 && <div className="text-sm text-[var(--mute)]">No wishlist courses yet. <Link to="/explore" className="underline">Explore courses</Link>.</div>}
      </AnimatedContent></section>
    </main>
  )
}
