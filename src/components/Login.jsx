import { useState } from 'react'
import axios from 'axios'

const API = 'https://sitesync-wrjy.onrender.com'

function Login({ setToken }) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.post(`${API}/login`, new URLSearchParams({ username, password }))
      setToken(response.data.access_token)
    } catch (err) {
      setError('Invalid credentials')
    }
    setLoading(false)
  }

  const handleRegister = async () => {
    setLoading(true)
    setError('')
    try {
      await axios.post(`${API}/register`, { username, email, password })
      await handleLogin()
    } catch (err) {
      setError('Registration failed')
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'repeating-linear-gradient(45deg, #0a0a0a, #0a0a0a 10px, #0d0d0d 10px, #0d0d0d 20px)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: '#111111',
        border: '1px solid #2a2a2a',
        padding: '48px',
      }}>
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: '0.7rem',
            color: '#f97316',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginBottom: '8px'
          }}>
            Field Management System
          </div>
          <h1 style={{ fontSize: '4rem', lineHeight: 1, color: '#e5e5e5' }}>
            SITE<span style={{ color: '#f97316' }}>SYNC</span>
          </h1>
        </div>

        <div style={{
          fontFamily: 'IBM Plex Mono, monospace',
          fontSize: '0.75rem',
          color: '#666',
          marginBottom: '24px',
          letterSpacing: '0.1em'
        }}>
          {isRegistering ? '// CREATE ACCOUNT' : '// AUTHENTICATE'}
        </div>

        {error && (
          <div style={{
            background: '#3f0000',
            border: '1px solid #ef4444',
            color: '#ef4444',
            padding: '10px 14px',
            marginBottom: '16px',
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: '0.8rem'
          }}>
            ERROR: {error}
          </div>
        )}

        <input
          placeholder="USERNAME"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ display: 'block', width: '100%', marginBottom: '12px' }}
        />

        {isRegistering && (
          <input
            placeholder="EMAIL"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{ display: 'block', width: '100%', marginBottom: '12px' }}
          />
        )}

        <input
          type="password"
          placeholder="PASSWORD"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ display: 'block', width: '100%', marginBottom: '24px' }}
        />

        <button
          onClick={isRegistering ? handleRegister : handleLogin}
          disabled={loading}
          style={{
            display: 'block',
            width: '100%',
            padding: '14px',
            background: loading ? '#7c3a0e' : '#f97316',
            color: '#0a0a0a',
            fontWeight: '600',
            marginBottom: '12px'
          }}
        >
          {loading ? 'PROCESSING...' : isRegistering ? 'CREATE ACCOUNT' : 'ACCESS SYSTEM'}
        </button>

        <button
          onClick={() => { setIsRegistering(!isRegistering); setError('') }}
          style={{
            display: 'block',
            width: '100%',
            padding: '14px',
            background: 'transparent',
            color: '#666',
            border: '1px solid #2a2a2a'
          }}
        >
          {isRegistering ? 'BACK TO LOGIN' : 'REGISTER NEW ACCOUNT'}
        </button>
      </div>
    </div>
  )
}

export default Login