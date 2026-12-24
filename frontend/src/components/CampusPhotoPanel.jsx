import { MapPin } from 'lucide-react'

// The photo side of the login and register pages.
// `campus` has: photo, photoAlt, place, title, text. Anything inside the tag (children) is shown under the text.
function CampusPhotoPanel({ campus, children }) {
  return (
    <section className="relative h-72 overflow-hidden sm:h-96 lg:sticky lg:top-0 lg:h-screen">
      <img src={campus.photo} alt={campus.photoAlt} className="absolute inset-0 h-full w-full object-cover" />

      {/* Dark navy layers so the white text is easy to read on the photo */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-navy-950/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 to-transparent" />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-10 lg:p-14">
        {/* University name */}
        <div className="flex items-center gap-3">
          <img src="/img/mwecau.png" alt="Mwenge Catholic University logo" className="h-12 w-12 rounded-full bg-white p-0.5 shadow-lg" />
          <div className="leading-tight text-white">
            <p className="font-serif text-lg font-bold">Mwenge Catholic University</p>
            <p className="text-xs uppercase tracking-[0.2em] text-blue-100">ICT Club</p>
          </div>
        </div>

        {/* Welcome text */}
        <div className="max-w-xl">
          <p className="mb-5 hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-blue-50 backdrop-blur sm:inline-flex">
            <MapPin size={15} className="text-gold-400" /> {campus.place}
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{campus.title}</h2>
          <p className="mt-4 hidden max-w-md leading-relaxed text-blue-100 lg:block">{campus.text}</p>

          {children}
        </div>
      </div>
    </section>
  )
}

export default CampusPhotoPanel
