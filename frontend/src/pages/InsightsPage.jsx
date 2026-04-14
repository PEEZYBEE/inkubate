import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { NavLink } from 'react-router-dom'
import useSiteContent from '../hooks/useSiteContent'

function InsightsPage() {
  const { content } = useSiteContent()

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Research, Publications, and Downloadable Profiles"
        description="Explore selected thinking pieces and download capability documents that summarize Inkubate's approach, sectors, and delivery strengths."
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <Reveal>
          <p className="section-kicker">Detailed Service Profiles</p>
          <h2 className="section-title">Dedicated Long-Form Pages</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Reveal>
            <article className="section-card-red h-full">
              <h3 className="text-lg font-semibold text-slate-900">Hospitality Advisory Services Page</h3>
              <p className="mt-3 text-sm text-slate-700">Expanded hospitality narrative with detailed project history, eight task model, post-development support options, and visual project gallery.</p>
              <NavLink className="mt-5 inline-flex btn-primary" to="/services/hospitality-advisory">
                Open Hospitality Page
              </NavLink>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="section-card-red h-full">
              <h3 className="text-lg font-semibold text-slate-900">Financial Modeling and Transaction Support Page</h3>
              <p className="mt-3 text-sm text-slate-700">Expanded financial services profile with assignment details, consultant capabilities, and curated project visuals.</p>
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
            <p className="section-kicker">Verbatim Source Documents</p>
            <h2 className="section-title">Exact Text Files (Word-for-Word)</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal>
              <article className="section-card-red flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#DC2626]">TXT</p>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">Document 1 - Inkubate Firm Profile Hospitality Jan 2025</h3>
                </div>
                <a href="/docs/document-1-inkubate-firm-profile-hospitality-jan-2025.txt" download className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-[#DC2626] transition hover:border-red-500">
                  Download
                </a>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="section-card-red flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#DC2626]">TXT</p>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">Document 2 - Financial Modeling and Transaction Support Apr 2024</h3>
                </div>
                <a href="/docs/document-2-inkubate-financial-modeling-transaction-support-april-2024.txt" download className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-[#DC2626] transition hover:border-red-500">
                  Download
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <Reveal>
          <p className="section-kicker">Publications</p>
          <h2 className="section-title">Featured Papers</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {content.publications.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="section-card-red h-full">
                <p className="text-xs uppercase tracking-widest text-[#DC2626]">{item.type}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-700">{item.summary}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex rounded-full bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
                >
                  Open PDF
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-red-100 bg-red-50/40 px-6 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <Reveal>
            <p className="section-kicker">Downloads</p>
            <h2 className="section-title">Capability Documents</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {content.downloads.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="section-card-red flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#DC2626]">{item.type}</p>
                    <h3 className="mt-1 text-base font-semibold text-slate-900">{item.title}</h3>
                  </div>
                  <a
                    href={item.url}
                    download
                    className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-[#DC2626] transition hover:border-red-500"
                  >
                    Download
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default InsightsPage
