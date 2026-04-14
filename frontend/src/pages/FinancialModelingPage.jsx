import PageHeader from '../components/PageHeader'
import ProjectGallery from '../components/ProjectGallery'
import Reveal from '../components/Reveal'
import { financialProjectMedia } from '../data/projectMedia'

const financialOverviewCards = [
  {
    title: 'Logic-led investment strategy',
    text:
      'Inkubate is a boutique corporate finance advisory and strategy firm that believes in the use of logic backed by solid thinking by either directly or indirectly participating in making investments that beat market indices over time.',
    tag: 'Performance Thesis',
    visual: 'trend',
    wide: true,
  },
  {
    title: 'Integrated advisory capabilities',
    text:
      'Core services include Venture Capital, Corporate Finance, Capital Raising, Strategy, Research, Project Management, and Training in financial modeling and related disciplines.',
    tag: 'Service Architecture',
    visual: 'idea',
    wide: false,
  },
  {
    title: 'Execution discipline in practice',
    text:
      'Business approach pillars are Outstanding Thinking, Honesty, and Relationships, with delivery emphasized through realistic plans, execution discipline, and transparent stakeholder communication.',
    tag: 'Delivery Principles',
    visual: 'discovery',
    wide: false,
  },
]

const financialAssignments = [
  {
    title: 'Source of the Nile 20M USD Capital Raising Financial Modeling',
    period: 'March 2023 to July 2023',
    detail:
      'For this assignment, we worked with Source of the Nile (Uganda) that was leading a USD 20 million capital call from Norfund. We developed the operations model that had to mirror how fish are grown from fingerlings till table size (500 gms) over 12 months and this had to factor in feeding cycles, biomass accumulation of the fish, estimating survival rates of fish, stock of biomass at different growth stages, value of sitting biomass for the entire farm, harvesting schedules, revenues from sale of fish in different forms, a comprehensive income statement, balance sheet, cash flow statement and ratio analysis to guide decision making by both management and investors.',
    focus: 'Capital Raising',
    impact: 'Institutional-grade model architecture',
  },
  {
    title: 'Umba Microfinance Financial Modeling',
    period: 'October to December 2023',
    detail:
      'For this microfinance, we developed a comprehensive financial model for 5 separate entities with 3 of them being outside Kenya. The model featured different business products, loan and deposit schedules, loan loss provision tables, income statements, balance sheets and cash flow statements. We then had to consolidate all the results of operations into group financial statements that were translated into USD as the reporting currency. Our model also had cater for month on month foreign exchange translations gains and losses to automate their treatment in the financial statements.',
    focus: 'Multi-Entity Consolidation',
    impact: 'Cross-border reporting clarity',
  },
  {
    title: 'Meridian Medical Clinics Financial Modeling',
    period: 'June to December 2010',
    detail:
      'In 2010, Meridian Medical Clinics were capital raising from private equity investors. We assisted them develop operating models for their clinics and hospitals and then consolidated all the results into income statements, balance sheets and cash flow statements. As a result of our work, the business was able to develop key performance indicators of number of patients to be seen by a physician per day, case loading per clinic, a fee model for their labs and pharmacies and other key variables management and investors wanted to track.',
    focus: 'Healthcare Finance',
    impact: 'Investor-ready performance structure',
  },
  {
    title: 'Buyout of 680 Hotel',
    period: 'July 2019 to March 2020',
    detail:
      'For this transaction, we supported the buyer in valuing 680 Hotel and developing an overall transaction strategy. The parties agreed as of March 2020 and the transaction is going through documentation before an official announcement is made. We are now in negotiations with the owner to oversee the planned renovation of the property over a period of three or so years.',
    focus: 'Transaction Advisory',
    impact: 'Decision-risk reduction',
  },
  {
    title: 'Engineers Board of Kenya, Project Finance for PPP Training',
    period: 'August 2018',
    detail:
      "Inkubate was contracted by the Engineers Board of Kenya to enlighten its members on project finance for PPP's. The training took the participants through the ABC's of project finance, structuring projects, allocating risks, reviewing key covenants in project finance agreements, reviewing financial models and deciding on whether project finance is the right instrument for a particular project.",
    focus: 'Capacity Building',
    impact: 'Applied PPP modeling capability',
  },
  {
    title: 'Britam Somerset Kilimani 279 beds, 4 billion executive serviced apartments',
    period: '2016 to 2022',
    detail:
      'For this development, Inkubate was appointed by Britam to develop an overall investment strategy paper to guide investment into the project. The Britam board duly voted to implement the project and since then Inkubate managed the entire development from end to end of this 18,000 square meters project including: 1. Financial modeling and preparation of board strategy papers. 2. Leading the negotiation for an international brand which featured Mariott, Wyndham, Intercontinental, Accor and other leading brands. 3. Supervision of the designs of the hotel. 4. Technical assistance across all facets of the development till opening. 5. Managing procurement for the project including ICT systems, consultancies, operating and service equipment.',
    focus: 'End-to-End Support',
    impact: 'Integrated strategy-to-delivery execution',
  },
  {
    title: 'Maanzoni Lodges, Proposed 300 Room KES 1.5 billion Machakos Conference Hotel',
    period: 'May 2018 to 2019',
    detail:
      'For this assignment, we were appointed as development and financial consultants to find ways of maximizing investment efficiency by value engineering the design of the hotel, developing financial projections and a business plan and assisting Maanzoni in raising bank finance for the development. After leading the design and tendering for the project, the investor opted to acquire 680 hotel instead.',
    focus: 'Debt Finance Strategy',
    impact: 'Bankability enhancement',
  },
  {
    title: 'Confidential, Kivi Milimani Hotel Valuation',
    period: 'July to August 2018',
    detail:
      'For this client, we undertook a due diligence and valuation of the property on a net asset, replacement cost, discounted cash flow and multiple of ADR basis. The asking price was USD 15 million and our report enabled the investor make the correct decision.',
    focus: 'Valuation',
    impact: 'Multi-method valuation confidence',
  },
  {
    title: 'Confidential, Hyatt House & Hyatt Place Financial Projections & Management Agreement Negotiation Support',
    period: 'September 2016 to May 2018',
    detail:
      'For this client who is putting up a 250 room, USD 35 million property in Westlands, we assisted them in developing financial projections assuming they manage the property themselves and under Hyatt management. Furthermore, they retained us to review various management agreement drafts alongside their legal counsel but primarily to ensure that most commercial terms made sense to the owners and did not impede the smooth running of the hotel.',
    focus: 'Hospitality Modeling',
    impact: 'Owner-side commercial protection',
  },
  {
    title: 'Confidential, capital raising strategy and support for an existing small scale precast concrete plant',
    period: 'January to March 2018',
    detail:
      'We advised a group of three entrepreneurs who had set up a small scale precast concrete plant on the outskirts of Nairobi. The plant had existed for three years and had been started with the funds of the entrepreneurs. They were looking to go to market to raise expansion capital and we concretized their capital raising strategy, developed a valuation of the business, developed a targeting strategy and assisted with the capital raising talks. In the end, the company did not proceed with the capital raising but opted to look for debt and other finance to bankroll their expansion.',
    focus: 'Capital Strategy',
    impact: 'Pragmatic financing pathway selected',
  },
  {
    title: 'PPP Secretariat Training',
    period: 'November 2017',
    detail:
      "Inkubate was tasked with training personnel from ministries and parastatals on developing bankable financial models for PPP funding. The training included understanding the legal and economic underpinnings of PPP's, best practices of financial modelling, introducing participants to advanced Excel functions including macros and using such knowledge to develop a practical funding model from a realistic case study including presenting the model to key decision makers.",
    focus: 'Public Sector Upskilling',
    impact: 'Improved project appraisal quality',
  },
  {
    title: 'Amber Properties Ltd 109 Room Four Star Hotel Ngong Road (Rebranded into Double Tree by Hilton in 2018)',
    period: 'May 2015 to March 2016',
    detail:
      "For this new four star 109 room hotel on Nairobi's Ngong Road, we provided all the relevant pre and post opening hospitality expertise including reviewing the hotel and room designs, space planning of conference rooms, restaurant and bar spaces, staffing establishment, critical path development, headhunting top management, financial projections, sales and marketing strategy, developing the hotel's standard operating procedures and manuals, supervising training of staff and helping the developers of the hotel achieve a successful opening of the hotel.",
    focus: 'Hotel Advisory',
    impact: 'Successful opening readiness',
  },
  {
    title: 'Feasibility Study and Financial Modeling, Mavuno Park',
    period: 'June 2010 to October 2010',
    detail:
      "For a proposed KES 5 billion development by Mavuno Church, Inkubate Ltd was appointed as the Church's financial advisor. Our mandate included collecting market data on retail, day care, offices, hotels and parking that were to be features of the development. The data collected was used in preparing market demand cum feasibility studies which then fed financial projections that aided the leadership of Mavuno on how to proceed with the project.",
    focus: 'Feasibility and Modeling',
    impact: 'Data-backed go/no-go support',
  },
  {
    title: "Transaction Support to a Faith Based Organization for intended acquisition of a 25% stake in a deposit taking microfinance organization",
    period: 'September to November 2011',
    detail:
      "We supported a large faith based organization in their consideration of purchasing a 25% stake in one of Kenya's well known deposit taking microfinance organizations. The assignment involved undertaking operational and financial due diligence, supervising tax and legal consultants, preparing a financial model, valuing the business and helping the organization with attendant transaction support matters such as managing correspondence with the lead investment bank, attending meetings and general project management duties.",
    focus: 'Equity Transaction',
    impact: 'Coordinated execution across parties',
  },
  {
    title: 'Valuation, Metropol Credit Reference Bureau',
    period: 'August 2011 to March 2012',
    detail:
      'Inkubate was hired as valuation advisors by Metropol Credit Reference Bureau upon their being granted a license by Central Bank of Kenya. This was with a view of raising capital to invest in the business to enable the business plan be realized. As part of the valuation, we undertook a financial and operational due diligence, reviewed the strategy of the business, held discussions with management and delivered a draft valuation report which was adopted for capital raising purposes.',
    focus: 'Regulated Sector Valuation',
    impact: 'Capital raising valuation basis',
  },
  {
    title: 'Valuation, Small Bank for purchase of 75% of outstanding shares',
    period: 'May to July 2011',
    detail:
      "On behalf of a consortium of investors, Inkubate undertook the valuation of one of Kenya's small banks in a bid to support them in making a sound investment decision. The transaction involved undertaking an operational and financial due diligence, preparing a valuation framework and report and assisting buyers in some aspects of the negotiations with the sellers of the bank's shares.",
    focus: 'Banking M&A',
    impact: 'Investment decision assurance',
  },
  {
    title: 'Valuation and transaction mediation, proposed merger of two healthcare chains',
    period: 'June 2011 to June 2012',
    detail:
      'A chain of clinics and hospitals were considering merging their operations. They appointed a joint transaction advisor to review both operations, prepare valuation estimates for both, and come up with a proposed share swap ratio for the merged operations.',
    focus: 'Merger Structuring',
    impact: 'Share swap decision framework',
  },
]

