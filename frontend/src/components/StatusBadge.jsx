import { CheckCircle2 } from 'lucide-react'

// Small badge that shows if a project is still running or finished
function StatusBadge({ status }) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold text-navy-950">
        <CheckCircle2 size={14} /> Completed
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-700">
      {/* Pulsing green dot = work in progress */}
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      Ongoing
    </span>
  )
}

export default StatusBadge
