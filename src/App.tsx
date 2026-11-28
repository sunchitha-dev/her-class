import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Nav } from './components/navigation/Nav'
import { Footer } from './components/ui/Footer'
import { Toasts } from './components/ui/Toasts'
import { MotionEffects } from './components/ui/MotionEffects'
import LandingPage from './pages/LandingPage'
import ExplorePage from './pages/ExplorePage'
import CourseDetailPage from './pages/CourseDetailPage'
import ClassroomPage from './pages/ClassroomPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import TeachPage from './pages/TeachPage'
import InstructorOnboardingPage from './pages/InstructorOnboardingPage'
import InstructorDashboardPage from './pages/InstructorDashboardPage'
import InstructorCoursesPage from './pages/InstructorCoursesPage'
import CourseCreatorPage from './pages/CourseCreatorPage'
import InstructorEarningsPage from './pages/InstructorEarningsPage'
import StudentDashboardPage from './pages/StudentDashboardPage'
import MyLearningPage from './pages/MyLearningPage'
import MyShelfPage from './pages/MyShelfPage'
import CommunityPage from './pages/CommunityPage'
import ProfilePage from './pages/ProfilePage'
import AdminDashboardPage from './pages/AdminDashboardPage'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function Shell({ children, overlay = false }: { children: React.ReactNode; overlay?: boolean }) {
  return (
    <>
      <Nav overlay={overlay} />
      {!overlay && <div className="h-20" />}
      {children}
      {!overlay && <Footer />}
    </>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const isClassroom = pathname.startsWith('/learn/')
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Shell overlay><LandingPage /></Shell>} />
        <Route path="/explore" element={<Shell><ExplorePage /></Shell>} />
        <Route path="/course/:id" element={<Shell><CourseDetailPage /></Shell>} />
        <Route path="/learn/:courseId" element={<>{isClassroom && <Nav />}<ClassroomPage /></>} />
        <Route path="/login" element={<Shell><LoginPage /></Shell>} />
        <Route path="/signup" element={<Shell><SignupPage /></Shell>} />
        <Route path="/teach" element={<Shell><TeachPage /></Shell>} />
        <Route path="/onboarding/instructor" element={<Shell><InstructorOnboardingPage /></Shell>} />
        <Route path="/instructor/dashboard" element={<Shell><InstructorDashboardPage /></Shell>} />
        <Route path="/instructor/courses" element={<Shell><InstructorCoursesPage /></Shell>} />
        <Route path="/instructor/create-course" element={<Shell><CourseCreatorPage /></Shell>} />
        <Route path="/instructor/earnings" element={<Shell><InstructorEarningsPage /></Shell>} />
        <Route path="/dashboard" element={<Shell><StudentDashboardPage /></Shell>} />
        <Route path="/my-learning" element={<Shell><MyLearningPage /></Shell>} />
        <Route path="/my-shelf" element={<Shell><MyShelfPage /></Shell>} />
        <Route path="/community" element={<Shell><CommunityPage /></Shell>} />
        <Route path="/profile/:id" element={<Shell><ProfilePage /></Shell>} />
        <Route path="/admin" element={<Shell><AdminDashboardPage /></Shell>} />
        <Route path="*" element={<Shell><div className="container py-32 text-center"><h1 className="font-display text-5xl font-bold">Page not found</h1><p className="text-[var(--mute)] mt-4">This page wandered off.</p></div></Shell>} />
      </Routes>
      <MotionEffects />
      <Toasts />
    </>
  )
}
