import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import AnimatedContent from '../components/ui/AnimatedContent'

const steps = ['Profile', 'Expertise', 'Verify', 'Submit']

export default function InstructorOnboardingPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: '', bio: '', expertise: '', experience: '', email: '' })
  const nav = useNavigate()
  const { toast, user } = useStore()
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))
  const submit = () => { toast('Instructor profile submitted for review (demo).'); nav('/instructor/dashboard') }

  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <div className="max-w-3xl mx-auto">
        <p className="eyebrow mb-4">Instructor onboarding</p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold tracking-[-0.05em] leading-[0.9]">Teach on HERCLASS.</h1>
        <div className="mt-8 flex gap-2 flex-wrap">{steps.map((s, i) => <div key={s} className={`px-4 py-2 rounded-full text-sm border ${i === step ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]' : 'border-[var(--line)] text-[var(--mute)]'}`}>{i + 1}. {s}</div>)}</div>
        <div className="mt-8 rounded-[32px] border border-[var(--line)] bg-white/40 p-7 md:p-9">
          {step === 0 && <div className="flex flex-col gap-5"><label className="text-sm flex flex-col gap-2"><span className="eyebrow">Full name</span><input value={form.name || user?.name || ''} onChange={(e) => set('name', e.target.value)} className="px-4 py-3.5 rounded-xl border border-[var(--line)] bg-white/80 outline-none" /></label><label className="text-sm flex flex-col gap-2"><span className="eyebrow">Bio</span><textarea value={form.bio} onChange={(e) => set('bio', e.target.value)} className="px-4 py-3.5 rounded-xl border border-[var(--line)] bg-white/80 outline-none min-h-[120px]" /></label><label className="text-sm flex flex-col gap-2"><span className="eyebrow">Profile photo</span><input type="file" className="text-sm" /></label></div>}
          {step === 1 && <div className="flex flex-col gap-5"><label className="text-sm flex flex-col gap-2"><span className="eyebrow">Expertise</span><input value={form.expertise} onChange={(e) => set('expertise', e.target.value)} placeholder="e.g. UI design, Python, finance" className="px-4 py-3.5 rounded-xl border border-[var(--line)] bg-white/80 outline-none" /></label><label className="text-sm flex flex-col gap-2"><span className="eyebrow">Teaching experience</span><textarea value={form.experience} onChange={(e) => set('experience', e.target.value)} className="px-4 py-3.5 rounded-xl border border-[var(--line)] bg-white/80 outline-none min-h-[120px]" /></label></div>}
          {step === 2 && <div className="flex flex-col gap-5"><label className="text-sm flex flex-col gap-2"><span className="eyebrow">Verification email</span><input value={form.email || user?.email || ''} onChange={(e) => set('email', e.target.value)} className="px-4 py-3.5 rounded-xl border border-[var(--line)] bg-white/80 outline-none" /></label><div className="text-sm text-[var(--mute)] rounded-2xl bg-[var(--accent)]/25 p-4">Demo: email verification simulated. In production, Supabase Auth handles verification.</div></div>}
          {step === 3 && <div className="text-sm text-[var(--mute)] space-y-3"><p><span className="text-[var(--ink)] font-medium">Name:</span> {form.name || user?.name || '—'}</p><p><span className="text-[var(--ink)] font-medium">Expertise:</span> {form.expertise || '—'}</p><p><span className="text-[var(--ink)] font-medium">Experience:</span> {form.experience || '—'}</p><p>Submit for admin review. Demo allows immediate dashboard access.</p></div>}
          <div className="mt-8 flex justify-between gap-3"><button onClick={() => setStep((s) => Math.max(0, s - 1))} className="pill text-sm" disabled={step === 0}>Back</button>{step < steps.length - 1 ? <button onClick={() => setStep((s) => s + 1)} className="pill pill-primary text-sm">Continue</button> : <button onClick={submit} className="pill pill-primary text-sm">Submit profile</button>}</div>
        </div>
      </div>
    </AnimatedContent></main>
  )
}
