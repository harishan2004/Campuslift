import { lazy, Suspense, useState, useEffect } from 'react'
import './App.css'
import './styles/apple.css'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import { supabase } from './lib/supabase'
import TopNav from './components/navigation/TopNav'
import MobileTabBar from './components/navigation/MobileTabBar'
import DemoProvider from './state/DemoProvider'
import { MODULES as modules } from './pages/Dashboard/modules'
// Each page is its own chunk, so the dashboard loads without downloading
// every module up front.
const Login = lazy(() => import('./Login'))
const SkillBuilder = lazy(() => import('./SkillBuilder'))
const OpportunityHub = lazy(() => import('./OpportunityHub'))
const CareerAI = lazy(() => import('./CareerAI'))
const ScholarConnect = lazy(() => import('./ScholarConnect'))
const MentorConnect = lazy(() => import('./MentorConnect'))
const DashboardPage = lazy(() => import('./pages/Dashboard/DashboardPage'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))
const HomePage = lazy(() => import('./pages/Home/HomePage'))
const CommandCenter = lazy(() => import('./pages/CommandCenter/CommandCenter'))
const ProfilePage = lazy(() => import('./pages/Profile/ProfilePage'))
const NetworkPage = lazy(() => import('./pages/Network/NetworkPage'))
const CirclesPage = lazy(() => import('./pages/Circles/CirclesPage'))
const DiscoverPage = lazy(() => import('./pages/Discover/DiscoverPage'))
const RidesPage = lazy(() => import('./pages/Rides/RidesPage'))
const MessagesPage = lazy(() => import('./pages/Messages/MessagesPage'))
const NotificationsPage = lazy(() => import('./pages/Notifications/NotificationsPage'))
// Internal design-system preview (not linked from the navigation)
const MissionsPage = lazy(() => import('./pages/Missions/MissionsPage'))
const MissionDetail = lazy(() => import('./pages/Missions/MissionDetail'))
const PostMission = lazy(() => import('./pages/Missions/PostMission'))
const MyMissions = lazy(() => import('./pages/Missions/MyMissions'))
const AdminMissions = lazy(() => import('./pages/Missions/AdminMissions'))
const JourneyPage = lazy(() => import('./pages/Journey/JourneyPage'))
const PortfolioPage = lazy(() => import('./pages/Journey/PortfolioPage'))
const TeamUpPage = lazy(() => import('./pages/TeamUp/TeamUpPage'))
const DesignSystem = lazy(() => import('./pages/DesignSystem/DesignSystem'))

function PageLoader({ label = 'Loading' }) {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader-spinner" aria-hidden="true" />
      <span>{label}…</span>
    </div>
  )
}

// STUDENT REGISTRATION WITH SUPABASE

