import { useState } from 'react'
import { useStore } from '../lib/store'
import AnimatedContent from '../components/ui/AnimatedContent'

const seedUsers = [
  { name: 'Sahana Iyer', role: 'Student', status: 'Active' },
  { name: 'Priya Sharma', role: 'Instructor', status: 'Verified' },
  { name: 'Ananya Rao', role: 'Instructor', status: 'Pending' },
]
const seedCourses = [
  { title: 'UI/UX Design', instructor: 'Priya Sharma', status: 'Published' },
  { title: 'New AI Course', instructor: 'Ananya Rao', status: 'Review' },
]

export default function AdminDashboardPage() {
  const { toast } = useStore()
  const [courses, setCourses] = useState(seedCourses)
  return (
    <main className="container py-12 md:py-16">
      <p className="eyebrow mb-4">Admin</p>
      <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold tracking-[-0.05em] leading-[0.9]">Platform control.</h1>
      <div className="mt-10 grid md:grid-cols-3 gap-4">
        {[['Users', '2,586'], ['Courses', '186'], ['Reports', '4 open']].map(([l, v]) => <div key={l} className="rounded-[24px] border border-[var(--line)] bg-white/35 p-6"><div className="eyebrow mb-2">{l}</div><div className="font-display text-3xl font-bold">{v}</div></div>)}
      </div>
      <section data-reveal className="mt-10 rounded-[28px] border border-[var(--line)] bg-white/35 p-7"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <p className="eyebrow mb-3">Moderation</p><h2 className="font-display text-2xl font-semibold mb-5">Course moderation</h2>
        <div className="space-y-3">{courses.map((c, i) => (
          <div key={c.title} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 border-b last:border-b-0 border-[var(--line)] text-sm">
            <div><div className="font-medium">{c.title}</div><div className="text-[var(--mute)] mt-1">{c.instructor} · {c.status}</div></div>
            <div className="flex gap-2"><button onClick={() => { setCourses((cs) => cs.map((x, j) => j === i ? { ...x, status: 'Published' } : x)); toast('Course approved (demo).') }} className="pill !py-2 !px-4 text-xs">Approve</button><button onClick={() => { setCourses((cs) => cs.map((x, j) => j === i ? { ...x, status: 'Rejected' } : x)); toast('Course rejected (demo).') }} className="pill !py-2 !px-4 text-xs">Reject</button></div>
          </div>
        ))}</div>
      </AnimatedContent></section>
      <section data-reveal className="mt-6 rounded-[28px] border border-[var(--line)] bg-white/35 p-7"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <p className="eyebrow mb-3">Users</p><h2 className="font-display text-2xl font-semibold mb-5">People</h2>
        <div className="space-y-3 text-sm">{seedUsers.map((u) => <div key={u.name} className="flex justify-between py-4 border-b last:border-b-0 border-[var(--line)]"><span>{u.name} <span className="text-[var(--mute)]">· {u.role}</span></span><span className="text-[var(--mute)]">{u.status}</span></div>)}</div>
      </AnimatedContent></section>
    </main>
  )
}
