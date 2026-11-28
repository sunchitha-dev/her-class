import { ArrowRight, BookOpen, Users, Wallet, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function TeachPage() {
  return (
    <main>
      <section data-reveal className="container py-16 md:py-24"><AnimatedContent distance={60} duration={0.8} ease="power3.out" className="grid lg:grid-cols-[1fr_.9fr] gap-12 items-end">
        <div>
          <p className="eyebrow mb-4">Teach on HERCLASS</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-bold tracking-[-0.055em] leading-[0.88] max-w-[9ch]">Teach what you know.</h1>
          <p className="mt-7 text-lg text-[var(--mute)] max-w-[38ch] leading-relaxed">Turn your expertise into a premium course, build a community, and earn by helping other women grow.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link to="/onboarding/instructor" className="pill pill-primary !px-7 !py-3.5">Become an instructor <ArrowRight size={16} /></Link><Link to="/instructor/dashboard" className="pill !px-7 !py-3.5">Instructor dashboard</Link></div>
        </div>
        <div className="rounded-[32px] overflow-hidden border border-[var(--line)]"><img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=1400&fit=crop" alt="Women collaborating" className="w-full h-[460px] md:h-[560px] object-cover" /></div>
      </AnimatedContent></section>

      <section data-reveal className="container py-10 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
        <div className="grid md:grid-cols-4 gap-4">
          {[{ icon: <BookOpen size={20} />, t: 'Create courses', d: 'Structure lessons, resources, and curriculum with clarity.' }, { icon: <Users size={20} />, t: 'Build community', d: 'Teach women who are ready to learn from you.' }, { icon: <Wallet size={20} />, t: 'Earn money', d: 'Price your course and track earnings transparently.' }, { icon: <Sparkles size={20} />, t: 'Share your craft', d: 'Turn experience into lasting impact.' }].map((x) => (
            <div key={x.t} className="rounded-[24px] border border-[var(--line)] bg-white/35 p-6"><div className="w-10 h-10 rounded-full bg-[var(--accent)]/55 flex items-center justify-center mb-5">{x.icon}</div><div className="font-display text-2xl font-semibold leading-[1.05]">{x.t}</div><p className="text-sm text-[var(--mute)] mt-3 leading-relaxed">{x.d}</p></div>
          ))}
        </div>
      </AnimatedContent></section>
    </main>
  )
}
