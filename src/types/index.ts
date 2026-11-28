export type Role = 'student' | 'instructor' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  bio: string
  role: Role
  roles: Role[]
  expertise?: string[]
  verified?: boolean
}

export interface Course {
  id: string
  slug: string
  title: string
  description: string
  shortDescription: string
  category: string
  instructorId: string
  instructor: string
  instructorAvatar: string
  instructorBio: string
  thumbnail: string
  coverColor: string
  coverAccent: string
  price: number
  originalPrice?: number
  currency: 'INR'
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  language: string
  duration: string
  lessonsCount: number
  rating: number
  ratingCount: number
  students: number
  status: 'published' | 'draft' | 'review'
  featured?: boolean
  free?: boolean
  outcomes: string[]
  requirements: string[]
  sections: CourseSection[]
  reviews: Review[]
}

export interface CourseSection {
  id: string
  title: string
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  title: string
  duration: string
  videoUrl: string
  description: string
  resources: Resource[]
  freePreview?: boolean
}

export interface Resource {
  id: string
  title: string
  type: 'pdf' | 'link' | 'file'
  url: string
}

export interface Review {
  id: string
  userId: string
  user: string
  avatar: string
  rating: number
  text: string
  date: string
}

export interface Enrollment {
  courseId: string
  enrolledAt: string
  progress: number
  lastLessonId?: string
  completedLessons: string[]
  playbackPositions: Record<string, number>
}

export interface WishlistItem {
  courseId: string
  addedAt: string
}

export interface CommunityPost {
  id: string
  authorId: string
  author: string
  avatar: string
  role: string
  content: string
  createdAt: string
  likes: number
  comments: number
  tag: string
  liked?: boolean
}
