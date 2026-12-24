import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'

// The filter buttons above the list
const filters = [
  { value: 'all', label: 'All' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'completed', label: 'Completed' },
]

function Projects() {
  // The projects from Laravel (admins manage them at /admin/projects)
  const [projects, setProjects] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Which filter button is selected
  const [filter, setFilter] = useState('all')

  // Load the projects once
  useEffect(() => {
    api('/projects')
      .then((data) => setProjects(data))
      .catch(() => setProjects([]))
      .finally(() => setIsLoading(false))
  }, [])

  // The projects to show for that filter
  const visibleProjects = filter === 'all' ? projects : projects.filter((project) => project.status === filter)

  // How many projects each filter has, e.g. { all: 5, ongoing: 3, completed: 2 }
  const counts = {
    all: projects.length,
    ongoing: projects.filter((project) => project.status === 'ongoing').length,
    completed: projects.filter((project) => project.status === 'completed').length,
  }

  return (
    <section id="projects" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Learning by building"
          title="Our Projects"
          subtitle="What our members are building now, and what they have already delivered."
        />

        {/* Filter buttons */}
        <div className="mb-12 flex justify-center">
          <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
            {filters.map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  filter === item.value ? 'bg-navy-800 text-white shadow' : 'text-slate-600 hover:text-navy-800'
                }`}
              >
                {item.label}
                <span className={`ml-2 text-xs ${filter === item.value ? 'text-gold-400' : 'text-slate-400'}`}>
                  {counts[item.value]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {isLoading && <p className="text-center text-slate-500">Loading projects…</p>}
        {!isLoading && visibleProjects.length === 0 && (
          <p className="text-center text-slate-500">No projects here yet. Check back soon!</p>
        )}

        {/* Project cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
