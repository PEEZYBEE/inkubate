import { NavLink, useParams } from 'react-router-dom'

import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { getProjectBySlug } from '../data/projectDetails'

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug || '')

  if (!project) {
    return (
      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <h1 className="text-3xl font-semibold text-slate-900">Project Not Found</h1>
        <p className="mt-3 text-slate-700">The requested project detail page could not be located.</p>
        <NavLink to="/projects" className="mt-6 inline-flex btn-primary">
          Back to Projects
        </NavLink>
      </section>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Project Detail"
        title={project.title}
        description={project.summary}
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-12">
        <Reveal>
          <img src={project.image} alt={project.title} className="w-full rounded-2xl border border-red-100 object-cover max-h-[460px]" />
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          <Reveal>
            <article className="section-card-red h-full">
              <p className="text-xs uppercase tracking-widest text-[#DC2626]">Period</p>
              <p className="mt-2 text-sm text-slate-800">{project.period}</p>
            </article>
          </Reveal>
          <Reveal delay={0.04}>
            <article className="section-card-red h-full">
              <p className="text-xs uppercase tracking-widest text-[#DC2626]">Value Context</p>
              <p className="mt-2 text-sm text-slate-800">{project.value}</p>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="section-card-red h-full">
              <p className="text-xs uppercase tracking-widest text-[#DC2626]">Sector</p>
              <p className="mt-2 text-sm text-slate-800">{project.sector}</p>
            </article>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Reveal>
            <article className="section-card-red h-full">
              <h2 className="text-lg font-semibold text-slate-900">Execution Highlights</h2>
              <ul className="mt-4 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-700">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="section-card-red h-full">
              <h2 className="text-lg font-semibold text-slate-900">Outcomes</h2>
              <ul className="mt-4 space-y-2">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-700">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <NavLink to="/projects" className="mt-8 inline-flex btn-secondary">
          Back to All Projects
        </NavLink>
      </section>
    </>
  )
}

export default ProjectDetailPage
