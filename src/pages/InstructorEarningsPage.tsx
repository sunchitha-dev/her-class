import AnimatedContent from '../components/ui/AnimatedContent'

export default function InstructorEarningsPage() {
  const rows = [
    { course: 'UI/UX Design', students: 1840, gross: '₹45,98,160', net: '₹36,78,528' },
    { course: 'Digital Illustration', students: 1260, gross: '₹25,18,740', net: '₹20,14,992' },
    { course: 'Web Development', students: 2890, gross: '₹77,98,010', net: '₹62,38,408' },
  ]
  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <p className="eyebrow mb-4">Instructor</p>
      <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-bold tracking-[-0.05em] leading-[0.9]">Earnings.</h1>
      <p className="text-[var(--mute)] mt-4 max-w-[40ch]">Demo figures. Real payouts require Razorpay and server-side verification.</p>
      <div className="mt-10 rounded-[28px] border border-[var(--line)] bg-white/35 overflow-x-auto">
        <table className="w-full text-sm"><thead><tr className="text-left text-[var(--mute)] border-b border-[var(--line)]"><th className="p-5 font-medium">Course</th><th className="p-5 font-medium">Learners</th><th className="p-5 font-medium">Gross</th><th className="p-5 font-medium">Net (demo)</th></tr></thead><tbody>{rows.map((r) => <tr key={r.course} className="border-b last:border-b-0 border-[var(--line)]"><td className="p-5 font-medium">{r.course}</td><td className="p-5">{r.students.toLocaleString()}</td><td className="p-5">{r.gross}</td><td className="p-5">{r.net}</td></tr>)}</tbody></table>
      </div>
    </AnimatedContent></main>
  )
}
