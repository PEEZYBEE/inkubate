import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { useState } from 'react'

const teamMembers = [
  {
    name: 'Edwin Nyanducha',
    role: 'Founder and Principal Consultant',
    photo: '/team/edwin-nyanducha.png',
    intro:
      'Edwin is a real estate development and corporate finance consultant, with over 20 years of professional experience. He holds a Bachelor of Commerce (Finance option) from the University of Nairobi and is a qualified accountant registered with the Kenya Accountants and Secretaries National Examination Board. He is a founder and principal consultant of Inkubate Ltd and has particular experience in conducting feasibility and market demand studies, financial modeling, real estate development management, value engineering, capital raising and strategic planning.',
    selectedExperience: [
      'For over 6 years, Edwin led the entire development of Somerset Westview by undertaking a market demand study to convince Britam to put up the high end, extended stay apartments worth KES 3.8 billion. Thereafter, Edwin worked with Peter Ngori and Mike Macharia to supervise a design contest for the architectural design of the building, buildings design, a design contest for interior designers, supervising the detailed design of the building and then value engineering the development. Thereafter, Edwin led a team of over 25 consultants to operationalize the development including running a request for proposal for an operator and then running the RFP to the point where Britam was comfortable and awarded the operator contract to Ascott. Edwin then led the rest of the preopening process including procurement of engineering facilities (kitchen, air conditioning, laundry, boiler, ICT network & hardware, software amongst others), the staffing establishment of the hotel including salary levels and benefits, staff contracts and handbook, the marketing plan for the hotel. In a word, Edwin oversaw the incubation of the entire Somerset Westview from ideation to thriving business.',
      'Feasibility study, financial modeling, value engineering and capital raising for Tamarind Properties for a proposed 864 units, upper middle class lifestyle apartments on Thika Superhighway worth KES 6.5 billion.',
      'Developing the feasibility study and financial model for a proposed golf course, hotel and holiday homes in Amboseli.',
      'He was in charge of developing an integrated financial model (P&L, balance sheet & cash flow statements) for Double Tree by Hilton which helped the owners rationalize staffing needs and the salaries that they were to pay, the rack rates for the hotel and budgeting for the various expenses of the hotel.',
      'Mavuno Church was desirous of setting up a multi-purpose 10,000 seater convention center in its compound together with a 3 star hotel. Edwin conducted a market demand study together with putting together the financial model to help the board of Mavuno decide on the feasibility of undertaking the large investment.',
      'For the Sarova Woodlands hotel in Nakuru, Edwin was in charge of developing the business plan, financial model and negotiating with banks for the loan facility to construct the hotel.',
    ],
    closing:
      'Edwin previously worked with PricewaterhouseCoopers in their Corporate Finance and Strategy department where his worked exposed him to various aspects of finance raising, deal making and feasibility studies. Edwin also worked for Deloitte in their audit department for three years. Prior to founding Inkubate Ltd, Edwin was a Principal Consultant at Strathmore Research and Consultancy Center in charge of business development, delivery on projects and day to day running of the firm. Edwin has also worked with as a consultant with Dalberg Global Development Advisors - www.dalberg.com - on prestigious, high level strategy UN assignments. Edwin will be the project director with overall responsibility for assignment delivery.',
  },
  {
    name: 'Peter Simon Ngori',
    role: 'Principal Consultant, Hospitality',
    photo: '/team/peter-simon-ngori.jpg',
    intro:
      'Peter Ngori is a highly respected hotelier with over 40 years of professional experience. During his long and illustrious career, Peter has managed hotels in Kenya, Tanzania, Lesotho and South Africa. His experience straddles the entire range of hotel expertise starting from conceptualization, development, pre-opening management and management agreement negotiation.',
    selectedExperience: [
      'Peter is the immediate former Managing Director of Abercrombie & Kent East Africa. Previously, he was the CEO of Eka Hotel in Nairobi, a 172 rooms USD 13 million development.',
      'He is also the vice chairman of Abercrombie & Kent East Africa and the Chairman of the Kenya Association of Tour Operators.',
      'From 2014 to 2016, he assisted a developer in the design, construction pre and post opening of Double Tree by Hilton on Ngong Road.',
      'During his time as a hotel operator, Peter Ngori is credited with having the rare combination of being a good manager of hotel staff and aggressively managing the bottom line so that investors in hotels make as much money as is possible.',
      'He also has an eye for conceptualizing hotel projects that will do well and advising clients on how to go about developing the same.',
    ],
    closing:
      'Peter holds an Advanced Hotel Management Certificate from Hotel International Zurich, Switzerland and Munich, Germany and is a graduate of the Kenya Utalii College. He has also attended numerous executive training courses over the course of his career. Peter is a principal consultant with Inkubate Ltd and is tasked with soliciting new opportunities for the firm, maintaining relations with clients and ensuring that projects executed by clients make financial sense. Peter will be a special advisor to the project to assist with brainstorming over the expansion design as he has worked at the top levels of boutique offerings across Africa as operations director of Conservation Corporation Africa (CC Africa which was bought out and is now &Beyond) where he oversaw multiple luxury lodge offerings such as Londolozi, Kichwa Tembo, Angama Mara and other well known offerings. It should also be noted that Peter Ngori and Edwin Nyanducha have successfully collaborated on many hotel projects for over 18 years to date.',
  },
  {
    name: 'Joseph Mbogo',
    role: 'Principal Consultant, Financial Modeling',
    photo: '/team/joseph-mbogo.jpg',
    intro:
      'Joseph Mbogo is a seasoned consultant with 20 years of professional experience. He holds a Bachelors Degree in Finance from the University of Nairobi, an MBA in Strategic Management from the University of Nairobi and is a certified public accountant.',
    selectedExperience: [
      'Joseph worked in Capital FM in the finance department for over 10 years rising from an accounts assistant until he reached the position of Chief Accountant before leaving to pursue a career in consulting.',
      'Joe is a trainer in financial modeling across East and West Africa where he is regularly hired by different organizations and professional bodies to train senior finance professionals on building financial models to assist their organizations with their budgeting cycles.',
      'He also supports teams in preparing board financial projections and advanced MS Excel trainings such as data analysis and reporting.',
    ],
    closing:
      'Joseph will be the resource assisting with financial modeling and preparation of investor documentation.',
  },
]

