import { NavLink } from 'react-router-dom'

import Reveal from '../components/Reveal'
import TrustedBy from '../components/TrustedBy'
import useSiteContent from '../hooks/useSiteContent'

function Home() {
  const { content, error } = useSiteContent()

  return (
    <>
      <section className="relative overflow-hidden border-b border-red-100 bg-gradient-to-br from-white via-red-50/70 to-white px-6 py-16 md:py-24">
        <div className="hero-orb" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="mx-auto grid w-full max-w-7xl gap-10 md:grid-cols-[1.1fr,0.9fr] md:items-end">
          <Reveal>
            <p className="mb-3 inline-block rounded-full border border-red-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#DC2626]">
              {content.profile.name}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">{content.profile.tagline}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700">{content.profile.description}</p>
            <p className="mt-3 max-w-2xl text-base text-slate-600">{content.profile.heroStatement}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <NavLink to="/experience" className="btn-primary">
                View Case Studies
              </NavLink>
              <NavLink to="/contact" className="btn-secondary">
                Start a Project Conversation
              </NavLink>
            </div>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {content.profile.metrics.map((metric, index) => (
              <Reveal key={metric.label} delay={index * 0.06}>
                <article className="section-card-red">
                  <p className="text-xs uppercase tracking-widest text-slate-500">{metric.label}</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">{metric.value}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {error ? (
        <section className="px-6 pt-6">
          <p className="mx-auto w-full max-w-7xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-[#DC2626]">
            {error}
          </p>
        </section>
      ) : null}

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <Reveal>
          <p className="section-kicker">Why Inkubate</p>
          <h2 className="section-title">Execution strength built into every engagement.</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {content.profile.whyInkubate.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <article className="section-card-red flex items-start gap-3">
                <span className="mt-[10px] h-2 w-2 rounded-full bg-[#DC2626]" aria-hidden="true" />
                <p className="text-slate-700">{item}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <TrustedBy />

      <section className="border-y border-red-100 bg-red-50/40 px-6 py-20">
        <div className="mx-auto w-full max-w-7xl">
          <Reveal>
            <p className="section-kicker">Explore In Detail</p>
            <h2 className="section-title">Follow the full journey from insight to execution.</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { to: '/services', title: 'Services', text: 'Detailed advisory offerings and outcomes.' },
              { to: '/experience', title: 'Experience', text: 'Selected assignments and impact snapshots.' },
              { to: '/team', title: 'Team', text: 'Leadership biographies and capabilities.' },
              { to: '/insights', title: 'Insights', text: 'Publications and downloadable firm documents.' },
            ].map((item, index) => (
              <Reveal key={item.to} delay={index * 0.05}>
                <NavLink to={item.to} className="section-card-red block h-full transition hover:-translate-y-0.5">
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-700">{item.text}</p>
                </NavLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
