import { Code2, ShieldCheck, Network, Palette } from 'lucide-react'

// The four departments, placed on the ring around the club logo.
// "position" is plain Tailwind classes: each item sits on the ring (top, right, bottom, left),
// and the translate classes centre it exactly on that point.
const orbitItems = [
  { icon: Code2, label: 'Programming', position: 'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2' },
  { icon: ShieldCheck, label: 'Cyber Security', position: 'left-full top-1/2 -translate-x-1/2 -translate-y-1/2' },
  { icon: Network, label: 'Networking', position: 'left-1/2 top-full -translate-x-1/2 -translate-y-1/2' },
  { icon: Palette, label: 'Graphics Design', position: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2' },
]

// A designed illustration for the hero section, made only with HTML + Tailwind (no photo).
// It shows when the admin hasn't uploaded a hero image. See docs/changes/002-admin-hero-image.md
function HeroVisual() {
  return (
    <div className="relative h-[460px] overflow-hidden rounded-3xl border border-white/10 bg-navy-950/40 shadow-2xl">
      {/* Faint grid lines in the background, like graph paper */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Soft gold glow behind the logo */}
      <div className="absolute left-1/2 top-[46%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/15 blur-3xl" />

      {/* The orbit: a 300px square, centred, holding the rings, logo and departments */}
      <div className="absolute left-1/2 top-[46%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2">
        {/* Rings */}
        <div className="absolute inset-0 rounded-full border border-dashed border-gold-400/50" />
        <div className="absolute inset-12 rounded-full border border-white/15" />

        {/* Club logo in the middle */}
        <img
          src="/brand/logo-badge.svg"
          alt="MWECAU ICT Club logo"
          className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_40px_rgba(248,212,8,0.35)]"
        />

        {/* Departments on the ring: icon on top, name underneath */}
        {orbitItems.map((item) => (
          <div key={item.label} className={`absolute flex flex-col items-center gap-1.5 ${item.position}`}>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400 text-navy-950 shadow-lg shadow-gold-400/20">
              <item.icon size={22} />
            </span>
            <span className="whitespace-nowrap rounded-full bg-navy-950/80 px-2.5 py-0.5 text-xs font-medium text-white">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Motto along the bottom */}
      <p className="absolute inset-x-0 bottom-6 text-center font-serif text-lg italic tracking-wide text-gold-400">
        Inspire · Innovate · Integrate
      </p>
    </div>
  )
}

export default HeroVisual
