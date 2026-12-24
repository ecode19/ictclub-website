import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, CircleAlert, Eye, EyeOff, IdCard, LoaderCircle, Lock, ShieldCheck } from 'lucide-react'
import { campus, motto } from '../data/loginContent'
import CampusPhotoPanel from '../components/CampusPhotoPanel'

const year = new Date().getFullYear()

// Login for members and department admins.
// Left: a photo of the Mwenge Catholic University campus. Right: the login form.
// How the login itself works: docs/changes/011-react-login-page.md
function LoginPage() {
  // What the user typed
  const [registrationNumber, setRegistrationNumber] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  // Page state
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Login | MWECAU ICT Club'
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // 1. Ask Laravel for a security token. Laravel only accepts the form together with it.
      const tokenResponse = await fetch('/auth/csrf-token', { headers: { Accept: 'application/json' } })
      const { token } = await tokenResponse.json()

      // 2. Send the registration number and password
      const response = await fetch('/auth/login', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token },
        body: JSON.stringify({ registration_number: registrationNumber, password: password, remember: remember }),
      })
      const data = await response.json()

      // 3. Go to the user's dashboard, or show what went wrong
      if (response.ok) {
        // Every dashboard is on this React site, for example /admin
        window.location.href = data.redirect
        return
      }

      if (response.status === 429) {
        setError('Too many tries. Please wait a minute and try again.')
      } else {
        setError(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('We could not reach the server. Check your connection and try again.')
    }

    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[1.15fr_1fr]">
      {/* Left: campus photo, with the club motto under the text */}
      <CampusPhotoPanel campus={campus}>
        <div className="mt-8 hidden gap-3 lg:flex">
          {motto.map((word) => (
            <span key={word} className="rounded-full border border-gold-400/40 bg-navy-950/40 px-4 py-1.5 text-sm font-medium text-gold-400 backdrop-blur">
              {word}
            </span>
          ))}
        </div>
      </CampusPhotoPanel>

      {/* Right: login form */}
      <section className="flex min-h-[calc(100vh-18rem)] flex-col px-6 py-8 sm:px-12 lg:min-h-screen lg:px-16 lg:py-10">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/brand/logo-mark.svg" alt="MWECAU ICT Club logo" className="h-10 w-10" />
            <span className="font-serif text-lg font-bold text-navy-950">Mwecau ICT Club</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-navy-800">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to website</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center py-12">
          <div className="mx-auto w-full max-w-md">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-navy-500">
              <span className="h-px w-8 bg-gold-400" /> Members & admins
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold text-navy-950">Welcome back</h1>
            <p className="mt-3 text-slate-500">Log in with your registration number to open your dashboard.</p>

            {/* Error message */}
            {error && (
              <div role="alert" className="mt-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <CircleAlert size={18} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Registration number */}
              <div>
                <label htmlFor="registration_number" className="mb-2 block text-sm font-medium text-navy-950">
                  Registration number
                </label>
                <div className="relative">
                  <IdCard size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="registration_number"
                    type="text"
                    required
                    autoFocus
                    autoComplete="username"
                    placeholder="Your registration number"
                    value={registrationNumber}
                    onChange={(event) => setRegistrationNumber(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-navy-800 focus:bg-white focus:ring-4 focus:ring-navy-800/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-navy-950">
                  Password
                </label>
                <div className="relative">
                  <Lock size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    placeholder="Your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-navy-800 focus:bg-white focus:ring-4 focus:ring-navy-800/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:text-navy-800"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Remember me + forgot password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-navy-800"
                  />
                  Remember me
                </label>
                <Link to="/forgot-password" className="font-medium text-navy-800 hover:text-navy-500">
                  Forgot password?
                </Link>
              </div>

              {/* Login button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-navy-950 py-3.5 font-semibold text-white shadow-lg shadow-navy-950/20 transition hover:bg-navy-800 disabled:cursor-wait disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" /> Logging in…
                  </>
                ) : (
                  <>
                    Log in <ArrowRight size={19} className="text-gold-400 transition group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Not a member yet */}
            <div className="mt-10 flex items-center gap-4 text-sm text-slate-400">
              <span className="h-px flex-1 bg-slate-200" /> New to the club? <span className="h-px flex-1 bg-slate-200" />
            </div>
            <Link
              to="/register"
              className="mt-5 flex w-full items-center justify-center rounded-xl border border-slate-200 py-3.5 font-semibold text-navy-950 transition hover:border-gold-400 hover:bg-gold-400/10"
            >
              Become a member
            </Link>
          </div>
        </div>

        {/* Bottom note */}
        <p className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={14} /> Secure login · © {year} MWECAU ICT Club
        </p>
      </section>
    </main>
  )
}

export default LoginPage
