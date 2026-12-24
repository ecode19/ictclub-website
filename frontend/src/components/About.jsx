import { about, benefits } from '../data/homeContent'
import SectionHeading from './SectionHeading'

function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="About us" title={about.title} subtitle={about.text} />

        {/* Why join: one card per benefit */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                <benefit.icon size={24} />
              </div>
              <h3 className="mb-2 font-serif text-xl font-bold text-navy-950">{benefit.title}</h3>
              <p className="leading-relaxed text-slate-600">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
