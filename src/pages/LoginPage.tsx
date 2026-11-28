import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const { signIn } = useStore()
  const nav = useNavigate()
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) { setErr('Email and password required.'); return }
    signIn(email)
    nav('/dashboard')
  }
  return (
    <main data-reveal className="container py-16 md:py-24 grid lg:grid-cols-[1fr_480px] gap-12 items-start"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <div className="pt-6">
        <p className="eyebrow mb-4">Welcome back</p>
        <h1 className="font-display text-[clamp(2.8rem,6vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.05em] max-w-[8ch]">Continue learning.</h1>
        <p className="text-[var(--mute)] mt-6 max-w-[34ch] leading-relaxed">Sign in to your courses, progress, and community.</p>
      </div>
      <div className="rounded-[32px] border border-[var(--line)] bg-white/45 p-8 md:p-10">
        <form onSubmit={submit} className="flex flex-col gap-5">
          <label className="text-sm flex flex-col gap-2"><span className="eyebrow">Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="px-4 py-3.5 rounded-xl border border-[var(--line)] bg-white/80 outline-none" /></label>
          <label className="text-sm flex flex-col gap-2"><span className="eyebrow">Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="px-4 py-3.5 rounded-xl border border-[var(--line)] bg-white/80 outline-none" /></label>
          {err && <div className="text-sm text-red-700">{err}</div>}
          <button type="submit" className="pill pill-primary !py-3.5 mt-2">Sign in</button>
        </form>
        <div className="mt-8 pt-6 border-t border-[var(--line)] text-sm text-[var(--mute)] space-y-2">
          <div><Link to="/signup" className="hover:text-[var(--ink)]">No account? Join HERCLASS</Link></div>
          <div>Demo: any email/password signs in with mock data.</div>
        </div>
      </div>
    </AnimatedContent></main>
  )
}
