import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const API_BASE = import.meta.env.DEV ? '' : (import.meta.env.VITE_API_URL || 'http://localhost:3000')

const ERROR_MESSAGES: Record<string, string> = {
  oauth_failed: 'Google login mislykkedes. Prøv igen.',
  no_user: 'Kunne ikke oprette bruger.',
}

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login } = useAuth()

  useEffect(() => {
    const urlError = searchParams.get('error')
    const token = searchParams.get('token')
    const userParam = searchParams.get('user')

    if (urlError) {
      setError(ERROR_MESSAGES[urlError] ?? 'Der opstod en fejl ved login.')
      return
    }
    if (!token || !userParam) return

    try {
      const user = JSON.parse(decodeURIComponent(userParam))
      login(user, token)
      navigate('/', { replace: true })
    } catch {
      setError('Ugyldig login-data.')
    }
  }, [searchParams, navigate, login])

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      if (!response.ok) {
        setError('Forkert brugernavn eller adgangskode.')
        return
      }
      const data = await response.json()
      login(
        {
          id: data.user.id,
          firstname: data.user.firstname,
          lastname: data.user.lastname,
          email: data.user.email,
        },
        data.access_token
      )
      navigate('/', { replace: true })
    } catch {
      setError("Kunne ikke forbinde til API'et.")
    }
  }

  function handleGoogleLogin() {
    window.location.href = `${API_BASE}/auth/google`
  }

  return (
    <section className="px-6 sm:px-8 lg:px-10 py-8" aria-labelledby="login-heading">
      <h1 id="login-heading" className="text-2xl font-bold text-text mb-8">Login</h1>

      {error && (
        <div
          role="alert"
          className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="max-w-md space-y-5">
        <div>
          <label htmlFor="username" className="block text-label mb-2 font-sans text-sm">
            Brugernavn: <span className="text-login-star">*</span>
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-input border border-line rounded-md px-4 py-2.5 text-label focus:outline-none focus:ring-1 focus:ring-line focus:border-line"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-label mb-2 font-sans text-sm">
            Password: <span className="text-login-star">*</span>
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-input border border-line rounded-md px-4 py-2.5 text-label focus:outline-none focus:ring-1 focus:ring-line focus:border-line"
          />
        </div>

        <button
          type="submit"
          className="w-full px-8 py-2.5 bg-line text-button-text font-medium rounded-md border border-button-border hover:opacity-90 transition-opacity"
        >
          Login
        </button>

        <div className="flex items-center gap-2 my-6">
          <span className="flex-1 border-t border-line" />
          <span className="px-2 text-sm text-label">eller</span>
          <span className="flex-1 border-t border-line" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 px-8 py-2.5 bg-white text-label font-medium rounded-md border border-line hover:bg-gray-50 transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Login med Google
        </button>
      </form>
    </section>
  )
}
