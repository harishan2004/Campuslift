
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import './Login.css'
import studentCharacter from './assets/campuslift-student-character.webp'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14v3" />
    </svg>
  )
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 3 18 18" />
      <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3.1 3.8" />
      <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4-.8" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
  )
}

function CampusLogo() {
  return (
    <div className="campus-logo">
      <div className="campus-logo-mark" aria-hidden="true">
        <svg viewBox="0 0 34 34">
          <defs>
            <linearGradient id="login-logo-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4169e1" />
              <stop offset="1" stopColor="#63b3ed" />
            </linearGradient>
          </defs>
          <rect width="34" height="34" rx="10" fill="url(#login-logo-grad)" />
          <path d="M10 21l7-8 7 8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 26h14" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>

      <div className="campus-logo-copy">
        <div className="campus-logo-name">
          Campus<span>Lift</span>
        </div>
        <div className="campus-logo-tagline">Learn&nbsp; · &nbsp;Travel&nbsp; · &nbsp;Grow</div>
      </div>
    </div>
  )
}

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email address and password.')
      return
    }

    setLoading(true)

    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (loginError) throw loginError

      setMessage('Login successful! Redirecting to CampusLift...')
      navigate('/')
    } catch (err) {
      setError(
        err.message === 'Invalid login credentials'
          ? 'Incorrect email or password. Please try again.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    setMessage('')
    setError('')

    if (!email.trim()) {
      setError('Enter your email address first, then select Forgot password.')
      return
    }

    setLoading(true)

    try {
      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        })

      if (resetError) throw resetError

      setMessage('Password reset instructions have been sent to your email.')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = async (provider) => {
    setError('')
    setMessage('')

    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      })

      if (oauthError) throw oauthError
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="login-page">
      <div className="login-decoration login-decoration-top" />
      <div className="login-decoration login-decoration-bottom" />
      <div className="login-decoration login-decoration-circle" />

      <section className="login-card">
        {/* LEFT: BRANDING AND STUDENT CHARACTER */}
        <aside className="login-visual">
          <div className="login-brand">
            <CampusLogo />
          </div>

          <div className="student-art">
            <div className="student-art-glow" />
            <div className="floating-icon floating-cap">🎓</div>
            <div className="floating-icon floating-car">🚘</div>
            <div className="floating-icon floating-pin">📍</div>

            <img
              src={studentCharacter}
              alt="CampusLift student sitting with a laptop"
              className="student-character"
            />
          </div>

          <div className="visual-welcome">
            <h2>
              Welcome to Campus<span>Lift!</span>
            </h2>
            <p>
              Your all-in-one platform for learning,
              <br className="desktop-break" /> travel and opportunities.
            </p>
          </div>

          <div className="visual-benefits">
            <div className="benefit">
              <span className="benefit-icon">▤</span>
              <span>Explore<br />Courses</span>
            </div>
            <div className="benefit">
              <span className="benefit-icon">🚘</span>
              <span>Find Safe<br />Rides</span>
            </div>
            <div className="benefit">
              <span className="benefit-icon">🏆</span>
              <span>Discover<br />Opportunities</span>
            </div>
            <div className="benefit">
              <span className="benefit-icon">♟</span>
              <span>Build Your<br />Future</span>
            </div>
          </div>
        </aside>

        {/* RIGHT: LOGIN FORM */}
        <section className="login-form-panel">
          <div className="login-form-inner">
            <div className="mobile-brand">
              <CampusLogo />
            </div>

            <header className="login-heading">
              <h1>
                Login to Campus<span>Lift</span>
              </h1>
              <p>Continue your journey with us</p>
            </header>

            <form onSubmit={handleLogin} className="login-form">
              <label className="login-input-wrap">
                <span className="input-icon">
                  <MailIcon />
                </span>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </label>

              <label className="login-input-wrap">
                <span className="input-icon">
                  <LockIcon />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </label>

              <div className="login-options">
                <span className="session-note">
                  Your session will stay active on this device.
                </span>
                <button
                  type="button"
                  className="forgot-link"
                  onClick={handleForgotPassword}
                  disabled={loading}
                >
                  Forgot Password?
                </button>
              </div>

              {error && <div className="login-alert login-error">{error}</div>}
              {message && (
                <div className="login-alert login-success">{message}</div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? 'Please wait...' : 'Login'}
              </button>
            </form>

            <div className="login-divider">
              <span />
              <p>OR</p>
              <span />
            </div>

            <div className="social-login">
              <button
                type="button"
                className="social-button"
                onClick={() => handleSocialLogin('google')}
              >
                <span className="google-symbol">G</span>
                Continue with Google
              </button>

              <button
                type="button"
                className="social-button"
                onClick={() => handleSocialLogin('linkedin_oidc')}
              >
                <span className="linkedin-symbol">in</span>
                Continue with LinkedIn
              </button>
            </div>

            <p className="signup-prompt">
              Don’t have an account?
              <Link to="/register">
                Sign Up <span aria-hidden="true">→</span>
              </Link>
            </p>

            <Link to="/" className="guest-link">
              Continue exploring as a guest
            </Link>
          </div>
        </section>
      </section>
    </main>
  )
}
