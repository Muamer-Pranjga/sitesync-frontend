import { useState } from 'react'
import axios from 'axios'

const API = 'https://sitesync-wrjy.onrender.com'

function Login({ setToken }) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async () => {
    try {
      const response = await axios.post(`${API}/login`, new URLSearchParams({
        username,
        password
      }))
      setToken(response.data.access_token)
    } catch (err) {
      setError('Invalid credentials')
    }
  }

  const handleRegister = async () => {
    try {
      await axios.post(`${API}/register`, { username, email, password })
      handleLogin()
    } catch (err) {
      setError('Registration failed')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px' }}>
      <h1>SiteSync</h1>
      <h2>{isRegistering ? 'Register' : 'Login'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
      />
      {isRegistering && (
        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
        />
      )}
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
      />
      <button onClick={isRegistering ? handleRegister : handleLogin}
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}>
        {isRegistering ? 'Register' : 'Login'}
      </button>
      <button onClick={() => setIsRegistering(!isRegistering)}
        style={{ width: '100%', padding: '10px' }}>
        {isRegistering ? 'Already have an account? Login' : 'No account? Register'}
      </button>
    </div>
  )
}

export default Login