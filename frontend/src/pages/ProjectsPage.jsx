import { NavLink } from 'react-router-dom'

import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { projectDetails } from '../data/projectDetails'

function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Detailed Project Portfolio"
        description="Explore selected Inkubate assignments with timelines, engagement scope, execution highlights, and outcomes."
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projectDetails.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <article className="section-card-red overflow-hidden p-0 h-full">
                <img src={project.image} alt={project.title} className="h-48 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <p className="text-xs uppercase tracking-widest text-[#DC2626]">{project.period}</p>
                  <h2 className="mt-2 text-lg font-semibold text-slate-900">{project.title}</h2>
                  <p className="mt-3 text-sm text-slate-700">{project.summary}</p>
                  <NavLink to={`/projects/${project.slug}`} className="mt-5 inline-flex btn-primary">
                    View Project Detail
                  </NavLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export default ProjectsPage
