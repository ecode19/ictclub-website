import { useEffect } from 'react'
import { Link } from 'react-router'
import { Hammer } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Shown for website pages that are not rebuilt in React yet, for example "Contact us".
// The texts for each page are in src/data/comingSoonPages.js (docs/changes/018-no-links-to-blade.md)
function ComingSoonPage({ page }) {
  useEffect(() => {
    document.title = `${page.title} | MWECAU ICT Club`
  }, [page])

  return (
    <>
      <Navbar />
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-950 text-gold-400">
          <Hammer size={28} />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-bold text-navy-950">{page.title}</h1>
        <p className="mt-3 max-w-md text-slate-600">{page.text}</p>
        <Link to="/" className="mt-8 rounded-full bg-navy-800 px-6 py-3 font-semibold text-white hover:bg-navy-950">
          Back to the homepage
        </Link>
      </main>
      <Footer />
    </>
  )
}

export default ComingSoonPage
