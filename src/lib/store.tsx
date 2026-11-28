import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { demoUser, seedEnrollments } from '../data/mock'
import type { Enrollment, User } from '../types'

interface AppState {
  user: User | null
  enrollments: Enrollment[]
  wishlist: string[]
  shelf: string[]
  toasts: { id: number; msg: string }[]
}

interface Store extends AppState {
  signIn: (email: string) => void
  signUp: (name: string, email: string) => void
  signOut: () => void
  enroll: (courseId: string) => void
  toggleWishlist: (courseId: string) => void
  toggleShelf: (courseId: string) => void
  completeLesson: (courseId: string, lessonId: string) => void
  setPlayback: (courseId: string, lessonId: string, t: number) => void
  toast: (msg: string) => void
  isEnrolled: (courseId: string) => boolean
  isWishlisted: (courseId: string) => boolean
  isSaved: (courseId: string) => boolean
  getEnrollment: (courseId: string) => Enrollment | undefined
}

const KEY = 'herclass-state-v1'
const Ctx = createContext<Store | null>(null)

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...JSON.parse(raw), toasts: [] }
  } catch { /* ignore */ }
  return { user: null, enrollments: [], wishlist: [], shelf: [], toasts: [] }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load)
  useEffect(() => {
    const { toasts: _, ...save } = state
    localStorage.setItem(KEY, JSON.stringify(save))
  }, [state])

  const api = useMemo<Store>(() => {
    const patch = (fn: (s: AppState) => AppState) => setState(fn)
    const toast = (msg: string) => {
      const id = Date.now() + Math.random()
      setState((s) => ({ ...s, toasts: [...s.toasts.slice(-2), { id, msg }] }))
      setTimeout(() => setState((s) => ({ ...s, toasts: s.toasts.filter((t) => t.id !== id) })), 2200)
    }
    return {
      ...state,
      signIn: (email) => patch((s) => ({ ...s, user: { ...demoUser, email }, enrollments: s.enrollments.length ? s.enrollments : seedEnrollments })),
      signUp: (name, email) => patch((s) => ({ ...s, user: { ...demoUser, id: `u-${Date.now()}`, name, email, roles: ['student'], role: 'student' } })),
      signOut: () => patch((s) => ({ ...s, user: null })),
      enroll: (courseId) => patch((s) => {
        if (s.enrollments.some((e) => e.courseId === courseId)) return s
        toast('Enrolled. See you in class.')
        return { ...s, enrollments: [...s.enrollments, { courseId, enrolledAt: new Date().toISOString().slice(0, 10), progress: 0, completedLessons: [], playbackPositions: {} }] }
      }),
      toggleWishlist: (courseId) => patch((s) => {
        const has = s.wishlist.includes(courseId)
        toast(has ? 'Removed from wishlist.' : 'Course saved.')
        return { ...s, wishlist: has ? s.wishlist.filter((id) => id !== courseId) : [...s.wishlist, courseId] }
      }),
      toggleShelf: (courseId) => patch((s) => {
        const has = s.shelf.includes(courseId)
        toast(has ? 'Removed from shelf.' : 'Added to your shelf.')
        return { ...s, shelf: has ? s.shelf.filter((id) => id !== courseId) : [...s.shelf, courseId] }
      }),
      completeLesson: (courseId, lessonId) => patch((s) => ({
        ...s,
        enrollments: s.enrollments.map((e) => {
          if (e.courseId !== courseId || e.completedLessons.includes(lessonId)) return e
          const completedLessons = [...e.completedLessons, lessonId]
          return { ...e, completedLessons, lastLessonId: lessonId, progress: Math.min(100, e.progress + 8) }
        }),
      })),
      setPlayback: (courseId, lessonId, t) => patch((s) => ({
        ...s,
        enrollments: s.enrollments.map((e) => e.courseId !== courseId ? e : { ...e, lastLessonId: lessonId, playbackPositions: { ...e.playbackPositions, [lessonId]: t } }),
      })),
      toast,
      isEnrolled: (courseId) => state.enrollments.some((e) => e.courseId === courseId),
      isWishlisted: (courseId) => state.wishlist.includes(courseId),
      isSaved: (courseId) => state.shelf.includes(courseId),
      getEnrollment: (courseId) => state.enrollments.find((e) => e.courseId === courseId),
    }
  }, [state])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react/only-export-components
export function useStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore outside StoreProvider')
  return ctx
}
