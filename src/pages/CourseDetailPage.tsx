import { useParams, useNavigate } from 'react-router-dom'
import { Star, Clock, Users, BarChart3, Globe, CheckCircle2, PlayCircle, Bookmark, Award, ArrowRight } from 'lucide-react'
import { getCourseById, getCourses, formatPrice } from '../lib/data'
import { useStore } from '../lib/store'
import { CourseCard } from '../components/ui/CourseCard'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function CourseDetailPage() {
  const { id } = useParams()
  const course = getCourseById(id || '')
  const nav = useNavigate()
  const { enroll, isEnrolled, toggleWishlist, isWishlisted, user } = useStore()
  if (!course) return <main className="container py-24"><h1 className="font-display text-4xl font-bold">Course not found</h1></main>
  const enrolled = isEnrolled(course.id)
  const saved = isWishlisted(course.id)
  const related = getCourses().filter((c) => c.category === course.category && c.id !== course.id).slice(0, 3)

  const handleEnroll = () => {
    if (!user) { nav('/login'); return }
    if (enrolled) { nav(`/learn/${course.id}`); return }
    enroll(course.id)
  }

  return (
    <main>
      <section data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out" className="grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-end">
        <div>
          <p className="eyebrow mb-4">{course.category}</p>
          <h1 className="font-display text-[clamp(2.8rem,6.5vw,6rem)] font-bold leading-[0.9] tracking-[-0.05em] max-w-[11ch]">{course.title}</h1>
          <p className="mt-6 text-lg text-[var(--mute)] leading-relaxed max-w-[42ch]">{course.description}</p>
          <div className="mt-8 flex items-center gap-4">
            <img src={course.instructorAvatar} alt="" className="w-12 h-12 rounded-full object-cover" />
            <div><div className="font-medium">{course.instructor}</div><div className="text-sm text-[var(--mute)]">{course.instructorBio}</div></div>
          </div>
        </div>
        <div className="rounded-[32px] overflow-hidden border border-[var(--line)] bg-[#ddd8cf]">
          <img src={course.thumbnail} alt={course.title} className="w-full h-[420px] md:h-[560px] object-cover" />
        </div>
      </AnimatedContent></section>

      <section data-reveal className="container pb-20 md:pb-28"><AnimatedContent distance={60} duration={0.8} ease="power3.out" className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">
        <div>
          <div className="grid sm:grid-cols-4 gap-4 py-6 border-y border-[var(--line)] text-sm">
            <div><div className="eyebrow mb-2">Rating</div><div className="flex items-center gap-1.5 font-medium"><Star size={14} className="text-[var(--accent-orange)]" fill="currentColor" /> {course.rating} <span className="text-[var(--mute)] font-normal">({course.ratingCount})</span></div></div>
            <div><div className="eyebrow mb-2">Learners</div><div className="font-medium flex items-center gap-1.5"><Users size={14} /> {course.students.toLocaleString()}</div></div>
            <div><div className="eyebrow mb-2">Duration</div><div className="font-medium flex items-center gap-1.5"><Clock size={14} /> {course.duration}</div></div>
            <div><div className="eyebrow mb-2">Level</div><div className="font-medium flex items-center gap-1.5"><BarChart3 size={14} /> {course.difficulty}</div></div>
          </div>

          <div className="mt-12 rounded-[28px] overflow-hidden border border-[var(--line)] bg-black aspect-video">
            <video src={course.sections[0]?.lessons[0]?.videoUrl} controls poster={course.thumbnail} className="w-full h-full object-cover" />
          </div>

          <div className="mt-14 grid md:grid-cols-[.35fr_.65fr] gap-8">
            <div><p className="eyebrow mb-3">Outcomes</p><h2 className="font-display text-3xl font-bold leading-[1]">What you'll learn</h2></div>
            <div className="grid sm:grid-cols-2 gap-4">
              {course.outcomes.map((o) => <div key={o} className="flex gap-3 text-sm leading-relaxed border-t border-[var(--line)] pt-4"><CheckCircle2 size={18} className="text-[var(--accent-blue)] shrink-0" /><span>{o}</span></div>)}
            </div>
          </div>

          <div className="mt-16">
            <div className="flex items-end justify-between gap-4 mb-6"><div><p className="eyebrow mb-3">Curriculum</p><h2 className="font-display text-3xl font-bold leading-[1]">Lesson by lesson</h2></div><span className="text-sm text-[var(--mute)]">{course.lessonsCount} lessons</span></div>
            <div className="space-y-3">
              {course.sections.map((s, si) => (
                <div key={s.id} className="rounded-[24px] border border-[var(--line)] bg-white/35 overflow-hidden">
                  <div className="px-6 py-4 flex justify-between gap-4 font-medium"><span>{si + 1}. {s.title}</span><span className="text-sm text-[var(--mute)]">{s.lessons.length} lessons</span></div>
                  <div className="border-t border-[var(--line)]">{s.lessons.map((l) => (
                    <div key={l.id} className="px-6 py-3.5 flex items-center justify-between gap-4 text-sm border-b last:border-b-0 border-[var(--line)]"><span className="flex items-center gap-2.5"><PlayCircle size={15} className="text-[var(--mute)]" /> {l.title}</span><span className="text-[var(--mute)]">{l.duration}</span></div>
                  ))}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div className="rounded-[24px] border border-[var(--line)] bg-white/35 p-6">
              <p className="eyebrow mb-3">Requirements</p>
              <ul className="space-y-3 text-sm text-[var(--mute)]">{course.requirements.map((r) => <li key={r} className="flex gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)] mt-2 shrink-0" />{r}</li>)}</ul>
            </div>
            <div className="rounded-[24px] border border-[var(--line)] bg-white/35 p-6">
              <p className="eyebrow mb-3">Details</p>
              <div className="space-y-3 text-sm"><div className="flex justify-between"><span className="text-[var(--mute)] flex items-center gap-2"><Globe size={14} /> Language</span><span>{course.language}</span></div><div className="flex justify-between"><span className="text-[var(--mute)] flex items-center gap-2"><Award size={14} /> Certificate</span><span>Included</span></div><div className="flex justify-between"><span className="text-[var(--mute)]">Access</span><span>Lifetime</span></div></div>
            </div>
          </div>

          <div className="mt-16">
            <p className="eyebrow mb-3">Reviews</p>
            <h2 className="font-display text-3xl font-bold leading-[1] mb-6">What learners say</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {course.reviews.map((r) => (
                <div key={r.id} className="rounded-[24px] border border-[var(--line)] bg-white/35 p-6">
                  <div className="flex items-center gap-3 mb-4"><img src={r.avatar} alt="" className="w-10 h-10 rounded-full object-cover" /><div><div className="font-medium text-sm">{r.user}</div><div className="text-xs text-[var(--mute)]">{r.date}</div></div><div className="ml-auto text-sm flex items-center gap-1"><Star size={13} fill="currentColor" className="text-[var(--accent-orange)]" /> {r.rating}</div></div>
                  <p className="text-sm text-[var(--mute)] leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 rounded-[28px] border border-[var(--line)] bg-[rgba(244,241,234,.92)] backdrop-blur-md p-6 shadow-[var(--shadow-soft)]">
          <p className="eyebrow mb-3">Enroll</p>
          <div className="font-display text-4xl font-bold tracking-[-0.04em]">{formatPrice(course.price)}</div>
          {course.originalPrice && <div className="text-sm text-[var(--mute)] line-through mt-1">₹{course.originalPrice}</div>}
          <button onClick={handleEnroll} className="pill pill-primary w-full !py-3.5 mt-6 font-medium">{enrolled ? 'Continue learning' : course.price === 0 ? 'Enroll for free' : 'Enroll now'}</button>
          <button onClick={() => toggleWishlist(course.id)} className="pill w-full !py-3 mt-2 text-sm"><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved to wishlist' : 'Add to wishlist'}</button>
          <div className="mt-6 pt-6 border-t border-[var(--line)] space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-[var(--mute)]">Duration</span><span>{course.duration}</span></div>
            <div className="flex justify-between"><span className="text-[var(--mute)]">Lessons</span><span>{course.lessonsCount}</span></div>
            <div className="flex justify-between"><span className="text-[var(--mute)]">Level</span><span>{course.difficulty}</span></div>
            <div className="flex justify-between"><span className="text-[var(--mute)]">Certificate</span><span>Yes</span></div>
          </div>
        </aside>
      </AnimatedContent></section>

      {related.length > 0 && (
        <section data-reveal className="container pb-24 md:pb-32"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
          <div className="flex items-end justify-between gap-4 mb-8 border-t border-[var(--line)] pt-14"><div><p className="eyebrow mb-3">Related</p><h2 className="font-display text-3xl font-bold">Keep exploring</h2></div><span className="text-sm text-[var(--mute)] flex items-center gap-1">More in {course.category.split(' ')[0]} <ArrowRight size={14} /></span></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">{related.map((c) => <CourseCard key={c.id} course={c} />)}</div>
        </AnimatedContent></section>
      )}
    </main>
  )
}
