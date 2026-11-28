import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, Circle, ChevronLeft, ChevronRight, FileDown, MessageSquare, StickyNote } from 'lucide-react'
import { getCourseById } from '../lib/data'
import { useStore } from '../lib/store'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function ClassroomPage() {
  const { courseId } = useParams()
  const course = getCourseById(courseId || '')
  const nav = useNavigate()
  const { user, isEnrolled, getEnrollment, completeLesson, setPlayback } = useStore()
  const [tab, setTab] = useState<'notes' | 'discussion'>('notes')
  const [note, setNote] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)

  const flat = useMemo(() => course?.sections.flatMap((s) => s.lessons.map((l) => ({ ...l, section: s.title }))) || [], [course])
  const enrollment = course ? getEnrollment(course.id) : undefined
  const [activeId, setActiveId] = useState(() => enrollment?.lastLessonId || '')
  const resolvedId = activeId || flat[0]?.id || ''

  useEffect(() => {
    if (!course) return
    if (!user) { nav('/login'); return }
    if (!isEnrolled(course.id)) { nav(`/course/${course.id}`); return }
  }, [course, user, isEnrolled, nav])

  const idx = flat.findIndex((l) => l.id === resolvedId)
  const lesson = flat[idx] || flat[0]
  const completed = enrollment?.completedLessons || []
  const progress = enrollment ? Math.round((completed.length / Math.max(flat.length, 1)) * 100) : 0
  const seekedRef = useRef('')

  useEffect(() => {
    const v = videoRef.current
    if (!v || !lesson || !enrollment) return
    if (seekedRef.current === lesson.id) return
    seekedRef.current = lesson.id
    const t = enrollment.playbackPositions[lesson.id] || 0
    if (t > 0) v.currentTime = t
  }, [lesson, enrollment])

  if (!course) return <main className="container py-24"><h1 className="font-display text-4xl font-bold">Course not found</h1></main>

  const onTime = () => {
    const v = videoRef.current
    if (v && course && lesson && Math.floor(v.currentTime) % 5 === 0) setPlayback(course.id, lesson.id, v.currentTime)
  }

  const markComplete = () => { if (course && lesson) completeLesson(course.id, lesson.id) }
  const go = (d: number) => { const n = flat[idx + d]; if (n) setActiveId(n.id) }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[var(--paper)]">
      <div className="grid xl:grid-cols-[320px_1fr_340px] min-h-[calc(100vh-72px)]">
        <aside className="border-r border-[var(--line)] bg-white/20 overflow-y-auto max-h-[calc(100vh-72px)]">
          <div className="p-6 border-b border-[var(--line)]">
            <Link to={`/course/${course.id}`} className="text-xs text-[var(--mute)] hover:text-[var(--ink)]">← Course overview</Link>
            <h1 className="font-display font-bold text-2xl tracking-[-0.03em] mt-3 leading-tight">{course.title}</h1>
            <div className="mt-4 text-xs text-[var(--mute)] tracking-[0.04em] uppercase">{progress}% complete · {completed.length}/{flat.length} lessons</div>
            <div className="mt-3 h-1.5 bg-[var(--line)] rounded-full overflow-hidden"><div className="h-full bg-[var(--ink)]" style={{ width: `${progress}%` }} /></div>
          </div>
          <div className="p-4">
            {course.sections.map((s) => (
              <div key={s.id} className="mb-5">
                <div className="px-2 py-2 eyebrow">{s.title}</div>
                {s.lessons.map((l) => {
                  const done = completed.includes(l.id)
                  const active = l.id === lesson?.id
                  return (
                    <button key={l.id} onClick={() => setActiveId(l.id)} className={`w-full text-left px-3 py-3 rounded-xl text-sm flex items-start gap-3 transition-colors ${active ? 'bg-[var(--accent)]/35' : 'hover:bg-white/50'}`}>
                      {done ? <CheckCircle2 size={16} className="text-[var(--accent-blue)] mt-0.5 shrink-0" /> : <Circle size={16} className="text-[var(--mute)] mt-0.5 shrink-0" />}
                      <span className="flex-1"><span className="block leading-snug">{l.title}</span><span className="text-xs text-[var(--mute)] mt-1 block">{l.duration}</span></span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </aside>

        <section data-reveal className="overflow-y-auto max-h-[calc(100vh-72px)]"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
          <div className="bg-black aspect-video">{lesson && <video ref={videoRef} key={lesson.id} src={lesson.videoUrl} controls onTimeUpdate={onTime} className="w-full h-full" />}</div>
          <div className="p-6 md:p-10 max-w-4xl">
            <p className="eyebrow mb-3">{lesson?.section}</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold tracking-[-0.04em] leading-[1]">{lesson?.title}</h2>
            <p className="text-[var(--mute)] mt-5 max-w-[62ch] leading-relaxed">{lesson?.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => go(-1)} disabled={idx <= 0} className="pill text-sm disabled:opacity-40"><ChevronLeft size={16} /> Previous</button>
              <button onClick={() => go(1)} disabled={idx >= flat.length - 1} className="pill text-sm disabled:opacity-40">Next <ChevronRight size={16} /></button>
              <button onClick={markComplete} className="pill pill-primary text-sm">{completed.includes(lesson?.id || '') ? 'Completed' : 'Mark complete'}</button>
            </div>
            {lesson?.resources?.length ? (
              <div className="mt-10 pt-8 border-t border-[var(--line)]">
                <p className="eyebrow mb-4">Resources</p>
                <div className="flex flex-wrap gap-2">{lesson.resources.map((r) => <a key={r.id} href={r.url} className="pill text-sm"><FileDown size={15} /> {r.title}</a>)}</div>
              </div>
            ) : null}
          </div>
        </AnimatedContent></section>

        <aside className="border-l border-[var(--line)] bg-white/20 overflow-y-auto max-h-[calc(100vh-72px)] hidden xl:block">
          <div className="flex border-b border-[var(--line)]">
            <button onClick={() => setTab('notes')} className={`flex-1 px-4 py-4 text-sm flex items-center justify-center gap-2 ${tab === 'notes' ? 'bg-white/45 font-medium' : 'text-[var(--mute)]'}`}><StickyNote size={15} /> Notes</button>
            <button onClick={() => setTab('discussion')} className={`flex-1 px-4 py-4 text-sm flex items-center justify-center gap-2 ${tab === 'discussion' ? 'bg-white/45 font-medium' : 'text-[var(--mute)]'}`}><MessageSquare size={15} /> Discussion</button>
          </div>
          <div className="p-5">
            {tab === 'notes' ? (
              <div><textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Write lesson notes..." className="w-full min-h-[260px] rounded-[20px] border border-[var(--line)] bg-white/70 p-4 text-sm outline-none resize-y" /><p className="text-xs text-[var(--mute)] mt-3">Notes are kept in this session (demo).</p></div>
            ) : (
              <div className="space-y-4 text-sm"><div className="rounded-[20px] bg-white/60 border border-[var(--line)] p-4"><div className="font-medium mb-1">Aarohi</div><div className="text-[var(--mute)] leading-relaxed">Loved the practical example in this lesson.</div></div><div className="rounded-[20px] bg-white/60 border border-[var(--line)] p-4"><div className="font-medium mb-1">Instructor</div><div className="text-[var(--mute)] leading-relaxed">Try applying this to your own project and share in community.</div></div><textarea placeholder="Add a question..." className="w-full min-h-[90px] rounded-[20px] border border-[var(--line)] bg-white/70 p-4 text-sm outline-none resize-y" /></div>
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}
