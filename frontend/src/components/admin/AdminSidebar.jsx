import { NavLink } from 'react-router'
import { LogOut, X } from 'lucide-react'
import { adminMenu } from '../../data/adminMenu'

// The first letters of a name, for the round picture: "Erick Manyasi" -> "EM"
function initials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// The dark menu on the left of every admin page.
// On phones it slides in when isOpen is true, and onClose hides it again.
function AdminSidebar({ user, isOpen, onClose, onLogout }) {
  return (
    <>
      {/* Dark background behind the menu on phones. Clicking it closes the menu. */}
      {isOpen && <div onClick={onClose} className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm lg:hidden" />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-blue-100 transition-transform duration-300 lg:translate-x-0 lg:shadow-2xl ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* A soft gold glow at the top, only for looks */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-gold-400/10 blur-3xl" />

        {/* Logo */}
        <div className="relative flex items-center justify-between px-6 py-6">
          <a href="/" className="flex items-center gap-3">
            <img src="/brand/logo-mark.svg" alt="MWECAU ICT Club logo" className="h-10 w-10" />
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold text-white">ICT Club</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Admin panel</p>
            </div>
          </a>
          <button onClick={onClose} className="rounded-lg p-1 text-blue-200 hover:bg-white/10 lg:hidden" aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <div className="mx-6 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

        {/* Menu groups */}
        <nav className="sidebar-scroll relative flex-1 overflow-y-auto px-4 py-5">
          {adminMenu.map((group) => (
            <div key={group.title} className="mb-5">
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-500">{group.title}</p>

              <ul className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      end
                      onClick={onClose}
                      className={({ isActive }) =>
                        isActive
                          ? 'group flex items-center gap-3 rounded-xl bg-gradient-to-r from-gold-400/20 to-gold-400/0 px-3 py-2 text-sm font-semibold text-white ring-1 ring-gold-400/30'
                          : 'group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-blue-100/80 transition hover:bg-white/5 hover:text-white'
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={
                              isActive
                                ? 'flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400 text-navy-950 shadow-lg shadow-gold-400/20'
                                : 'flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-blue-200 transition group-hover:bg-white/10 group-hover:text-gold-400'
                            }
                          >
                            <link.icon size={17} />
                          </span>
                          {link.label}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Who is logged in, and the logout button */}
        <div className="relative border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 text-sm font-bold text-navy-950">
              {user ? initials(user.fullname) : '..'}
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold text-white">{user ? user.fullname : 'Loading...'}</p>
              <p className="truncate text-xs text-gold-400">{user ? user.role_label : ''}</p>
            </div>
            <button
              onClick={onLogout}
              className="rounded-lg p-2 text-blue-200 transition hover:bg-red-500/20 hover:text-red-300"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default AdminSidebar
