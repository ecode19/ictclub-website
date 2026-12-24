import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { ExternalLink, LoaderCircle, Menu } from 'lucide-react'
import { adminMenu } from '../../data/adminMenu'
import AdminSidebar from './AdminSidebar'

// Find the menu link for the page we are on, to show its name in the top bar
function findLink(path) {
  for (const group of adminMenu) {
    for (const link of group.links) {
      if (link.path === path) {
        return link
      }
    }
  }
  return null
}

// The frame around every admin page: the sidebar on the left, a top bar, and the page itself (<Outlet />).
// It also checks who is logged in. Nobody logged in -> go to the login page.
function AdminLayout() {
  const [user, setUser] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const currentLink = findLink(location.pathname)

  // Ask Laravel who is logged in, once, when the admin area opens
  useEffect(() => {
    fetch('/auth/me', { headers: { Accept: 'application/json' } })
      .then((response) => {
        if (response.status === 401) {
          navigate('/login')
          return null
        }
        return response.json()
      })
      .then((data) => {
        if (data) {
          setUser(data)
        }
      })
  }, [navigate])

  async function handleLogout() {
    // Laravel only accepts the logout together with a security token
    const tokenResponse = await fetch('/auth/csrf-token', { headers: { Accept: 'application/json' } })
    const { token } = await tokenResponse.json()

    await fetch('/auth/logout', {
      method: 'POST',
      headers: { Accept: 'application/json', 'X-CSRF-TOKEN': token },
    })
    navigate('/login')
  }

  // While we wait for Laravel
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <LoaderCircle className="animate-spin text-navy-800" size={32} />
      </div>
    )
  }

  // Only these roles use the admin panel. Department admins and members have their own dashboard.
  const adminRoles = ['super-admin', 'supervisor', 'treasurer']
  if (!adminRoles.includes(user.role)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center">
        <div>
          <p className="font-serif text-2xl font-bold text-navy-950">This area is for club admins</p>
          <p className="mt-2 text-slate-500">Your account is a {user.role_label} account.</p>
          <Link to="/dashboard" className="mt-6 inline-block rounded-full bg-navy-800 px-6 py-3 font-semibold text-white hover:bg-navy-950">
            Go to your dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminSidebar user={user} isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onLogout={handleLogout} />

      {/* Everything right of the sidebar. On big screens the sidebar is always there, so leave room for it. */}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="rounded-lg p-2 text-navy-950 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Admin panel</p>
              <h1 className="font-serif text-xl font-bold text-navy-950">{currentLink ? currentLink.label : 'Admin'}</h1>
            </div>
          </div>

          <a
            href="/"
            className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-navy-800 transition hover:border-gold-400 hover:text-navy-950 sm:flex"
          >
            View website <ExternalLink size={15} />
          </a>
        </header>

        <main className="p-6">
          {/* The page. It can read the logged-in user with useOutletContext() */}
          <Outlet context={user} />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
