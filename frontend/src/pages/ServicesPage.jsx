import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import VerticalTaskSteps from '../components/VerticalTaskSteps'
import { NavLink } from 'react-router-dom'
import { hospitalityTaskNarration, hospitalityTaskSteps } from '../data/hospitalityFramework'
import useSiteContent from '../hooks/useSiteContent'

function ServicesPage() {
  const { content } = useSiteContent()

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Advisory Services Built For High-Stakes Investment Decisions"
        description="Inkubate supports clients across strategy, capital, transaction support, and execution with practical outputs that improve investor confidence and delivery outcomes."
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <Reveal>
          <p className="section-kicker">Dedicated Deep Dives</p>
          <h2 className="section-title">Explore The Two Full Profile Pages</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Reveal>
            <article className="section-card-red h-full">
              <h3 className="text-xl font-semibold text-slate-900">Hospitality Advisory Services</h3>
              <p className="mt-3 text-slate-700">Detailed hospitality profile, project assignments, eight-task execution framework, post-development support options, and team capabilities.</p>
              <NavLink className="mt-5 inline-flex btn-primary" to="/services/hospitality-advisory">
                Open Hospitality Page
              </NavLink>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="section-card-red h-full">
              <h3 className="text-xl font-semibold text-slate-900">Financial Modeling and Transaction Support</h3>
              <p className="mt-3 text-slate-700">Comprehensive financial services profile, selected assignments, consultant capabilities, and strategy pillars for high-stakes investment decisions.</p>
              <NavLink className="mt-5 inline-flex btn-primary" to="/services/financial-modeling-transaction-support">
                Open Financial Page
              </NavLink>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-red-100 bg-red-50/40 px-6 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <Reveal>
            <p className="section-kicker">Expanded Detail</p>
            <h2 className="section-title">Service Delivery Philosophy</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              'Logic backed by solid thinking anchors every recommendation from feasibility through implementation.',
              'We combine financial rigor with practical execution and stakeholder communication discipline.',
              'For complex assignments, we structure decisions into transparent workstreams with measurable outputs.',
              'Our engagement model emphasizes long-term relationship value, not one-off advice memos.',
            ].map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <article className="section-card-red">
                  <p className="text-sm leading-relaxed text-slate-700">{item}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="investment-derisk-blueprint" className="mx-auto w-full max-w-7xl px-6 py-16">
        <Reveal>
          <p className="section-kicker">Investment De-Risk Blueprint</p>
          <h2 className="section-title">Typical Service Offerings to Our Clients During Projects</h2>
          <p className="mt-3 max-w-4xl text-slate-700">
            We normally render our support through eight interrelated tasks. This framework is designed to reduce decision risk,
            improve execution confidence, and strengthen the bankability and long-term performance profile of each development.
          </p>
        </Reveal>

        <div className="mt-8">
          <Reveal>
            <VerticalTaskSteps steps={hospitalityTaskSteps} />
          </Reveal>
        </div>

        <div className="mt-10 space-y-5">
          {hospitalityTaskNarration.map((task, index) => (
            <Reveal key={task.title} delay={index * 0.03}>
              <article className="section-card-red">
                <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#DC2626]">Objective of the Task</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    {task.objective.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#DC2626]">Task Details</p>
                  <div className="mt-2 space-y-2 text-sm text-slate-700">
                    {task.details.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#DC2626]">Outcome / Deliverable</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    {task.outcomes.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Reveal>
            <article className="section-card-red h-full">
              <h3 className="text-lg font-semibold text-slate-900">Post Development Support Option 1</h3>
              <p className="mt-3 text-sm text-slate-700">Fully fledged hotel management agreement where Inkubate runs operations under an arms length agreement, with accountability for performance against operating budgets.</p>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="section-card-red h-full">
              <h3 className="text-lg font-semibold text-slate-900">Post Development Support Option 2</h3>
              <p className="mt-3 text-sm text-slate-700">Asset management consultancy focused on maximizing cash flow, preserving market position, and improving physical and operating performance of the property.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {content.services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.04}>
              <article className="section-card-red h-full">
                <h2 className="text-xl font-semibold text-slate-900">{service.title}</h2>
                <p className="mt-3 text-slate-700">{service.summary}</p>
                <ul className="mt-4 space-y-2">
                  {service.outcomes.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-700">
                      <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-red-100 bg-red-50/40 px-6 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <Reveal>
            <p className="section-kicker">Approach</p>
            <h2 className="section-title">How We Work With Clients</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {content.approach.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <article className="section-card-red h-full">
                  <h3 className="text-lg font-semibold text-slate-900">{pillar.title}</h3>
                  <p className="mt-3 text-sm text-slate-700">{pillar.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default ServicesPage
