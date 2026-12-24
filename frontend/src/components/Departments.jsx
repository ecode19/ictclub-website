import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { api } from '../lib/api'
import DepartmentIcon from './DepartmentIcon'
import SectionHeading from './SectionHeading'

function Departments() {
  // The departments from Laravel (admins edit them at Admin → Departments → Website)
  const [departments, setDepartments] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Load them once
  useEffect(() => {
    api('/departments')
      .then((data) => setDepartments(data))
      .catch(() => setDepartments([]))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <section id="departments" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          label="What we do"
          title="Our Departments"
          subtitle="Focused areas to grow in. Pick the one that excites you most, or try them all."
        />

        {isLoading && <p className="text-center text-slate-500">Loading departments…</p>}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((department) => (
            // The whole card is a link to the department's page
            <Link
              key={department.id}
              to={`/departments/${department.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-gold-400 hover:shadow-2xl"
            >
              {/* Picture (or a plain navy panel with the icon if there's no picture yet) */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy-950 to-navy-800">
                {department.image ? (
                  <img
                    src={department.image}
                    alt={department.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gold-400">
                    <DepartmentIcon name={department.name} size={56} strokeWidth={1.5} />
                  </div>
                )}
              </div>

              {/* Text */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-navy-950">
                    <DepartmentIcon name={department.name} size={20} />
                  </span>
                  <h3 className="font-serif text-2xl font-bold leading-tight text-navy-950">{department.name}</h3>
                </div>
                <p className="flex-1 text-slate-600">{department.tagline}</p>
                <p className="mt-5 inline-flex items-center gap-2 font-semibold text-navy-800 group-hover:text-gold-500">
                  Explore department
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Departments
