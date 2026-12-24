import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, Check, CircleAlert, Eye, EyeOff, IdCard, LoaderCircle, Lock, Mail, ShieldCheck, User } from 'lucide-react'
import { campus, courses, departments, passwordRules } from '../data/registerContent'
import { joinSteps } from '../data/homeContent'
import CampusPhotoPanel from '../components/CampusPhotoPanel'

const year = new Date().getFullYear()

// The look of every text box on this page
const inputClass =
  'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-navy-800 focus:bg-white focus:ring-4 focus:ring-navy-800/10'
const iconClass = 'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'

// A red message under a field, shown when Laravel says something is wrong with it
function FieldError({ message }) {
  if (!message) return null
  return <p className="mt-2 text-sm text-red-600">{message}</p>
}

// Register as a new club member. Laravel creates the account and gives it the "Club Member" role.
// How it works: docs/changes/012-react-register-page.md and docs/changes/013-roles-and-permissions.md
function RegisterPage() {
  // Everything the user types. The names match the fields Laravel expects.
  const [form, setForm] = useState({
    registration_number: '',
    fullname: '',
    email: '',
    course: '',
    category: '',
    password: '',
    password_confirmation: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('') // a message for the whole form
  const [errors, setErrors] = useState({}) // a message per field, from Laravel

  useEffect(() => {
    document.title = 'Join the club | MWECAU ICT Club'
  }, [])

  // One function for all text boxes: it uses the box's `name` to know which field to change
  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const passwordsMatch = form.password_confirmation === '' || form.password === form.password_confirmation

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setErrors({})

    // The red "don't match" message is already showing under the box
    if (!passwordsMatch) {
      return
    }

    setIsLoading(true)

    try {
      // 1. Ask Laravel for a security token (the same as on the login page)
      const tokenResponse = await fetch('/auth/csrf-token', { headers: { Accept: 'application/json' } })
      const { token } = await tokenResponse.json()

      // 2. Send the form
      const response = await fetch('/auth/register', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token },
        body: JSON.stringify(form),
      })
      const data = await response.json()

      // 3. Account created and logged in: go to the member area
      if (response.ok) {
        window.location.href = data.redirect
        return
      }

      if (response.status === 422) {
        // Laravel sends a list of messages per field. We show the first one under each field.
        const firstMessages = {}
        for (const field in data.errors) {
          firstMessages[field] = data.errors[field][0]
        }
        setErrors(firstMessages)
        setError('Please check the fields marked in red.')
      } else if (response.status === 429) {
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
      {/* Left: campus photo, with the steps to join under the text */}
      <CampusPhotoPanel campus={campus}>
        <ol className="mt-8 hidden space-y-3 lg:block">
          {joinSteps.map((step, index) => (
            <li key={step.title} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-navy-950/40 p-4 backdrop-blur">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400 font-semibold text-navy-950">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-white">{step.title}</p>
                <p className="text-sm text-blue-100">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </CampusPhotoPanel>

      {/* Right: register form */}
      <section className="flex flex-col px-6 py-8 sm:px-12 lg:min-h-screen lg:px-16 lg:py-10">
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
          <div className="mx-auto w-full max-w-lg">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-navy-500">
              <span className="h-px w-8 bg-gold-400" /> Become a member
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold text-navy-950">Create your account</h1>
            <p className="mt-3 text-slate-500">Use your university registration number. It takes less than two minutes.</p>

            {/* Error message for the whole form */}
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
                  <IdCard size={19} className={iconClass} />
                  <input
                    id="registration_number"
                    name="registration_number"
                    type="text"
                    required
                    autoFocus
                    autoComplete="username"
                    placeholder="Your university registration number"
                    value={form.registration_number}
                    onChange={updateField}
                    className={inputClass}
                  />
                </div>
                <FieldError message={errors.registration_number} />
              </div>

              {/* Full name + email, side by side on bigger screens */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullname" className="mb-2 block text-sm font-medium text-navy-950">
                    Full name
                  </label>
                  <div className="relative">
                    <User size={19} className={iconClass} />
                    <input
                      id="fullname"
                      name="fullname"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="First and last name"
                      value={form.fullname}
                      onChange={updateField}
                      className={inputClass}
                    />
                  </div>
                  <FieldError message={errors.fullname} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-navy-950">
                    Email
                  </label>
                  <div className="relative">
                    <Mail size={19} className={iconClass} />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={updateField}
                      className={inputClass}
                    />
                  </div>
                  <FieldError message={errors.email} />
                </div>
              </div>

              {/* Course: one card per course */}
              <fieldset>
                <legend className="mb-2 block text-sm font-medium text-navy-950">Course</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {courses.map((course) => {
                    const Icon = course.icon
                    const isChosen = form.course === course.value

                    return (
                      <label
                        key={course.value}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm font-medium transition ${
                          isChosen
                            ? 'border-navy-800 bg-navy-800/5 text-navy-950 ring-4 ring-navy-800/10'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="course"
                          value={course.value}
                          required
                          checked={isChosen}
                          onChange={updateField}
                          className="sr-only"
                        />
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition ${
                            isChosen ? 'bg-navy-950 text-gold-400' : 'bg-white text-slate-400 shadow-sm'
                          }`}
                        >
                          <Icon size={20} />
                        </span>
                        <span className="flex-1">{course.value}</span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isChosen ? 'bg-gold-400 text-navy-950' : 'border border-slate-300'
                          }`}
                        >
                          {isChosen && <Check size={13} strokeWidth={3} />}
                        </span>
                      </label>
                    )
                  })}
                </div>
                <FieldError message={errors.course} />
              </fieldset>

              {/* Department: one card per department */}
              <fieldset>
                <legend className="mb-2 block text-sm font-medium text-navy-950">Department</legend>
                <div className="grid grid-cols-3 gap-3">
                  {departments.map((department) => {
                    const Icon = department.icon
                    const isChosen = form.category === department.value

                    return (
                      <label
                        key={department.value}
                        className={`relative flex cursor-pointer flex-col items-center gap-2 rounded-xl border px-2 py-4 text-center text-sm font-medium transition ${
                          isChosen
                            ? 'border-navy-800 bg-navy-800/5 text-navy-950 ring-4 ring-navy-800/10'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="category"
                          value={department.value}
                          required
                          checked={isChosen}
                          onChange={updateField}
                          className="sr-only"
                        />
                        {isChosen && (
                          <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gold-400 text-navy-950">
                            <Check size={13} strokeWidth={3} />
                          </span>
                        )}
                        <Icon size={24} className={isChosen ? 'text-navy-800' : 'text-slate-400'} />
                        {department.label}
                      </label>
                    )
                  })}
                </div>
                <FieldError message={errors.category} />
              </fieldset>

              {/* Password + confirm, side by side on bigger screens */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium text-navy-950">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={19} className={iconClass} />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      placeholder="Create a password"
                      value={form.password}
                      onChange={updateField}
                      className={`${inputClass} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:text-navy-800"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                  <FieldError message={errors.password} />
                </div>
                <div>
                  <label htmlFor="password_confirmation" className="mb-2 block text-sm font-medium text-navy-950">
                    Confirm password
                  </label>
                  <div className="relative">
                    <Lock size={19} className={iconClass} />
                    <input
                      id="password_confirmation"
                      name="password_confirmation"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      placeholder="Type it again"
                      value={form.password_confirmation}
                      onChange={updateField}
                      className={`${inputClass} ${passwordsMatch ? '' : 'border-red-300 focus:border-red-400 focus:ring-red-400/10'}`}
                    />
                  </div>
                  <FieldError message={errors.password_confirmation} />
                  {!passwordsMatch && <p className="mt-2 text-sm text-red-600">The passwords don't match yet.</p>}
                </div>
              </div>

              {/* Password rules: each one turns green when the password meets it */}
              <ul className="grid gap-2 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
                {passwordRules.map((rule) => {
                  const isMet = rule.test(form.password)

                  return (
                    <li key={rule.label} className={`flex items-center gap-2 ${isMet ? 'text-emerald-700' : 'text-slate-500'}`}>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          isMet ? 'bg-emerald-500 text-white' : 'border border-slate-300'
                        }`}
                      >
                        {isMet && <Check size={12} strokeWidth={3} />}
                      </span>
                      {rule.label}
                    </li>
                  )
                })}
              </ul>

              {/* Create account button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-navy-950 py-3.5 font-semibold text-white shadow-lg shadow-navy-950/20 transition hover:bg-navy-800 disabled:cursor-wait disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" /> Creating your account…
                  </>
                ) : (
                  <>
                    Create account <ArrowRight size={19} className="text-gold-400 transition group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400">
                By creating an account you agree to our{' '}
                <Link to="/privacy-policy" className="font-medium text-navy-800 hover:text-navy-500">
                  privacy policy
                </Link>
                .
              </p>
            </form>

            {/* Already a member */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Already a member?{' '}
              <Link to="/login" className="font-semibold text-navy-800 hover:text-navy-500">
                Log in
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom note */}
        <p className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={14} /> Secure sign-up · © {year} MWECAU ICT Club
        </p>
      </section>
    </main>
  )
}

export default RegisterPage
