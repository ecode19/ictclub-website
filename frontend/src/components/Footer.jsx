import { MapPin, Phone, Globe } from 'lucide-react'
import { Link } from 'react-router'
import { navLinks, contact, motto } from '../data/homeContent'

// Worked out once, when the page loads
const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-navy-950 text-blue-100">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        {/* About the club */}
        <div>
          <div className="flex items-center gap-3">
            <img src="/brand/logo-mark.svg" alt="MWECAU ICT Club logo" className="h-12 w-12" />
            <p className="font-serif text-2xl font-bold text-white">Mwecau ICT Club</p>
          </div>
          <p className="mt-2 italic text-gold-400">"{motto}"</p>
          <p className="mt-4 text-sm leading-relaxed">
            A community of technology enthusiasts at Mwenge Catholic University, learning, building and growing
            together.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 font-serif text-xl font-bold text-white">Quick links</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-gold-400">{link.label}</a>
              </li>
            ))}
            <li><Link to="/contact" className="hover:text-gold-400">Contact us</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-gold-400">Privacy policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-serif text-xl font-bold text-white">Get in touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-gold-400" /> {contact.address}</li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-gold-400" /> {contact.phone}</li>
            <li className="flex gap-3">
              <Globe size={18} className="shrink-0 text-gold-400" />
              <a href={contact.website} className="hover:text-gold-400">mwecauictclub.ac.tz</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm">
        <p>© {year} Mwecauictclub · Designed and Developed by E &amp; S</p>
      </div>
    </footer>
  )
}

export default Footer
