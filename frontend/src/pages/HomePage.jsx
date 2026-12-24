import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Departments from '../components/Departments'
import Projects from '../components/Projects'
import Membership from '../components/Membership'
import NewsAndVideo from '../components/NewsAndVideo'
import Team from '../components/Team'
import Partners from '../components/Partners'
import CallToAction from '../components/CallToAction'
import Footer from '../components/Footer'

// The homepage is just the sections, one after another.
function HomePage() {
  const location = useLocation()

  // When coming from another page (e.g. "All departments" → /#departments):
  // put the homepage title back, and scroll to the section named after the # (or to the top)
  useEffect(() => {
    document.title = 'Home - Your Hub for ICT in Tanzania Universities | MWECAU ICT Club'

    const section = location.hash ? document.querySelector(location.hash) : null
    // "instant": arriving from another page should jump straight there (a smooth scroll can get
    // interrupted while the sections are still loading their data)
    if (section) {
      section.scrollIntoView({ behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Departments />
        <Projects />
        <Membership />
        <NewsAndVideo />
        <CallToAction />
        <Team />
        <Partners />
      </main>
      <Footer />
    </>
  )
}

export default HomePage
