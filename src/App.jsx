import { lazy, Suspense, useState, useEffect } from 'react'
import './App.css'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom'

import { supabase } from './lib/supabase'
import TopNav from './components/navigation/TopNav'
import MobileTabBar from './components/navigation/MobileTabBar'
import DemoProvider from './state/DemoProvider'
// Each page is its own chunk, so the dashboard loads without downloading
// every module up front.
const Login = lazy(() => import('./Login'))
const SkillBuilder = lazy(() => import('./SkillBuilder'))
const OpportunityHub = lazy(() => import('./OpportunityHub'))
const CareerAI = lazy(() => import('./CareerAI'))
const ScholarConnect = lazy(() => import('./ScholarConnect'))
const MentorConnect = lazy(() => import('./MentorConnect'))
const HomePage = lazy(() => import('./pages/Home/HomePage'))
const ProfilePage = lazy(() => import('./pages/Profile/ProfilePage'))
const NetworkPage = lazy(() => import('./pages/Network/NetworkPage'))
const CirclesPage = lazy(() => import('./pages/Circles/CirclesPage'))
const DiscoverPage = lazy(() => import('./pages/Discover/DiscoverPage'))
const ComingSoon = lazy(() => import('./pages/ComingSoon/ComingSoon'))
// Internal design-system preview (not linked from the navigation)
const DesignSystem = lazy(() => import('./pages/DesignSystem/DesignSystem'))

function PageLoader({ label = 'Loading' }) {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader-spinner" aria-hidden="true" />
      <span>{label}…</span>
    </div>
  )
}

// CAMPUSLIFT MODULES

const modules = [
  {
    number: '01',
    name: 'Skill Builder',
    description: 'Learn new skills and build practical knowledge.',
    icon: '📚',
    color: 'blue',
    action: 'Explore skills',
    path: '/skills',
  },
  {
    number: '02',
    name: 'OpportunityHub',
    description: 'Discover internships, jobs and real-world projects.',
    icon: '💼',
    color: 'purple',
    action: 'Find opportunities',
    path: '/opportunities',
  },
  {
    number: '03',
    name: 'CareerAI',
    description: 'Get career guidance and prepare for your future.',
    icon: '🎯',
    color: 'orange',
    action: 'Explore careers',
    path: '/career',
  },
  {
    number: '04',
    name: 'ScholarConnect',
    description: 'Discover scholarships and financial support.',
    icon: '🎓',
    color: 'green',
    action: 'Find scholarships',
    path: '/scholarships',
  },
  {
    number: '05',
    name: 'MentorConnect',
    description: 'Connect with experienced mentors and professionals.',
    icon: '🤝',
    color: 'pink',
    action: 'Meet mentors',
    path: '/mentors',
  },
]

// MINI CALENDAR (uses the real current date)

function MiniCalendar() {
  const [now] = useState(() => new Date())
  const year = now.getFullYear()
  const month = now.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7

  const cells = Array.from({ length: cellCount }, (_, index) => {
    const day = index - firstWeekday + 1
    return day >= 1 && day <= daysInMonth ? day : null
  })

  const monthLabel = now
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    .toUpperCase()

  return (
    <section className="calendar-panel" aria-label="Calendar">
      <div className="right-panel-heading">
        <h3>Your calendar</h3>
        <span>{monthLabel}</span>
      </div>
      <div className="calendar-week" aria-hidden="true">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <span key={index}>{day}</span>
        ))}
      </div>
      <div className="calendar-days">
        {cells.map((day, index) => (
          <span
            key={index}
            className={day === now.getDate() ? 'calendar-today' : ''}
            aria-current={day === now.getDate() ? 'date' : undefined}
          >
            {day}
          </span>
        ))}
      </div>
      <p className="calendar-note">Plan your learning and career goals.</p>
    </section>
  )
}

// DASHBOARD

