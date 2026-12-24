import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

// One number on the admin dashboard, for example "11 Members".
// The whole card is a link to the page with more details.
function AdminStatCard({ label, value, icon: Icon, to, note }) {
  return (
    <Link
      to={to}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-400/60 hover:shadow-lg"
    >
      {/* Soft gold circle in the corner, only for looks */}
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold-400/10 transition group-hover:bg-gold-400/20" />

      <div className="relative flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-950 text-gold-400">
          <Icon size={20} />
        </span>
        <ArrowUpRight size={18} className="text-slate-300 transition group-hover:text-navy-800" />
      </div>

      <p className="relative mt-5 font-serif text-4xl font-bold text-navy-950">{value}</p>
      <p className="relative mt-1 text-sm font-medium text-slate-500">{label}</p>
      {note && <p className="relative mt-3 text-xs text-slate-400">{note}</p>}
    </Link>
  )
}

export default AdminStatCard
