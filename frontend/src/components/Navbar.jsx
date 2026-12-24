import { useState } from 'react'
import { Link } from 'react-router'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/homeContent'

function Navbar() {
  // true when the mobile menu is open
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <img src="/brand/logo-mark.svg" alt="MWECAU ICT Club logo" className="h-11 w-11" />
          <div className="leading-tight">
            <p className="font-serif text-xl font-bold text-white">Mwecau ICT Club</p>
            <p className="text-xs italic text-gold-400">Inspire, Innovate, Integrate</p>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="text-sm font-medium text-blue-100 transition hover:text-gold-400">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-white hover:text-gold-400">
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-gold-400 px-5 py-2 text-sm font-semibold text-navy-950 transition hover:bg-gold-500"
          >
            Join the Club
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white lg:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-white/10 px-6 pb-6 lg:hidden">
          <ul className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-3 py-2 text-blue-100 hover:bg-white/10 hover:text-gold-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            <Link to="/login" className="flex-1 rounded-full border border-white/30 py-2 text-center text-white">
              Login
            </Link>
            <Link to="/register" className="flex-1 rounded-full bg-gold-400 py-2 text-center font-semibold text-navy-950">
              Join the Club
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
