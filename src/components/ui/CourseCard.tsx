import { ArrowUpRight, Bookmark, Clock, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Course } from '../../types'
import { formatPrice } from '../../lib/data'
import { useStore } from '../../lib/store'
import { cn } from '../../lib/utils'
import AnimatedContent from './AnimatedContent'

export function CourseCard({ course, compact = false }: { course: Course; compact?: boolean }) {
  const { toggleWishlist, isWishlisted } = useStore()
  const saved = isWishlisted(course.id)
  return (
    <AnimatedContent distance={40} duration={0.7} ease="power3.out" threshold={0.15}>
    <article className="group flex flex-col">
      <Link to={`/course/${course.id}`} className="relative block overflow-hidden rounded-[24px] bg-[#ddd8cf] aspect-[4/5]">
        <img src={course.thumbnail} alt={course.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] ease-[var(--out)] group-hover:scale-[1.035]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60" />
        <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[11px] font-medium tracking-[0.04em] bg-[rgba(244,241,234,.92)] backdrop-blur-sm">{course.category}</div>
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(course.id) }}
          aria-label={saved ? 'Remove from wishlist' : 'Save course'}
          className={cn('absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300', saved ? 'bg-[var(--accent)] text-[var(--ink)]' : 'bg-[rgba(244,241,234,.92)] text-[var(--ink)] hover:bg-white')}
        >
          <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <span className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-black/35 text-white backdrop-blur-sm">{course.difficulty}</span>
          <span className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"><ArrowUpRight size={16} /></span>
        </div>
      </Link>
      <div className="pt-5 flex flex-col gap-2">
        <div className="flex items-center gap-3 text-[12px] tracking-[0.03em] text-[var(--mute)]">
          <span className="flex items-center gap-1.5"><Star size={12} fill="currentColor" className="text-[var(--accent-orange)]" /> {course.rating}</span>
          <span>{course.students.toLocaleString()} learners</span>
        </div>
        <Link to={`/course/${course.id}`} className="font-display font-semibold text-[1.35rem] leading-[1.08] tracking-[-0.03em] hover:opacity-70 transition-opacity">{course.title}</Link>
        <p className="text-sm text-[var(--mute)] leading-relaxed line-clamp-2">{course.shortDescription}</p>
        <div className="flex items-center justify-between pt-2 mt-1 border-t border-[var(--line)] text-sm">
          <span className="text-[var(--mute)]">by {course.instructor}</span>
          {!compact && <span className="flex items-center gap-3"><span className="flex items-center gap-1 text-[var(--mute)]"><Clock size={14} /> {course.duration}</span><span className={cn('font-semibold', course.price === 0 && 'text-[var(--accent-blue)]')}>{formatPrice(course.price)}</span></span>}
        </div>
      </div>
    </article>
    </AnimatedContent>
  )
}
