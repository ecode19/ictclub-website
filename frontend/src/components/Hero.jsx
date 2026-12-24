import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { stats } from '../data/homeContent'
import { api } from '../lib/api'
import HeroVisual from './HeroVisual'

function Hero() {
  // The image the admin uploaded (null = none, so we show the built-in illustration)
  const [heroImage, setHeroImage] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Ask Laravel once whether the admin has set a hero image
  useEffect(() => {
    api('/site-settings')
      .then((settings) => setHeroImage(settings.hero_image))
      .catch(() => setHeroImage(null))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-800 to-navy-500">
      {/* Soft background glow */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gold-400/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-navy-500/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-32 pt-20 lg:grid-cols-2 lg:pt-28">
        {/* Left: text */}
        <div>
          <p className="mb-6 inline-block rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-sm font-medium text-gold-400">
            Mwenge Catholic University · Moshi, Tanzania
          </p>
          <h1 className="font-serif text-5xl font-bold leading-tight text-white md:text-6xl">
            An outstanding <span className="italic text-gold-400">tech club</span> in Tanzania universities.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">
            Studying at Mwenge Catholic University is a great way to grow your career. In today's competitive world,
            you need skills that adapt, and our club is where you build them.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3 font-semibold text-navy-950 shadow-lg shadow-gold-400/20 transition hover:bg-gold-500"
            >
              Join Our Community <ArrowRight size={18} />
            </Link>
            <a
              href="#news"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              <PlayCircle size={18} /> Watch our story
            </a>
          </div>
        </div>

        {/* Right: the admin's image if there is one, otherwise the designed illustration */}
        <div className="relative hidden lg:block">
          <div className="absolute -inset-4 rounded-3xl border border-gold-400/30" />
          {isLoading && <div className="h-[460px] rounded-3xl bg-white/5" />}
          {!isLoading && heroImage && (
            <img
              src={heroImage}
              alt="MWECAU ICT Club"
              className="relative h-[460px] w-full rounded-3xl object-cover shadow-2xl"
            />
          )}
          {!isLoading && !heroImage && <HeroVisual />}
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative mx-auto -mt-16 max-w-5xl px-6 pb-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-navy-950/60 px-6 py-6 text-center backdrop-blur">
              <p className="font-serif text-4xl font-bold text-gold-400">{stat.value}</p>
              <p className="mt-1 text-sm text-blue-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
