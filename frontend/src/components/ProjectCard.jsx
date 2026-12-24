import StatusBadge from './StatusBadge'
import DepartmentIcon from './DepartmentIcon'

// One project card. Used on the homepage and on each department page.
// "department" is optional: the department page doesn't need to repeat it.
function ProjectCard({ project, department }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-gold-400 hover:shadow-2xl">
      {/* Picture with the status badge on top */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
        <div className="absolute left-4 top-4">
          <StatusBadge status={project.status} />
        </div>
        {project.department && (
          <p className="absolute bottom-4 left-4 text-xs font-medium uppercase tracking-wider text-white/90">
            {project.department}
          </p>
        )}
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col p-7">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
            <DepartmentIcon name={department || project.department} size={20} />
          </span>
          <h3 className="font-serif text-2xl font-bold text-navy-950">{project.title}</h3>
        </div>
        <p className="flex-1 leading-relaxed text-slate-600">{project.text}</p>

        {/* Tools used, shown as small tags */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
          {project.tools.map((tool) => (
            <span key={tool} className="rounded-full bg-navy-800/10 px-3 py-1 text-xs font-medium text-navy-800">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
