import { useEffect } from 'react'
import { Hammer } from 'lucide-react'

// Shown for admin pages that are not rebuilt in React yet.
// When a page is rebuilt, give its <Route> in App.jsx the new page instead of this one.
function AdminComingSoonPage({ link }) {
  useEffect(() => {
    document.title = `${link.label} | Admin | MWECAU ICT Club`
  }, [link])

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-950 text-gold-400">
        <link.icon size={30} />
      </div>
      <h2 className="mt-6 font-serif text-2xl font-bold text-navy-950">{link.label}</h2>
      <p className="mt-2 flex items-center justify-center gap-2 text-slate-500">
        <Hammer size={16} /> This page is being rebuilt in the new design.
      </p>
    </div>
  )
}

export default AdminComingSoonPage
