// A small reusable heading: a gold label, a big title and an optional subtitle.
function SectionHeading({ label, title, subtitle, light = false }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">{label}</p>
      <h2 className={`font-serif text-4xl font-bold md:text-5xl ${light ? 'text-white' : 'text-navy-950'}`}>
        {title}
      </h2>
      <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gold-400" />
      {subtitle && (
        <p className={`mt-5 text-lg ${light ? 'text-blue-100' : 'text-slate-600'}`}>{subtitle}</p>
      )}
    </div>
  )
}

export default SectionHeading
