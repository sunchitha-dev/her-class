import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OrbitHero } from '../components/hero/OrbitHero'
import { CourseCard } from '../components/ui/CourseCard'
import AnimatedContent from '../components/ui/AnimatedContent'
import { categories, getCourses } from '../lib/data'

export default function LandingPage() {
  const courses = getCourses()
  const featured = courses.slice(0, 4)
  const editorial = courses.slice(4, 7)
  const instructors = Array.from(new Map(courses.map((c) => [c.instructorId, c])).values()).slice(0, 4)

  return (
    <main>
      <OrbitHero />

      <section data-reveal id="explore-strip" className="container py-24 md:py-32 grid lg:grid-cols-[.9fr_1.1fr] gap-12 lg:gap-20 items-end">
        <AnimatedContent distance={60} duration={0.8} ease="power3.out">
          <p className="eyebrow mb-5">The HERCLASS idea</p>
          <h2 className="font-display text-[clamp(2.6rem,6vw,5.8rem)] font-bold leading-[0.92] tracking-[-0.05em] max-w-[10ch]">Knowledge looks better shared.</h2>
        </AnimatedContent>
        <AnimatedContent distance={50} delay={0.1} duration={0.8} ease="power3.out">
          <p className="text-[clamp(1.05rem,1.8vw,1.45rem)] leading-[1.6] text-[var(--mute)] max-w-[34ch]">Women teach what they know here. Other women pick it up, ask questions, and put it to work.</p>
          <div className="mt-8 flex gap-4 items-center">
            <Link to="/explore" className="editorial-link">Browse the catalogue <ArrowRight size={16} /></Link>
            <span className="text-sm text-[var(--mute)]">186 instructors / 2,400+ learners</span>
          </div>
        </AnimatedContent>
      </section>

      <section data-reveal className="container pb-20 md:pb-28"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="flex items-end justify-between gap-6 mb-10 border-b border-[var(--line)] pb-6">
          <div>
            <p className="eyebrow mb-3">Featured courses</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[0.95]">Courses worth your time.</h2>
          </div>
          <Link to="/explore" className="pill text-sm">All courses <ArrowUpRight size={15} /></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-7 gap-y-12">
          {featured.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </AnimatedContent></section>

      <section data-reveal className="container py-8 md:py-14"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-6">
          <Link to={`/course/${editorial[0].id}`} className="group relative min-h-[520px] rounded-[32px] overflow-hidden border border-[var(--line)]">
            <img src={editorial[0].thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[var(--out)] group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between text-[var(--paper)]">
              <p className="eyebrow !text-[rgba(244,241,234,.72)]">Editor’s pick</p>
              <div>
                <p className="text-sm text-[rgba(244,241,234,.75)] mb-3">{editorial[0].category}</p>
                <h3 className="font-display text-[clamp(2rem,4vw,4rem)] font-bold leading-[0.95] max-w-[9ch]">{editorial[0].title}</h3>
                <p className="mt-4 text-[rgba(244,241,234,.8)] max-w-[36ch]">{editorial[0].shortDescription}</p>
              </div>
            </div>
          </Link>
          <div className="grid gap-6">
            {editorial.slice(1).map((c) => (
              <Link key={c.id} to={`/course/${c.id}`} className="group rounded-[28px] border border-[var(--line)] bg-white/35 p-5 flex gap-5 items-center hover:bg-white/55 transition-colors">
                <img src={c.thumbnail} alt="" className="w-28 md:w-36 aspect-[4/5] object-cover rounded-[20px] shrink-0" />
                <div>
                  <p className="eyebrow mb-2">{c.category}</p>
                  <h3 className="font-display text-2xl font-semibold leading-[1.05]">{c.title}</h3>
                  <p className="text-sm text-[var(--mute)] mt-2">by {c.instructor}</p>
                  <span className="inline-flex items-center gap-2 text-sm mt-4">View course <ArrowRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedContent></section>

      <section data-reveal className="container py-20 md:py-28"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="grid lg:grid-cols-[.35fr_.65fr] gap-10 lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Instructors</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[0.95]">Women who make, teach.</h2>
            <p className="text-[var(--mute)] mt-5 max-w-[30ch] leading-relaxed">Practitioners with craft, credibility, and a reason to teach.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {instructors.map((c) => (
              <Link key={c.instructorId} to={`/profile/${c.instructorId}`} className="group border-t border-[var(--line)] pt-5">
                <div className="flex items-center gap-4">
                  <img src={c.instructorAvatar} alt="" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <div className="font-display text-xl font-semibold">{c.instructor}</div>
                    <div className="text-sm text-[var(--mute)]">{c.category}</div>
                  </div>
                  <ArrowUpRight size={16} className="ml-auto text-[var(--mute)] group-hover:text-[var(--ink)] transition-colors" />
                </div>
                <p className="text-sm text-[var(--mute)] mt-4 leading-relaxed">{c.instructorBio}</p>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedContent></section>

      <section data-reveal className="bg-[var(--ink)] text-[var(--paper)] py-20 md:py-28"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="container grid lg:grid-cols-[.8fr_1.2fr] gap-12">
          <div>
            <p className="eyebrow !text-[rgba(244,241,234,.55)] mb-4">Categories</p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.6rem)] font-bold leading-[0.92]">Every curiosity gets a room.</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-0">
            {categories.map((cat, i) => (
              <Link key={cat} to={`/explore?category=${encodeURIComponent(cat)}`} className="group flex items-baseline justify-between gap-4 py-5 border-b border-white/12 hover:border-white/30 transition-colors">
                <span className="flex items-baseline gap-4"><span className="text-xs text-[rgba(244,241,234,.45)] w-5">{String(i + 1).padStart(2, '0')}</span><span className="font-display text-[1.35rem] md:text-[1.7rem] tracking-[-0.03em]">{cat}</span></span>
                <ArrowRight size={16} className="text-[rgba(244,241,234,.45)] group-hover:text-[var(--paper)] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </AnimatedContent></section>

      <section data-reveal className="container py-20 md:py-28"><AnimatedContent distance={60} duration={0.8} ease="power3.out" className="grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        <div className="rounded-[32px] overflow-hidden border border-[var(--line)] bg-white/30">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&h=1000&fit=crop" alt="Women learning together" className="w-full h-[420px] md:h-[560px] object-cover" />
        </div>
        <div className="lg:pl-8">
          <p className="eyebrow mb-4">Teach on HERCLASS</p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.8rem)] font-bold leading-[0.92]">Your skill deserves a classroom.</h2>
          <p className="mt-6 text-[var(--mute)] leading-relaxed max-w-[40ch]">Build a course, publish it, and earn from what you already know. HERCLASS gives women a clear place to teach.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/teach" className="pill pill-primary !px-6 !py-3.5">Start teaching <ArrowRight size={15} /></Link>
            <Link to="/onboarding/instructor" className="pill !px-6 !py-3.5">Become an instructor</Link>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--line)] pt-8">
            {[['₹12L+', 'Creator earnings'], ['4.8★', 'Average rating'], ['92%', 'Recommend']].map(([v, l]) => (
              <div key={l}><div className="font-display text-2xl font-bold">{v}</div><div className="text-sm text-[var(--mute)] mt-1">{l}</div></div>
            ))}
          </div>
        </div>
      </AnimatedContent></section>

      <section data-reveal className="container pb-24 md:pb-32"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="border-t border-[var(--line)] pt-16 md:pt-20 grid lg:grid-cols-[.45fr_.55fr] gap-10">
          <div>
            <p className="eyebrow mb-4">Community voices</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[0.95]">Learning feels different together.</h2>
          </div>
          <div className="grid gap-0">
            {[
              { q: 'I finished my first UX case study and got feedback from women who actually understood where I was starting from.', name: 'Aarohi Patel', role: 'Design student' },
              { q: 'The Python course felt friendly, not intimidating. I wrote my first script the same day.', name: 'Maya Singh', role: 'New coder' },
              { q: 'Found a study buddy for web dev. We keep each other accountable every week.', name: 'Rhea Kapoor', role: 'Community member' },
            ].map((t) => (
              <blockquote key={t.name} className="py-7 border-b border-[var(--line)] grid md:grid-cols-[1fr_180px] gap-4">
                <p className="text-[1.05rem] leading-relaxed">“{t.q}”</p>
                <footer className="text-sm md:text-right"><div className="font-medium">{t.name}</div><div className="text-[var(--mute)]">{t.role}</div></footer>
              </blockquote>
            ))}
          </div>
        </div>
        <div className="mt-16 rounded-[32px] bg-[var(--accent)]/35 border border-[var(--line)] p-8 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">Start now</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.8rem)] font-bold leading-[0.94]">One space for every curious woman.</h2>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link to="/explore" className="pill pill-primary !px-6 !py-3.5">Explore courses</Link>
            <Link to="/signup" className="pill !bg-white/60 !px-6 !py-3.5">Join HERCLASS</Link>
          </div>
        </div>
      </AnimatedContent></section>
    </main>
  )
}