function Register() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    university: '',
    country: '',
    studyLevel: '',
    password: '',
    confirmPassword: '',
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')

    if (form.password.length < 8) {
      setMessage('Password must contain at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setMessage('Your passwords do not match.')
      return
    }

    try {
      setLoading(true)

      const { data, error } = await supabase.auth.signUp({
        email: form.email.trim(),
        password: form.password,

        options: {
          data: {
            full_name: form.fullName.trim(),
            university: form.university.trim(),
            country: form.country.trim(),
            study_level: form.studyLevel,
          },
        },
      })

      if (error) {
        setMessage(error.message)
        return
      }

      if (data.user) {
        if (data.session) {
          setMessage(
            'Your CampusLift account has been created successfully! You can now continue.'
          )
        } else {
          setMessage(
            'Registration successful! Please check your email and verify your account before signing in.'
          )
        }

        setForm({
          fullName: '',
          email: '',
          university: '',
          country: '',
          studyLevel: '',
          password: '',
          confirmPassword: '',
        })
      }
    } catch (error) {
      setMessage(
        error.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="register-page">
      <aside className="register-aside" aria-label="Why join CampusLift">
        <h2>Connect. Grow. Discover. Move.</h2>
        <ul>
          <li>Build skills with guided learning paths</li>
          <li>Find internships, scholarships and mentors</li>
          <li>Meet students and join campus circles</li>
          <li>Share rides across campus</li>
        </ul>
      </aside>
      <div className="register-main">
      <div className="register-heading">
        <span>JOIN CAMPUSLIFT</span>

        <h1>Create your student account</h1>

        <p>
          Start building your skills, discovering opportunities
          and preparing for your future.
        </p>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        <div className="register-field">
          <label htmlFor="fullName">Full name</label>
          <input
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
          autoComplete="name"
          required
        />
        </div>

        <div className="register-field">
          <label htmlFor="email">Email address</label>
          <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        </div>

        <div className="register-field">
          <label htmlFor="university">University / College</label>
          <input
          id="university"
          name="university"
          value={form.university}
          onChange={handleChange}
          placeholder="Enter your institution"
          required
        />
        </div>

        <div className="register-field">
          <label htmlFor="country">Country</label>
          <input
          id="country"
          name="country"
          value={form.country}
          onChange={handleChange}
          placeholder="Enter your country"
          required
        />
        </div>

        <div className="register-field register-field--wide">
          <label htmlFor="studyLevel">Current study level</label>
          <select
          id="studyLevel"
          name="studyLevel"
          value={form.studyLevel}
          onChange={handleChange}
          required
        >
          <option value="">Select your study level</option>
          <option value="Undergraduate">Undergraduate</option>
          <option value="Postgraduate">Postgraduate</option>
          <option value="Doctoral">Doctoral</option>
          <option value="Recent Graduate">Recent Graduate</option>
          <option value="Other">Other</option>
        </select>
        </div>

        <div className="register-field">
          <label htmlFor="password">Password</label>
          <input
          id="password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          minLength={8}
          required
        />
        </div>

        <div className="register-field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Enter your password again"
          autoComplete="new-password"
          minLength={8}
          required
        />
        </div>

        {message && (
          <p className="register-message" role="status">
            {message}
          </p>
        )}

        <button
          className="register-button"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Creating account...' : 'Create Student Account →'}
        </button>

        <p className="register-note">
          By registering, you agree to our Terms and Privacy Policy.
        </p>
      </form>
      </div>
    </section>
  )
}

// MAIN APP LAYOUT

function AppLayout() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error("Logout error:", error.message)
    }
  }

  if (loading) {
    return <PageLoader label="Loading CampusLift" />
  }

  return (
    <div className="cl-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <TopNav user={user} onLogout={handleLogout} />

      <main className="cl-container" id="main">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<CommandCenter user={user} />} />
            <Route path="/feed" element={<HomePage user={user} />} />
            <Route path="/dashboard" element={<DashboardPage user={user} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/design" element={<DesignSystem />} />
            <Route path="/missions" element={<MissionsPage />} />
            <Route path="/missions/new" element={<PostMission user={user} />} />
            <Route path="/missions/mine" element={<MyMissions user={user} />} />
            <Route path="/missions/admin" element={<AdminMissions user={user} />} />
            <Route path="/missions/:missionId" element={<MissionDetail user={user} />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/journey/portfolio" element={<PortfolioPage />} />
            <Route path="/teamup" element={<TeamUpPage user={user} />} />
            <Route path="/profile" element={<ProfilePage user={user} />} />
            <Route path="/profile/:studentId" element={<ProfilePage user={user} />} />
            <Route path="/network" element={<NetworkPage />} />
            <Route path="/circles" element={<CirclesPage />} />
            <Route path="/discover" element={<DiscoverPage />} />

            <Route path="/rides" element={<RidesPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />

            {modules.map((module) => (
              <Route
                key={module.path}
                path={module.path}
                element={
                  module.path === '/skills'
                    ? <SkillBuilder />
                    : module.path === '/opportunities'
                      ? <OpportunityHub />
                      : module.path === '/career'
                        ? <CareerAI />
                        : module.path === '/scholarships'
                          ? <ScholarConnect />
                          : module.path === '/mentors'
                            ? <MentorConnect />
                            : <NotFound />
                }
              />
            ))}

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="cl-footer">
        <strong>Connect. Grow. Discover. Move.</strong>
        © 2026 CampusLift. Your journey. Your opportunities. Your future.
      </footer>

      <MobileTabBar user={user} onLogout={handleLogout} />
    </div>
  )
}

// APP ENTRY POINT


function App() {
  return (
    <BrowserRouter>
      <DemoProvider>
      <Routes>
        {/* Standalone login page - no dashboard sidebar */}
        <Route
          path="/login"
          element={
            <Suspense fallback={<PageLoader label="Loading" />}>
              <Login />
            </Suspense>
          }
        />

        {/* All other public pages */}
        <Route path="/*" element={<AppLayout />} />
      </Routes>
      </DemoProvider>
    </BrowserRouter>
  )
}

export default App
