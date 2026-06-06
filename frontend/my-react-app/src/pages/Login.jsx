import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const handleLogin = async (e) => {
  e.preventDefault()
  setError('')
  setLoading(true)

  try {
    const response = await axios.post(
      'http://localhost:8000/api/token/',
      {
        username: email, // change to username field if needed
        password: password,
      }
    )

    const { access, refresh } = response.data

    localStorage.setItem('access_token', access)
    localStorage.setItem('refresh_token', refresh)

    navigate('/dashboard')
  } catch (error) {
    if (error.response) {
      setError(error.response.data.detail || 'Invalid credentials')
    } else {
      setError('Server unavailable')
    }
  } finally {
    setLoading(false)
  }
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

  try {
  if (!email || !password) {
    setError('Please fill in all fields')
    return
  }

  const response = await axios.post(
    'http://localhost:8000/api/token/',
    {
      username: email, // use username field from Django
      password: password,
    }
  )

  const { access, refresh } = response.data

  localStorage.setItem('access_token', access)
  localStorage.setItem('refresh_token', refresh)
  localStorage.setItem('user_email', email)

  navigate('/dashboard')
} catch (err) {
  if (err.response) {
    setError(err.response.data.detail || 'Invalid credentials')
  } else {
    setError('Unable to connect to server')
  }
} finally {
  setLoading(false)
}
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Sign In</h1>
        <p className="text-gray-600 text-center mb-8">Welcome back to Library Management System</p>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{' '}
          <a href="/register" className="text-blue-600 font-semibold hover:underline">
            Sign up
          </a>
        </p>

        {/* Demo credentials hint */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-gray-700 border border-blue-200">
          <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-sm text-gray-700 border border-yellow-200">
  <p className="font-semibold mb-2">Development Account</p>
  <p>Username: { localStorage.getItem('user_email')}</p>
  
</div>
        </div>
      </div>
    </div>
  )
}
