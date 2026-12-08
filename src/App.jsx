
import { useState, useEffect } from 'react'
import './App.css'
import Login from './Login'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from 'react-router-dom'

import { supabase } from './lib/supabase'
import SkillBuilder from './SkillBuilder'
import OpportunityHub from './OpportunityHub'
import CareerAI from './CareerAI'
import ScholarConnect from './ScholarConnect'
import MentorConnect from './MentorConnect'
// CAMPUSLIFT MODULES

const modules = [
  {
    number: '01',
    name: 'Skill Builder',
    description: 'Learn new skills and build practical knowledge.',
    icon: 'ðŸ“š',
    color: 'blue',
    action: 'Explore skills',
    path: '/skills',
  },
  {
    number: '02',
    name: 'OpportunityHub',
    description: 'Discover internships, jobs and real-world projects.',
    icon: 'ðŸ’¼',
    color: 'purple',
    action: 'Find opportunities',
    path: '/opportunities',
  },
  {
    number: '03',
    name: 'CareerAI',
    description: 'Get career guidance and prepare for your future.',
    icon: 'ðŸŽ¯',
    color: 'orange',
    action: 'Explore careers',
    path: '/career',
  },
  {
    number: '04',
    name: 'ScholarConnect',
    description: 'Discover scholarships and financial support.',
    icon: 'ðŸŽ“',
    color: 'green',
    action: 'Find scholarships',
    path: '/scholarships',
  },
  {
    number: '05',
    name: 'MentorConnect',
    description: 'Connect with experienced mentors and professionals.',
    icon: 'ðŸ¤',
    color: 'pink',
    action: 'Meet mentors',
    path: '/mentors',
  },
]

// SIDEBAR

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        Campus<span>Lift</span>
      </div>

      <p className="menu-label">MENU</p>

      <nav>
        <NavLink to="/" end>
          â–¦ Dashboard
        </NavLink>

        <NavLink to="/skills">
          ðŸ“š Skill Builder
        </NavLink>

        <NavLink to="/opportunities">
          ðŸ’¼ Opportunities
        </NavLink>

        <NavLink to="/career">
          ðŸŽ¯ CareerAI
        </NavLink>

        <NavLink to="/scholarships">
          ðŸŽ“ Scholarships
        </NavLink>

        <NavLink to="/mentors">
          ðŸ¤ Mentors
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <p>YOUR JOURNEY STARTS HERE</p>
        <span>Learn. Develop. Experience. Succeed.</span>
      </div>
    </aside>
  )
}

// HEADER

function Header({ user, onLogout }) {
  const location = useLocation()

  const currentModule = modules.find(
    (module) => module.path === location.pathname
  )

  const pageName =
    location.pathname === '/register'
      ? 'Registration'
      : currentModule?.name || 'Dashboard'

  return (
    <header className="topbar">
      <span className="breadcrumb">
        Student Portal / {pageName}
      </span>

      <div className="profile">
        {user ? (
          <>
            <div className="avatar">
              {(user.user_metadata?.full_name || user.email || 'S')
                .charAt(0).toUpperCase()}
            </div>
            <span>
              {user.user_metadata?.full_name ||
                user.email?.split('@')[0] || 'Student'}
            </span>
            <button className="register-nav" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="register-nav" to="/login">
              Login
            </Link>
            <Link className="register-nav" to="/register">
              Join CampusLift
            </Link>
          </>
        )}
      </div>
    </header>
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
            <div><strong>âˆž</strong><span>Learning possibilities</span></div>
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
                  {module.action} <span>â†’</span>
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
            <Link to="/skills" className="learning-link">Explore â†’</Link>
          </div>

          <div className="learning-row">
            <div className="learning-symbol opportunity-symbol">OH</div>
            <div className="learning-details">
              <strong>Discover opportunities</strong>
              <span>Find internships, jobs and real-world projects.</span>
            </div>
            <Link to="/opportunities" className="learning-link">Explore â†’</Link>
          </div>

          <div className="learning-row">
            <div className="learning-symbol career-symbol">CA</div>
            <div className="learning-details">
              <strong>Prepare for your career</strong>
              <span>Get guidance for your future career journey.</span>
            </div>
            <Link to="/career" className="learning-link">Explore â†’</Link>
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

        <section className="calendar-panel">
          <div className="right-panel-heading">
            <h3>Your calendar</h3>
            <span>DEC 2026</span>
          </div>
          <div className="calendar-week">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
              <span key={index}>{day}</span>
            ))}
          </div>
          <div className="calendar-days">
            {Array.from({ length: 35 }, (_, index) => {
              const day = index - 0
              return (
                <span
                  key={index}
                  className={day === 7 ? 'calendar-today' : ''}
                >
                  {day < 31 ? day + 1 : ''}
                </span>
              )
            })}
          </div>
          <p className="calendar-note">Plan your learning and career goals.</p>
        </section>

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
            Suggested activities â€” no deadlines have been scheduled yet.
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
        â† Back to Dashboard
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
          {loading ? 'Creating account...' : 'Create Student Account â†’'}
        </button>

        <p className="register-note">
          By registering, you agree to our Terms and Privacy Policy.
        </p>
      </form>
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
    return <div>Loading CampusLift...</div>
  }

  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Header user={user} onLogout={handleLogout} />

        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />

          <Route path="/register" element={<Register />} />
          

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
                <Link to="/">Return to Dashboard</Link>
              </div>
            }
          />
        </Routes>

        <footer>
          Â© 2026 CampusLift. Your journey. Your opportunities. Your future.
        </footer>
      </main>
    </div>
  )
}

// APP ENTRY POINT


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Standalone login page - no dashboard sidebar */}
        <Route path="/login" element={<Login />} />

        {/* All other public pages */}
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App