function MemberPhoto({ member }) {
  const [showFallback, setShowFallback] = useState(false)
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="relative overflow-hidden rounded-2xl border border-red-200 bg-red-50/70">
      <img
        src={member.photo}
        alt={member.name}
        loading="lazy"
        className="h-72 w-full object-cover"
        onError={(event) => {
          event.currentTarget.style.display = 'none'
          setShowFallback(true)
        }}
      />
      {showFallback && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-100 to-red-200 text-5xl font-bold text-[#b91c1c]">
          {initials}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  )
}

function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Team"
        title="Senior Consultants With Deep Domain Expertise"
        description="Inkubate combines finance, strategy, and hospitality execution experience to support clients from first analysis to practical delivery."
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <div className="grid gap-8">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.05}>
              <article className="section-card-red overflow-hidden p-0">
                <div className="grid gap-0 lg:grid-cols-[320px_1fr]">
                  <div className="p-6">
                    <MemberPhoto member={member} />
                  </div>

                  <div className="border-t border-red-100 p-6 lg:border-l lg:border-t-0 lg:p-8">
                    <h2 className="text-2xl font-semibold text-slate-900">{member.name}</h2>
                    <p className="mt-2 text-xs uppercase tracking-widest text-[#DC2626]">{member.role}</p>

                    <p className="mt-5 text-sm leading-relaxed text-slate-700">{member.intro}</p>

                    <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-slate-900">Selected Experience</h3>
                    <ul className="mt-3 space-y-2">
                      {member.selectedExperience.map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                          <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 border-t border-red-100 pt-4 text-sm leading-relaxed text-slate-700">
                      {member.closing}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export default TeamPage
