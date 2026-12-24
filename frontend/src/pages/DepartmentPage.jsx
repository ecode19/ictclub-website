import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, CheckCircle2, FolderOpen } from 'lucide-react'
import { api } from '../lib/api'
import DepartmentIcon from '../components/DepartmentIcon'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'
import CallToAction from '../components/CallToAction'
import NotFoundPage from './NotFoundPage'

// The page for one department, e.g. /departments/programming
function DepartmentPage() {
  // "slug" is the last part of the address: "programming", "cyber-security"…
  const { slug } = useParams()

  const [department, setDepartment] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  // Load this department whenever the address changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })

    api(`/departments/${slug}`)
      .then((data) => {
        setDepartment(data)
        setNotFound(false)
        document.title = `${data.name} | MWECAU ICT Club`
      })
      .catch(() => setNotFound(true))
      .finally(() => setIsLoading(false))
  }, [slug])

  if (notFound) {
    return <NotFoundPage />
  }

  if (isLoading || !department) {
    return (
      <>
        <Navbar />
        <p className="py-40 text-center text-slate-500">Loading…</p>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Header with the department picture */}
        <section className="relative overflow-hidden bg-navy-950">
          {department.image && (
            <img src={department.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />

          <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
            <Link to="/#departments" className="mb-8 inline-flex items-center gap-2 text-sm text-blue-100 hover:text-gold-400">
              <ArrowLeft size={16} /> All departments
            </Link>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-400 text-navy-950">
              <DepartmentIcon name={department.name} size={28} />
            </div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Department</p>
            <h1 className="max-w-3xl font-serif text-5xl font-bold text-white md:text-6xl">{department.name}</h1>
            {department.tagline && <p className="mt-5 max-w-2xl text-xl text-blue-100">{department.tagline}</p>}
          </div>
        </section>

        {/* About + what you'll learn */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h2 className="mb-5 font-serif text-3xl font-bold text-navy-950">About the department</h2>
              <p className="text-lg leading-relaxed text-slate-600">{department.description}</p>
            </div>

            {department.highlights.length > 0 && (
              <div className="rounded-3xl bg-slate-50 p-8 lg:col-span-2">
                <h2 className="mb-5 font-serif text-2xl font-bold text-navy-950">What you'll learn</h2>
                <ul className="space-y-4">
                  {department.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-slate-700">
                      <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold-500" /> {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* This department's projects */}
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-10 font-serif text-3xl font-bold text-navy-950">Projects in {department.name}</h2>

            {department.projects.length === 0 ? (
              <div className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-8 text-slate-500">
                <FolderOpen size={22} /> No projects yet. Join the department and start the first one!
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {department.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} department={department.name} />
                ))}
              </div>
            )}
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </>
  )
}

export default DepartmentPage
