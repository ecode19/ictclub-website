import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { CalendarDays, ArrowRight, Newspaper } from 'lucide-react'
import { api } from '../lib/api'
import { videoUrl } from '../data/homeContent'
import SectionHeading from './SectionHeading'

// Turns "2024-03-15" into "15 March 2024"
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function NewsAndVideo() {
  const [events, setEvents] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Load the events from Laravel once, when the section first shows
  useEffect(() => {
    api('/events')
      .then((data) => setEvents(data))
      .catch(() => setEvents([]))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <section id="news" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="Stay updated" title="News and Feeds" subtitle="Watch our story and catch up on the latest club events." />

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Video */}
          <div className="lg:col-span-2">
            <div className="aspect-video overflow-hidden rounded-3xl shadow-2xl ring-4 ring-white">
              <iframe
                className="h-full w-full"
                src={videoUrl}
                title="MWECAU ICT Club video"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          {/* Events list */}
          <div className="flex max-h-[480px] flex-col rounded-3xl bg-white p-6 shadow-lg">
            <h3 className="mb-4 flex items-center gap-2 font-serif text-2xl font-bold text-navy-950">
              <Newspaper size={22} className="text-gold-500" /> Latest events
            </h3>

            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {isLoading && <p className="text-slate-500">Loading events…</p>}

              {!isLoading && events.length === 0 && (
                <p className="text-slate-500">No events yet. Check back soon!</p>
              )}

              {events.map((event) => (
                <article key={event.id} className="rounded-2xl border border-slate-200 p-4 transition hover:border-gold-400">
                  {event.image && (
                    <img src={event.image} alt={event.name} className="mb-3 h-32 w-full rounded-xl object-cover" />
                  )}
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <CalendarDays size={14} /> {formatDate(event.date)}
                  </p>
                  <h4 className="mt-1 font-semibold uppercase text-navy-950">{event.name}</h4>
                  <p className="mt-1 line-clamp-3 text-sm text-slate-600">{event.description}</p>
                  <Link
                    to={`/events/${event.id}`}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 hover:text-gold-500"
                  >
                    Read more <ArrowRight size={14} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsAndVideo
