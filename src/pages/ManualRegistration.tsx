import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'

const GENDERS = ['Male', 'Female', 'Other'] as const

export function ManualRegistration() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [gender, setGender] = useState('')
  const [terms, setTerms] = useState(false)
  const [error, setError] = useState('')

  const passwordMatch = !confirmPassword || password === confirmPassword
  const strength = password.length < 6 ? 0 : password.length < 10 ? 1 : 2

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!passwordMatch) {
      setError('Passwords do not match')
      return
    }
    if (!terms) {
      setError('Please agree to Terms & Privacy Policy')
      return
    }
    // TODO: POST /api/auth/register
    navigate('/verify-email', { state: { email } })
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <Link to="/signup" className="back-btn">
          ← Back
        </Link>
        <div className="progress-label">Step 1 of 2</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '50%' }} />
        </div>
        <Logo />
        <h1 className="auth-heading">Create your account</h1>
        <p className="auth-sub">We only need the basics.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-wrap">
            <label htmlFor="reg-name">Full Name</label>
            <input
              id="reg-name"
              type="text"
              className="input-field"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div className="input-wrap">
            <label htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-wrap">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <div className="input-hint">
              Strength: {strength === 0 ? 'Weak' : strength === 1 ? 'Medium' : 'Strong'}
            </div>
          </div>
          <div className="input-wrap">
            <label htmlFor="reg-confirm">Confirm Password</label>
            <input
              id="reg-confirm"
              type="password"
              className={`input-field ${!passwordMatch ? 'error' : ''}`}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            {!passwordMatch && <div className="input-error">Passwords do not match</div>}
          </div>
          <div className="input-wrap">
            <label htmlFor="reg-dob">Date of Birth</label>
            <input
              id="reg-dob"
              type="date"
              className="input-field"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              required
            />
          </div>
          <div className="input-wrap">
            <label htmlFor="reg-gender">Gender</label>
            <select
              id="reg-gender"
              className="input-field"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="">Select</option>
              {GENDERS.map((g) => (
                <option key={g} value={g.toLowerCase()}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="checkbox-wrap">
            <input
              id="reg-terms"
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
            />
            <label htmlFor="reg-terms">
              I agree to <a href="#">Terms</a> & <a href="#">Privacy Policy</a>
            </label>
          </div>
          {error && <div className="input-error" style={{ marginBottom: 12 }}>{error}</div>}
          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}
