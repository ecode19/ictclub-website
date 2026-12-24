import { partners } from '../data/homeContent'

function Partners() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-10 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Our partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12">
          {partners.map((partner) => (
            <img
              key={partner.name}
              src={partner.logo}
              alt={partner.name}
              className="h-20 w-auto rounded-lg object-contain grayscale transition hover:grayscale-0"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Partners
