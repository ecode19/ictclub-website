import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import {
  Building2,
  CalendarDays,
  CircleAlert,
  FolderKanban,
  ImageIcon,
  LoaderCircle,
  UserCheck,
  UserPlus,
  Users,
  UserX,
} from 'lucide-react'
import AdminStatCard from '../../components/admin/AdminStatCard'

// Buttons in the "Quick actions" box
const quickActions = [
  { label: 'Add a member', path: '/admin/members/new', icon: UserPlus },
  { label: 'Post an event', path: '/admin/events', icon: CalendarDays },
  { label: 'Add a project', path: '/admin/projects', icon: FolderKanban },
  { label: 'Change the hero image', path: '/admin/settings', icon: ImageIcon },
]

// "Good morning" / "Good afternoon" / "Good evening", by the time of day
function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

// "2026-12-24" -> "24 Dec 2026"
function niceDate(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

// The first page of the admin panel: numbers, members per department, newest members, next events.
// The data comes from Laravel: GET /admin-api/dashboard (docs/changes/015-react-admin-dashboard.md)
function AdminDashboardPage() {
  const user = useOutletContext()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Dashboard | Admin | MWECAU ICT Club'

    fetch('/admin-api/dashboard', { headers: { Accept: 'application/json' } })
      .then((response) => {
        // Not logged in, or a role without access: show the error below
        if (!response.ok) throw new Error('Not allowed')
        return response.json()
      })
      .then((json) => setData(json))
      .catch(() => setError('We could not load the dashboard. Please refresh the page.'))
  }, [])

  if (error) {
    return (
      <p className="flex items-center gap-2 rounded-2xl bg-red-50 p-5 text-red-700">
        <CircleAlert size={18} /> {error}
      </p>
    )
  }

  if (!data) {
    return (
      <div className="flex justify-center py-20">
        <LoaderCircle className="animate-spin text-navy-800" size={32} />
      </div>
    )
  }

  const stats = data.stats

  // Share of members who paid, for the gold bar in the banner
  const paidPercent = stats.members > 0 ? Math.round((stats.active / stats.members) * 100) : 0

  // The biggest department is the full bar; the others are measured against it
  let biggest = 1
  for (const department of data.departments) {
    if (department.members > biggest) {
      biggest = department.members
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 p-8 text-white shadow-xl">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-400/10 blur-2xl" />
        <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-blue-400/10 blur-2xl" />

        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-gold-400">{greeting()},</p>
            <h2 className="mt-1 font-serif text-3xl font-bold md:text-4xl">{user.fullname}</h2>
            <p className="mt-2 max-w-md text-blue-100/80">Here is how the club is doing today.</p>
          </div>

          <div className="w-full max-w-xs rounded-2xl bg-white/10 p-5 backdrop-blur">
            <div className="flex items-baseline justify-between">
              <p className="text-sm text-blue-100">Membership fees paid</p>
              <p className="font-serif text-2xl font-bold text-gold-400">{paidPercent}%</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gold-400" style={{ width: `${paidPercent}%` }} />
            </div>
            <p className="mt-2 text-xs text-blue-100/70">
              {stats.active} of {stats.members} members are active
            </p>
          </div>
        </div>
      </section>

      {/* The numbers */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard label="Members" value={stats.members} icon={Users} to="/admin/members" />
        <AdminStatCard label="Active members" value={stats.active} icon={UserCheck} to="/admin/members" note="Paid this year's fee" />
        <AdminStatCard label="Inactive members" value={stats.inactive} icon={UserX} to="/admin/members" note="Not paid yet" />
        <AdminStatCard
          label="Departments"
          value={stats.departments}
          icon={Building2}
          to="/admin/departments"
          note={`${stats.projects} projects, ${stats.events} events`}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Members per department */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h3 className="font-serif text-lg font-bold text-navy-950">Members per department</h3>
          <ul className="mt-5 space-y-4">
            {data.departments.map((department) => (
              <li key={department.name}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{department.name}</span>
                  <span className="font-semibold text-navy-950">{department.members}</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-navy-800 to-navy-500"
                    style={{ width: `${(department.members / biggest) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Quick actions */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy-950">Quick actions</h3>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.path}
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 p-4 text-center text-sm font-medium text-slate-700 transition hover:border-gold-400 hover:bg-gold-400/5 hover:text-navy-950"
              >
                <action.icon size={22} className="text-navy-800" />
                {action.label}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Newest members */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-navy-950">Newest members</h3>
            <Link to="/admin/members" className="text-sm font-medium text-navy-800 hover:text-gold-500">
              See all
            </Link>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                  <th className="py-3 font-medium">Name</th>
                  <th className="py-3 font-medium">Reg. number</th>
                  <th className="py-3 font-medium">Course</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody>
                {data.newest_members.map((member) => (
                  <tr key={member.id} className="border-b border-slate-50 last:border-0">
                    <td className="py-3 font-medium text-navy-950">{member.fullname}</td>
                    <td className="py-3 text-slate-500">{member.registration_number}</td>
                    <td className="py-3 text-slate-500">{member.course}</td>
                    <td className="py-3">
                      {member.payment_status === 'active' ? (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">Active</span>
                      ) : (
                        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">Inactive</span>
                      )}
                    </td>
                    <td className="py-3 text-slate-500">{member.joined ? niceDate(member.joined) : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Upcoming events */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy-950">Upcoming events</h3>

          {data.upcoming_events.length === 0 && (
            <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-6 text-center">
              <CalendarDays size={26} className="mx-auto text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">No events coming up.</p>
              <Link to="/admin/events" className="mt-3 inline-block text-sm font-semibold text-navy-800 hover:text-gold-500">
                Post an event
              </Link>
            </div>
          )}

          <ul className="mt-5 space-y-3">
            {data.upcoming_events.map((event) => (
              <li key={event.id} className="flex items-center gap-4 rounded-xl bg-slate-50 p-3">
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-navy-950 leading-none text-white">
                  <span className="text-lg font-bold">{new Date(event.date).getDate()}</span>
                  <span className="text-[10px] uppercase text-gold-400">
                    {new Date(event.date).toLocaleDateString('en-GB', { month: 'short' })}
                  </span>
                </div>
                <p className="text-sm font-medium text-navy-950">{event.name}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default AdminDashboardPage
