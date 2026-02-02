import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'

const INTERESTS = [
  'Adventure', 'Culture', 'Food', 'Nature', 'Nightlife', 'Beach',
  'History', 'Shopping', 'Sports', 'Wellness', 'Photography', 'Music',
]

export function CompleteProfile() {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [budget, setBudget] = useState(100)
  const [bio, setBio] = useState('')

  const toggleInterest = (name: string) => {
    setSelectedInterests((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedInterests.length < 3) return
    // TODO: profile creation endpoint (TBD)
    navigate('/')
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="progress-label">Step 2 of 2</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '100%' }} />
        </div>
        <Logo />
        <h1 className="auth-heading">Complete your profile</h1>
        <p className="auth-sub">A few details so we can match you with the right people.</p>

        <form onSubmit={handleSubmit}>
          <div className="avatar-upload" role="button" tabIndex={0} onClick={() => {}} onKeyDown={() => {}}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="10" r="3" />
              <path d="M6.168 18.849A4 4 0 0 1 10 16h4a4 4 0 0 1 3.834 2.855" />
            </svg>
          </div>

          <div className="input-wrap">
            <label htmlFor="profile-location">Location (City / Country)</label>
            <input
              id="profile-location"
              type="text"
              className="input-field"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="input-wrap">
            <label>Interests (select at least 3)</label>
            <div className="interests-grid">
              {INTERESTS.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`interest-chip ${selectedInterests.includes(name) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(name)}
                >
                  {name}
                </button>
              ))}
            </div>
            {selectedInterests.length < 3 && (
              <div className="input-hint">{selectedInterests.length}/3 selected</div>
            )}
          </div>

          <div className="slider-wrap">
            <label>Daily budget</label>
            <div className="slider-value">${budget}+</div>
            <input
              type="range"
              min={20}
              max={500}
              step={10}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </div>

          <div className="input-wrap">
            <label htmlFor="profile-bio">Bio (optional)</label>
            <textarea
              id="profile-bio"
              className="input-field"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              style={{ resize: 'vertical', minHeight: 80 }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={selectedInterests.length < 3}
          >
            Complete
          </button>
        </form>
      </div>
    </div>
  )
}
