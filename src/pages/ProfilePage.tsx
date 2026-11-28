import { useParams } from 'react-router-dom'
import { getCourses } from '../lib/data'
import { CourseCard } from '../components/ui/CourseCard'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function ProfilePage() {
  const { id } = useParams()
  const course = getCourses().find((c) => c.instructorId === id) || getCourses()[0]
  const instructorCourses = getCourses().filter((c) => c.instructorId === course.instructorId)
  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <div className="grid lg:grid-cols-[280px_1fr] gap-10 items-start border-b border-[var(--line)] pb-12">
        <img src={course.instructorAvatar} alt="" className="w-40 h-40 rounded-full object-cover border border-[var(--line)]" />
        <div>
          <p className="eyebrow mb-4">Instructor profile</p>
          <h1 className="font-display text-[clamp(2.8rem,6vw,5rem)] font-bold tracking-[-0.05em] leading-[0.9]">{course.instructor}</h1>
          <p className="text-[var(--mute)] mt-6 max-w-[52ch] leading-relaxed">{course.instructorBio}</p>
          <div className="mt-6 flex gap-6 text-sm text-[var(--mute)]"><span>{instructorCourses.length} courses</span><span>{instructorCourses.reduce((a, c) => a + c.students, 0).toLocaleString()} learners</span></div>
        </div>
      </div>
      <div className="mt-14"><p className="eyebrow mb-3">Courses</p><h2 className="font-display text-3xl font-bold mb-8">Teaching on HERCLASS</h2><div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">{instructorCourses.map((c) => <CourseCard key={c.id} course={c} />)}</div></div>
    </AnimatedContent></main>
  )
}
