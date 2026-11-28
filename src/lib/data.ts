import { categories, courses } from '../data/mock'
import type { Course } from '../types'

export { categories }

export function getCourses(): Course[] {
  return courses.filter((c) => c.status === 'published')
}

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id || c.slug === id)
}

export function searchCourses(query: string, opts?: { category?: string; difficulty?: string; price?: string; rating?: number; sort?: string }): Course[] {
  const q = query.trim().toLowerCase()
  let list = getCourses().filter((c) => {
    const matchQ = !q || [c.title, c.description, c.category, c.instructor, c.shortDescription].some((v) => v.toLowerCase().includes(q))
    const matchCat = !opts?.category || opts.category === 'All' || c.category === opts.category
    const matchDiff = !opts?.difficulty || opts.difficulty === 'All' || c.difficulty === opts.difficulty
    const matchPrice = !opts?.price || opts.price === 'All' || (opts.price === 'Free' ? c.price === 0 : opts.price === 'Paid' ? c.price > 0 : true)
    const matchRating = !opts?.rating ? true : c.rating >= opts.rating
    return matchQ && matchCat && matchDiff && matchPrice && matchRating
  })
  switch (opts?.sort) {
    case 'Highest rated': list = [...list].sort((a, b) => b.rating - a.rating); break
    case 'Newest': list = [...list].sort((a, b) => b.id.localeCompare(a.id)); break
    case 'Price low to high': list = [...list].sort((a, b) => a.price - b.price); break
    case 'Price high to low': list = [...list].sort((a, b) => b.price - a.price); break
    default: list = [...list].sort((a, b) => b.students - a.students)
  }
  return list
}

export function formatPrice(price: number): string {
  if (price === 0) return 'FREE'
  return `₹${price.toLocaleString('en-IN')}`
}