function Dashboard({ user }) {
  const studentName =
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Student'

  return (
    <div className="dashboard-layout">
      <div className="dashboard-main">

        <section className="dashboard-welcome">
          <div className="welcome-copy">
            <span className="dashboard-eyebrow">YOUR JOURNEY STARTS HERE</span>
            <h1>Welcome back, {studentName}!</h1>
            <p>
              Your future is full of possibilities. Continue learning,
              discover opportunities and take the next step towards your career.
            </p>
            <button
              className="dashboard-primary"
              onClick={() =>
                document.getElementById('campus-modules')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
            >
              Explore your student hub
            </button>
          </div>

          <div className="welcome-illustration">
            <div className="illustration-orbit orbit-one"></div>
            <div className="illustration-orbit orbit-two"></div>
            <div className="illustration-cap">CL</div>
            <div className="illustration-book">LEARN</div>
            <div className="illustration-caption">
              Learn today. Lead tomorrow.
            </div>
          </div>
        </section>

        <section className="dashboard-stats">
          <article className="stat-card">
            <div className="stat-icon stat-blue">01</div>
            <div><strong>05</strong><span>Student modules</span></div>
          </article>
          <article className="stat-card">
            <div className="stat-icon stat-cyan">02</div>
            <div><strong>∞</strong><span>Learning possibilities</span></div>
          </article>
          <article className="stat-card">
            <div className="stat-icon stat-navy">03</div>
            <div><strong>1</strong><span>Connected student hub</span></div>
          </article>
        </section>

        <section className="dashboard-section" id="campus-modules">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-eyebrow">EXPLORE CAMPUSLIFT</span>
              <h2>Your student hub</h2>
              <p>Everything you need, connected in one place.</p>
            </div>
            <span className="section-count">05 MODULES</span>
          </div>

          <div className="dashboard-module-grid">
            {modules.map((module) => (
              <article className="dashboard-module-card" key={module.number}>
                <div className={`dashboard-module-icon ${module.color}`}>
                  {module.number}
                </div>
                <span className="module-number">MODULE {module.number}</span>
                <h3>{module.name}</h3>
                <p>{module.description}</p>
                <Link to={module.path} className="module-action">
                  {module.action} <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="learning-panel">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-eyebrow">YOUR DEVELOPMENT</span>
              <h2>Your learning journey</h2>
              <p>Your next steps towards personal and professional growth.</p>
            </div>
          </div>

          <div className="learning-row">
            <div className="learning-symbol">SB</div>
            <div className="learning-details">
              <strong>Build practical skills</strong>
              <span>Explore learning paths and develop new abilities.</span>
            </div>
            <Link to="/skills" className="learning-link">Explore →</Link>
          </div>

          <div className="learning-row">
            <div className="learning-symbol opportunity-symbol">OH</div>
            <div className="learning-details">
              <strong>Discover opportunities</strong>
              <span>Find internships, jobs and real-world projects.</span>
            </div>
            <Link to="/opportunities" className="learning-link">Explore →</Link>
          </div>

          <div className="learning-row">
            <div className="learning-symbol career-symbol">CA</div>
            <div className="learning-details">
              <strong>Prepare for your career</strong>
              <span>Get guidance for your future career journey.</span>
            </div>
            <Link to="/career" className="learning-link">Explore →</Link>
          </div>
        </section>
      </div>

      <aside className="dashboard-right">

        <section className="student-visual-card">
          <span className="dashboard-eyebrow">CAMPUSLIFT COMMUNITY</span>
          <div className="student-visual-art">
            <div className="visual-circle visual-circle-one"></div>
            <div className="visual-circle visual-circle-two"></div>
            <div className="visual-person">CL</div>
            <div className="visual-floating visual-float-one">SKILLS</div>
            <div className="visual-floating visual-float-two">CAREER</div>
            <div className="visual-floating visual-float-three">IDEAS</div>
          </div>
          <h3>Your potential has no limits.</h3>
          <p>Learn, connect and create your future with CampusLift.</p>
        </section>

        <MiniCalendar />

        <section className="upcoming-panel">
          <div className="right-panel-heading">
            <h3>Upcoming activities</h3>
          </div>
          <div className="upcoming-item">
            <div className="upcoming-icon">SB</div>
            <div><strong>Explore a new skill</strong><span>Skill Builder</span></div>
          </div>
          <div className="upcoming-item">
            <div className="upcoming-icon upcoming-cyan">OH</div>
            <div><strong>Find an opportunity</strong><span>OpportunityHub</span></div>
          </div>
          <div className="upcoming-item">
            <div className="upcoming-icon upcoming-navy">MC</div>
            <div><strong>Connect with a mentor</strong><span>MentorConnect</span></div>
          </div>
          <p className="activity-disclaimer">
            Suggested activities — no deadlines have been scheduled yet.
          </p>
        </section>

      </aside>
    </div>
  )
}
// MODULE PAGES

function ModulePage({ module }) {
  return (
    <section className="module-page">
      <div className={`module-icon ${module.color}`}>
        {module.icon}
      </div>

      <span className="module-number">
        CAMPUSLIFT MODULE {module.number}
      </span>

      <h1>{module.name}</h1>

      <p>{module.description}</p>

      <div className="coming-soon">
        <h2>Something exciting is coming!</h2>

        <p>
          We're preparing this section of CampusLift.
          The features and services will be developed step by step.
        </p>
      </div>

      <Link className="back-link" to="/">
        ← Back to Dashboard
      </Link>
    </section>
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
      <div className="register-heading">
        <span>JOIN CAMPUSLIFT</span>

        <h1>Create your student account</h1>

        <p>
          Start building your skills, discovering opportunities
          and preparing for your future.
        </p>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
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

        <label htmlFor="university">University / College</label>

        <input
          id="university"
          name="university"
          value={form.university}
          onChange={handleChange}
          placeholder="Enter your institution"
          required
        />

        <label htmlFor="country">Country</label>

        <input
          id="country"
          name="country"
          value={form.country}
          onChange={handleChange}
          placeholder="Enter your country"
          required
        />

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
    </section>
  )
}

// MAIN APP LAYOUT

const COMING_SOON = [
  { path: '/rides', title: 'Campus Rides', phase: 6, icon: 'car', description: 'Find and offer shared campus rides (frontend demo) in Phase 6.' },
  { path: '/messages', title: 'Messages', phase: 6, icon: 'message', description: 'Conversations and chat arrive in Phase 6.' },
  { path: '/notifications', title: 'Notifications', phase: 6, icon: 'bell', description: 'The full notifications screen arrives in Phase 6.' },
]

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
            <Route path="/" element={<HomePage user={user} />} />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/design" element={<DesignSystem />} />
            <Route path="/profile" element={<ProfilePage user={user} />} />
            <Route path="/profile/:studentId" element={<ProfilePage user={user} />} />
            <Route path="/network" element={<NetworkPage />} />
            <Route path="/circles" element={<CirclesPage />} />
            <Route path="/discover" element={<DiscoverPage />} />

            {COMING_SOON.map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={<ComingSoon {...page} />}
              />
            ))}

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
                            : <ModulePage module={module} />
                }
              />
            ))}

            <Route
              path="*"
              element={
                <div className="module-page">
                  <h1>Page not found</h1>
                  <Link to="/">Return to Home</Link>
                </div>
              }
            />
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
