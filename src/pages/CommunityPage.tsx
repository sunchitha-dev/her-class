import { useState } from 'react'
import { Heart, MessageCircle, Bookmark, Send } from 'lucide-react'
import { communityPosts as seed } from '../data/mock'
import { useStore } from '../lib/store'
import AnimatedContent from '../components/ui/AnimatedContent'

export default function CommunityPage() {
  const { user, toast } = useStore()
  const [posts, setPosts] = useState(seed)
  const [draft, setDraft] = useState('')
  const post = () => {
    if (!draft.trim()) return
    setPosts((p) => [{ id: `p${Date.now()}`, authorId: user?.id || 'guest', author: user?.name || 'Guest', avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=face', role: 'Student', content: draft.trim(), createdAt: 'Just now', likes: 0, comments: 0, tag: 'Community' }, ...p])
    setDraft('')
    toast('Post shared.')
  }
  return (
    <main data-reveal className="container py-12 md:py-16"><AnimatedContent distance={60} duration={0.8} ease="power3.out">
      <div className="grid lg:grid-cols-[1fr_.7fr] gap-8 items-end border-b border-[var(--line)] pb-10">
        <div>
          <p className="eyebrow mb-4">Community</p>
          <h1 className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.05em]">Learn together.</h1>
        </div>
        <p className="text-[var(--mute)] leading-relaxed max-w-[34ch]">Questions, wins, study groups, and honest encouragement from women on the same path.</p>
      </div>

      <div className="mt-10 grid lg:grid-cols-[1fr_320px] gap-8 items-start">
        <div className="space-y-5">
          <div className="rounded-[28px] border border-[var(--line)] bg-white/40 p-6">
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Share a win, ask a question, or find a study buddy..." className="w-full min-h-[110px] bg-transparent outline-none resize-y text-[15px] leading-relaxed" />
            <div className="flex justify-between items-center pt-4 border-t border-[var(--line)] mt-4">
              <span className="text-xs text-[var(--mute)]">Be kind. Stay helpful.</span>
              <button onClick={post} className="pill pill-primary !py-2.5 !px-4 text-sm"><Send size={14} /> Post</button>
            </div>
          </div>

          {posts.map((p) => (
            <article key={p.id} className="rounded-[28px] border border-[var(--line)] bg-white/35 p-6">
              <div className="flex items-center gap-3">
                <img src={p.avatar} alt="" className="w-11 h-11 rounded-full object-cover" />
                <div><div className="font-medium text-sm">{p.author} <span className="text-[var(--mute)] font-normal">· {p.role}</span></div><div className="text-xs text-[var(--mute)] mt-0.5">{p.createdAt} · {p.tag}</div></div>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed">{p.content}</p>
              <div className="mt-5 flex gap-5 text-sm text-[var(--mute)]">
                <button onClick={() => { setPosts((ps) => ps.map((x) => x.id === p.id ? { ...x, likes: x.likes + 1 } : x)); toast('Liked.') }} className="flex items-center gap-1.5 hover:text-[var(--ink)]"><Heart size={15} /> {p.likes}</button>
                <span className="flex items-center gap-1.5"><MessageCircle size={15} /> {p.comments}</span>
                <button onClick={() => toast('Saved.')} className="flex items-center gap-1.5 hover:text-[var(--ink)]"><Bookmark size={15} /> Save</button>
              </div>
            </article>
          ))}
        </div>

        <aside className="rounded-[28px] border border-[var(--line)] bg-white/35 p-6 lg:sticky lg:top-24">
          <p className="eyebrow mb-4">Spaces</p>
          <div className="flex flex-col">
            {['Design & Creativity', 'Technology & Coding', 'Career & Freelancing', 'Study Groups', 'Wins & Launches'].map((t) => (
              <div key={t} className="py-3 border-b last:border-b-0 border-[var(--line)] text-sm text-[var(--mute)]">{t}</div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[var(--mute)] leading-relaxed">Community is for learning and mentorship. Report harmful content through admin moderation (demo).</p>
        </aside>
      </div>
    </AnimatedContent></main>
  )
}
