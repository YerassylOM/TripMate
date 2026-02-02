import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: POST /api/auth/forgot-password
    setSent(true)
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <Logo />
        <h1 className="auth-heading">Forgot password?</h1>
        <p className="auth-sub">We&apos;ll send a reset link to your email.</p>

        {sent ? (
          <p className="auth-sub" style={{ marginTop: 16 }}>
            If an account exists for <strong>{email}</strong>, you&apos;ll get a link shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="input-wrap">
              <label htmlFor="forgot-email">Email</label>
              <input
                id="forgot-email"
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Send reset link
            </button>
          </form>
        )}

        <p className="link-row" style={{ marginTop: 24 }}>
          <Link to="/login">Back to log in</Link>
        </p>
      </div>
    </div>
  )
}
