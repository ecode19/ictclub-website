import { Link } from 'react-router'
import { ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react'
import { callToAction } from '../data/homeContent'

// Big banner that invites visitors to join (or contact us). Text lives in homeContent.js.
function CallToAction() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-800 to-navy-500 px-8 py-16 shadow-2xl md:px-16">
        {/* Decoration: gold glow and the logo mark faded in the corner */}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <img
          src="/brand/logo-mark.svg"
          alt=""
          className="absolute -bottom-16 -right-16 hidden h-72 w-72 opacity-10 md:block"
        />

        <div className="relative max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">{callToAction.label}</p>
          <h2 className="font-serif text-4xl font-bold leading-tight text-white md:text-5xl">{callToAction.title}</h2>
          <p className="mt-5 text-lg text-blue-100">{callToAction.text}</p>

          {/* Short reassuring points */}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {callToAction.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-white">
                <CheckCircle2 size={18} className="text-gold-400" /> {point}
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 font-semibold text-navy-950 shadow-lg shadow-gold-400/20 transition hover:bg-gold-500"
            >
              Become a Member <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <MessageSquare size={18} /> Talk to Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction
