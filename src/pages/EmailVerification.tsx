import { useState, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'

const LEN = 6
const RESEND_SECONDS = 60

export function EmailVerification() {
  const { state } = useLocation() as { state?: { email?: string } }
  const navigate = useNavigate()
  const email = state?.email ?? 'your@email.com'
  const [code, setCode] = useState<string[]>(Array(LEN).fill(''))
  const [resendCountdown, setResendCountdown] = useState(0)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (i: number, v: string) => {
    if (v.length > 1) {
      const digits = v.slice(0, LEN).split('')
      const next = [...code]
      digits.forEach((d, j) => {
        if (i + j < LEN) next[i + j] = d
      })
      setCode(next)
      const focusIdx = Math.min(i + digits.length, LEN - 1)
      inputRefs.current[focusIdx]?.focus()
      return
    }
    const next = [...code]
    next[i] = v
    setCode(next)
    if (v && i < LEN - 1) inputRefs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) {
      inputRefs.current[i - 1]?.focus()
    }
  }

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    const fullCode = code.join('')
    if (fullCode.length !== LEN) return
    // TODO: POST /api/auth/verify-email
    navigate('/complete-profile', { state: { email } })
  }

  const handleResend = () => {
    if (resendCountdown > 0) return
    // TODO: POST /api/auth/resend-verification
    setResendCountdown(RESEND_SECONDS)
    const t = setInterval(() => {
      setResendCountdown((s) => {
        if (s <= 1) {
          clearInterval(t)
          return 0
        }
        return s - 1
      })
    }, 1000)
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <Logo />
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              margin: '0 auto 12px',
              borderRadius: '50%',
              background: 'var(--primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <h1 className="auth-heading">Verify your email</h1>
          <p className="auth-sub">
            Check your inbox — we sent a code to <strong>{email}</strong>
          </p>
        </div>

        <form onSubmit={handleVerify}>
          <div className="code-inputs">
            {code.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={LEN}
                className="code-input"
                value={digit}
                onChange={(e) => handleChange(i, e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => handleKeyDown(i, e)}
              />
            ))}
          </div>
          <button type="submit" className="btn btn-primary">
            Verify
          </button>
        </form>

        <p className="link-row" style={{ marginTop: 20, fontSize: '0.875rem' }}>
          Didn&apos;t receive?{' '}
          <button
            type="button"
            onClick={handleResend}
            disabled={resendCountdown > 0}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              font: 'inherit',
              color: 'var(--primary)',
              cursor: resendCountdown > 0 ? 'not-allowed' : 'pointer',
              opacity: resendCountdown > 0 ? 0.6 : 1,
            }}
          >
            {resendCountdown > 0 ? `Resend (${resendCountdown}s)` : 'Resend'}
          </button>
        </p>
        <p className="link-row" style={{ marginTop: 8 }}>
          <Link to="/signup/email">Change Email</Link>
        </p>
      </div>
    </div>
  )
}
