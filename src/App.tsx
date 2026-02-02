import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Login } from './pages/Login'
import { SignUpOptions } from './pages/SignUpOptions'
import { ManualRegistration } from './pages/ManualRegistration'
import { EmailVerification } from './pages/EmailVerification'
import { CompleteProfile } from './pages/CompleteProfile'
import { ForgotPassword } from './pages/ForgotPassword'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUpOptions />} />
        <Route path="/signup/email" element={<ManualRegistration />} />
        <Route path="/verify-email" element={<EmailVerification />} />
        <Route path="/complete-profile" element={<CompleteProfile />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
