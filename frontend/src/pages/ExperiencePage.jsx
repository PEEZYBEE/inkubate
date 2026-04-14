import PageHeader from '../components/PageHeader'
import ProjectGallery from '../components/ProjectGallery'
import Reveal from '../components/Reveal'
import { NavLink } from 'react-router-dom'
import { financialProjectMedia, hospitalityProjectMedia } from '../data/projectMedia'
import useSiteContent from '../hooks/useSiteContent'

const projectSlugMap = {
  'Somerset Westview Nairobi': 'somerset-westview-nairobi',
  '680 Hotel Buyout': 'buyout-of-680-hotel',
  'Source of the Nile': 'source-of-the-nile-capital-raise',
  'Hyatt House and Hyatt Place Support': 'hyatt-house-hyatt-place-support',
}

function ExperiencePage() {
  const { content } = useSiteContent()

  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Selected Assignments Across Hospitality, Finance, and Strategy"
        description="Our portfolio combines transaction advisory, development management, modeling, and strategic execution support for organizations operating in complex environments."
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <div className="grid gap-5">
          {content.caseStudies.map((item, index) => (
            <Reveal key={item.client} delay={index * 0.04}>
              <article className="section-card-red md:grid md:grid-cols-[0.7fr,1.3fr] md:gap-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#DC2626]">{item.timeline}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900">{item.client}</h2>
                  <span className="mt-3 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-[#DC2626]">
                    {item.sector}
                  </span>
                </div>
                <div className="mt-4 md:mt-0">
                  <p className="font-medium text-slate-900">Mandate</p>
                  <p className="mt-1 text-slate-700">{item.mandate}</p>
                  <p className="mt-4 font-medium text-slate-900">Impact</p>
                  <p className="mt-1 text-slate-700">{item.impact}</p>
                  {projectSlugMap[item.client] ? (
                    <NavLink to={`/projects/${projectSlugMap[item.client]}`} className="mt-4 inline-flex btn-secondary">
                      Open Detailed Project Page
                    </NavLink>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ProjectGallery
        title="Hospitality Assignment Visuals"
        description="Web-sourced imagery aligned to hospitality project categories including development, rebranding, and asset optimization work."
        items={hospitalityProjectMedia}
      />

      <ProjectGallery
        title="Financial and Transaction Assignment Visuals"
        description="Web-sourced imagery aligned to transaction support, financial modeling, and investment appraisal assignments."
        items={financialProjectMedia}
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-16">
        <Reveal>
          <p className="section-kicker">Long-Form Context</p>
          <h2 className="section-title">How Projects Are Actually Delivered</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            'Assignments typically begin with market diagnostics and hypothesis testing, then proceed to financial architecture, decision frameworks, and execution planning.',
            'Where required, Inkubate supports operator and stakeholder negotiations by translating operational assumptions into commercial outcomes and legal implications.',
            'For investment programs, delivery control includes structured reporting formats, escalation pathways, and milestone-based governance to keep projects on track.',
            'Post-completion support focuses on stabilization, KPI visibility, and iterative optimization to protect investment value over time.',
          ].map((item, index) => (
            <Reveal key={item} delay={index * 0.04}>
              <article className="section-card-red">
                <p className="text-sm leading-relaxed text-slate-700">{item}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-red-100 bg-red-50/40 px-6 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <Reveal>
            <p className="section-kicker">Delivery Tasks</p>
            <h2 className="section-title">Our 8-Task Execution Model</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {content.deliveryTasks.map((task, index) => (
              <Reveal key={task.title} delay={index * 0.03}>
                <article className="section-card-red">
                  <h3 className="text-base font-semibold text-slate-900">{task.title}</h3>
                  <p className="mt-2 text-sm text-slate-700">{task.objective}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default ExperiencePage
