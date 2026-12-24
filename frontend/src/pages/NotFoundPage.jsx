import { Link } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Shown for an address that doesn't exist
function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-serif text-7xl font-bold text-gold-400">404</p>
        <h1 className="mt-4 font-serif text-3xl font-bold text-navy-950">We couldn't find that page</h1>
        <p className="mt-3 text-slate-600">It may have moved, or the address may be wrong.</p>
        <Link to="/" className="mt-8 rounded-full bg-navy-800 px-6 py-3 font-semibold text-white hover:bg-navy-950">
          Back to the homepage
        </Link>
      </main>
      <Footer />
    </>
  )
}

export default NotFoundPage
