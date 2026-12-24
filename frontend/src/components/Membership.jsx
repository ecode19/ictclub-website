import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { membershipTypes, joinSteps } from '../data/homeContent'
import SectionHeading from './SectionHeading'

function Membership() {
  return (
    <section id="membership" className="bg-gradient-to-b from-navy-950 to-navy-900 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          light
          label="Become a member"
          title="Our Membership Categories"
          subtitle="There is a place for everyone who loves technology."
        />

        {/* Membership types */}
        <div className="grid gap-6 md:grid-cols-3">
          {membershipTypes.map((type) => (
            <div
              key={type.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center transition hover:border-gold-400/60 hover:bg-white/10"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/50 text-gold-400">
                <type.icon size={30} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">{type.name}</h3>
              <p className="mt-3 text-blue-100">{type.text}</p>
            </div>
          ))}
        </div>

        {/* How to join, in 3 steps */}
        <h3 className="mb-10 mt-24 text-center font-serif text-3xl font-bold text-white">How to join in 3 steps</h3>
        <div className="grid gap-8 md:grid-cols-3">
          {joinSteps.map((step, index) => (
            <div key={step.title} className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-400 font-serif text-xl font-bold text-navy-950">
                {index + 1}
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-lg font-semibold text-white">
                  <step.icon size={18} className="text-gold-400" /> {step.title}
                </h4>
                <p className="mt-1 text-blue-100">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-lg font-semibold text-navy-950 transition hover:bg-gold-500"
          >
            Join Our Community <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Membership