const consultantProfiles = [
  {
    name: 'Edwin Nyanducha',
    detail:
      'Founder and Principal Consultant with over 20 years of experience. Background includes PwC, Deloitte, Strathmore Research, and Dalberg assignments. Led multiple complex transaction and modeling mandates, including Renaissance Capital agribusiness model delivery in under two weeks and long-horizon Somerset Westview execution.',
  },
  {
    name: 'Zachary Chiara',
    detail:
      'Project manager with over 15 years of experience. Registered Civil Engineer and CPA with prior large-assignment experience including Britain, Two Rivers Mall, National Corporation of Kenya, and Equity Bank.',
  },
  {
    name: 'Josphat Kinyua',
    detail:
      'Seasoned investment banker with over 25 years of experience, MSc in Real Estate Finance from MIT, and prior leadership roles at UBS, Stanbic, and Renaissance Capital. Provides mentorship and business development support.',
  },
  {
    name: 'Joseph Mbogo',
    detail:
      'Consultant with 20 years of experience and strong financial modeling training footprint across East and West Africa. Former Chief Accountant at Capital FM and specialist in board-level financial projection training.',
  },
]

function FinancialModelingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Financial Modeling and Transaction Support"
        title="Financial Modeling and Transaction Support"
        description="Institutional-grade modeling, transaction support, valuation, and strategy services designed to improve decision quality and investment execution."
      />

      <section id="financial-overview" className="mx-auto w-full max-w-7xl px-6 py-16">
        <Reveal>
          <p className="section-kicker">Overview</p>
          <h2 className="section-title">Thinking frameworks that turn complexity into confident decisions.</h2>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {financialOverviewCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.06}>
              <article
                className={`section-card-red relative overflow-hidden p-0 ${card.wide ? 'lg:col-span-2' : ''}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.12),transparent_56%)]" aria-hidden="true" />
                <div className="relative grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-start">
                  <div>
                    <p className="inline-flex rounded-full border border-red-200 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DC2626]">
                      {card.tag}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-slate-900">{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{card.text}</p>
                  </div>

                  {card.visual === 'trend' ? (
                    <div className="w-full rounded-xl border border-red-200 bg-white p-4 md:w-48" aria-hidden="true">
                      <div className="flex items-end gap-2">
                        {[26, 34, 30, 42, 54, 60].map((h) => (
                          <span
                            key={h}
                            className="mini-trend-bar w-4 rounded-t bg-gradient-to-t from-red-300 to-red-500"
                            style={{ '--bar-h': `${h}px`, '--bar-delay': `${(h % 7) * 0.07}s` }}
                          />
                        ))}
                      </div>
                      <div className="mt-3 h-px bg-red-100" />
                      <p className="mt-2 text-xs font-medium text-slate-500">Signal trend: improving return profile</p>
                    </div>
                  ) : null}

                  {card.visual === 'idea' ? (
                    <div className="rounded-xl border border-red-200 bg-white p-4" aria-hidden="true">
                      <svg viewBox="0 0 64 64" className="h-16 w-16 text-[#DC2626]" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 40h18" />
                        <path d="M25 46h14" />
                        <path d="M27 52h10" />
                        <path d="M32 8a18 18 0 0 0-11 32c2 1.8 3.3 4.1 3.9 6.7h14.2c.6-2.6 1.9-4.9 3.9-6.7A18 18 0 0 0 32 8Z" />
                        <path d="M20 16l-4-4M44 16l4-4M14 32H8M56 32h-6" />
                      </svg>
                      <p className="mt-2 text-xs font-medium text-slate-500">Idea to model to execution</p>
                    </div>
                  ) : null}

                  {card.visual === 'discovery' ? (
                    <div className="rounded-xl border border-red-200 bg-white p-4" aria-hidden="true">
                      <svg viewBox="0 0 64 64" className="h-16 w-16 text-[#DC2626]" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="32" cy="32" r="19" />
                        <circle cx="32" cy="32" r="4" />
                        <path d="M32 5v8M32 51v8M5 32h8M51 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6" />
                      </svg>
                      <p className="mt-2 text-xs font-medium text-slate-500">Clarity, honesty, accountability</p>
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="financial-gallery">
        <ProjectGallery
        title="Financial and Transaction Assignment Visuals"
        description="Representative web imagery aligned to project categories, sectors, and assignment contexts from the documented portfolio."
        items={financialProjectMedia}
        />
      </section>

      <section id="financial-assignments" className="border-y border-red-100 bg-red-50/40 px-6 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <Reveal>
            <p className="section-kicker">Assignments</p>
            <h2 className="section-title">High-impact mandates delivered with rigor and speed.</h2>
          </Reveal>
          <div className="mt-8 rounded-2xl border border-red-100 bg-white/90">
            {financialAssignments.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="financial-assignment-row p-6 md:p-7">
                  <div className="grid gap-4 md:grid-cols-[220px_1fr] md:items-start">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DC2626]">
                        Assignment {String(index + 1).padStart(2, '0')}
                      </p>
                      <p className="mt-2 text-sm font-medium text-slate-600">{item.period}</p>
                      <p className="mt-3 text-xs uppercase tracking-wider text-slate-500">Focus</p>
                      <p className="mt-1 text-sm text-slate-700">{item.focus}</p>
                      <p className="mt-3 text-xs uppercase tracking-wider text-slate-500">Outcome</p>
                      <p className="mt-1 text-sm text-slate-700">{item.impact}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold leading-snug text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.detail}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="financial-team" className="mx-auto w-full max-w-7xl px-6 py-16">
        <Reveal>
          <p className="section-kicker">Capabilities of Consultants</p>
          <h2 className="section-title">Core Team for Financial and Transaction Work</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {consultantProfiles.map((profile, index) => (
            <Reveal key={profile.name} delay={index * 0.04}>
              <article className="section-card-red h-full">
                <h3 className="text-lg font-semibold text-slate-900">{profile.name}</h3>
                <p className="mt-3 text-sm text-slate-700">{profile.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export default FinancialModelingPage
