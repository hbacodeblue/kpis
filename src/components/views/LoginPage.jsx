import React, { useState } from 'react'
import './LoginPage.css'
import { apiLogin, setAuthToken } from '../../lib/api'

function LoginPage({ onLogin, onSignup }) {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const { user, token } = await apiLogin({ email, password })
      setAuthToken(token)
      onLogin && onLogin({ user, token })
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-section">
        <div className="login-content">
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <div className="input-wrapper">
                <span className="material-icons">person</span>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <span className="material-icons">lock</span>
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="show-password"
                  onClick={() => setPasswordVisible((v) => !v)}
                >
                  {passwordVisible ? 'HIDE' : 'SHOW'}
                </button>
              </div>
            </div>
            {error && <div className="login-error" role="alert">{error}</div>}
            <button type="submit" className="login-btn" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <div className="forgot-password">
            <a href="#forgot">Forgot Password?</a>
          </div>
        </div>
      </div>

      <div className="signup-section">
        <div className="signup-content">
          <h2 className="signup-title">New Here?</h2>
          <p className="signup-subtitle">
            Get exclusive access to cool features and unlimited benefits. Sign up now and start exploring our new world
          </p>
          <button className="signup-btn" onClick={() => onSignup && onSignup()}>Sing Up</button>
        </div>
      </div>
    </div>
  )
}

export default LoginPage


