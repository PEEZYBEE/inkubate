import PageHeader from '../components/PageHeader'
import ProjectGallery from '../components/ProjectGallery'
import Reveal from '../components/Reveal'
import { hospitalityProjectMedia } from '../data/projectMedia'

const hospitalityNarrative = [
  {
    title: 'Company Overview',
    body: "Inkubate Ltd is an advisory firm that helps clients take concepts from ideas into reality - in a sense incubate them from their earliest stages where they are most vulnerable to falter and fall. We normally say that after our clients build castles in the sky, it is our task to support them to successfully bring them successfully onto the ground!",
  },
  {
    title: 'Trademark Value Proposition',
    body: 'Our trade mark value proposition is that we help investors make cost effective investment strategies in upmarket hotel products which maximize return on investment. This is by aggressively controlling the cost per key of a hotel development which is the sweet spot for customers and investors.',
  },
]

const hospitalityProjects = [
  'End to End Development Management of Somerset Westview Nairobi, January 2016 – March 2022: Inkubate undertook a detailed market demand study that revealed there was a shortage of high end, extended stay apartments for long stay consultants, diplomats and business people. As a result of the detailed report we undertook, Britam made the decision to invest KES 3.8 billion in top end serviced apartments in the Kilimani area of Nairobi. We prepared the feasibility studies for the different apartments and after obtaining board approval, we worked with Britam supervise the design process. We assisted the board of Britam to assist source and negotiate with international branded operators and settled on Ascott who licensed their Somerset brand. We then worked to accelerate the opening of the development by acting as project and development managers who coordinated the overall delivery of the project that opened its doors to business in March 2022. The business regularly enjoys all year round occupancies of 80% and generates net stable cash flows of KES 40 million plus a month net of taxes.',
  'Maanzoni Hotels buyout of 680 Hotel, June 2019 to July 2021: Maanzoni Hotels made a bid to buyout 680 Hotel from the Sentrim Group. Inkubate was appointed as transaction advisor to undertake due diligence of the hotel facility, develop financial projections and prepare a valuation of the hotel based primarily on the present value of cash flows of the hotel that was based on our financial model and cost per key of buying and restoring the facility. Because of our work and reports, Maanzoni Hotels managed to buyout the hotel for KES 800 million, down from an asking price of KES 1.2 billion of which we were able to nail down value drivers and led the parties to reach and amicable sale price.',
  'Confidential, Hyatt House & Hyatt Place Financial Projections & Management Agreement Negotiation Support, September 2016 – March 2018: For this client who is putting up a 250 room, USD 35 million property in Westlands, we have assisted them in developing financial projections assuming they manage the property themselves and under Hyatt management. In the end, we were retained to assist them negotiate an agreement with Hyatt and work alongside the family to control investment into the development and various other work streams proposed by Hyatt.',
  'Amber Hotel Rebranding to Hilton Double Tree, October 2016 – October 2018: We successfully assisted Amber Hotel in negotiating a franchising agreement with Hilton for their Double Tree brand. The work entailed reviewing Amber Hotel product against the Double Tree brand manual, developing a property improvement plan, re-organizing staffing roles and all other support work. As a result, Hilton Global brand inspectors were satisfied with the compliance steps taken by Amber Hotel and successfully flagged it as a Double Tree.',
  'Lazizi Premier Hotel rebranding as Crowne Plaza, June 2017 – March 2018: We successfully assisted Lazizi Premier hotel at JKIA to execute a franchise agreement with Crowne Plaza. Prior to this step, we had provided selected technical services that centered on improving on the design of the hotel especially back of house and standard room designs.',
  "Amber Hotel, 109 Room Four Star Hotel Ngong Road, October 2014 – March 2016: For this four star 109 room hotel on Nairobi's Ngong Road we provided all the relevant pre and post opening hospitality expertise including reviewing the hotel and room designs, space planning of conference rooms, restaurant and bar spaces, staffing establishment, critical path development, headhunting top management, financial projections, sales and marketing strategy, developing the hotel's standard operating procedures and manuals, supervising training of staff and helping the developers of the hotel achieve a successful opening of the hotel.",
  'USD 35 million 210 rooms, 5 Star Glee Hotel in Runda, Nairobi, April 2016 – June 2019: For this five star hotel right on the edge of Runda, we were appointed as project hospitality and financial advisors. Our work was to sharpen the vision and unique value proposition of the property in the market, assist the developer optimize their investment in the hotel, benchmark the features and fittings of the development to global best practices and work as part of a cohesive team to deliver the project on time and within budget.',
  'Mount Kenya Safari Club facilities review, November 2015: For this top end property, we were contracted to be part of their strategic planning team to help the organization structure its operations for the next 5 years and pointing out areas that require urgent interventions to enable the property perform at its full potential.',
  'Sarova Woodlands Lodge Ltd Nakuru, Hotel Business Plan Development and Capital Raising, 2010 - 2012: For this hotel, we worked with the sponsor to refine the project concept, develop the business plan and financial projections, identifying banks to finance the project, developing all the necessary documentation, submitting the same to banks, answering queries from the banks and generally supporting the project sponsor through the debt raising process. Kenya Commercial Bank successfully made a loan out to the project for the amount that was so sort. The hotel opened in mid 2017 and is being managed by Sarova.',
  'Proposed Nyamalumbwa 5 star Lodge, Serengeti, Tanzania, April 2015 – ongoing: For this client who owns top end 5 star properties in the Maasai Mara and elsewhere, we assisted him put together a project brief that was submitted to the Tanzania National Parks Authority (TANAPA) which was approved. The developer was then given the a tentative allocation of a site in the Serengeti by TANAPA and we are now assisting him put together a full project submission by supervising the creation of:\n- Detailed architectural plans\n- Bills of quantities\n- Electrical, mechanical and structural designs\n- Interior designs\n- A project plan\n- A business plan and financial model\n- Capital raising',
  "Feasibility Study and Financial Modeling, Mavuno Park, June 2010 – October 2010: For a proposed KES 5 billion development by Mavuno Church, Inkubate Ltd was been appointed as the Church's financial advisor. Our mandate included collecting market data on retail, day care, offices, hotels and parking that were to be features of the development. The data collect ed was been used in preparing market demand cum feasibility studies which then fed financial projections that aided the leadership of Mavuno on how to proceed with the project.",
  'Unlimited Directions Wasini Luxury Homes Management Contract advisory, October to December 2011: Unlimited Directions is a professional management firm of serviced apartments. For this upmarket property in Nairobi, we were transaction advisors to the management company in conducting due diligence, development of financial projections, selecting a legal firm to draft the management agreement and helping in the negotiations upto the successful signing of the management agreement.',
  'Mercury Lounge Valuation, October to November 2014: For this client, we were tasked with valuing their operations that comprise of restaurant and bar operations at ABC Place and The Junction Mall with a view to capital injection by its shareholders.',
  'Professor Omu Anzala, Kajado Conference Hotel Pre-Feasibility Study, September to October 2012: For this client who had a 100 acre parcel of land in Kajado (90Kms away from Nairobi), we undertook a pre-feasibility study that concluded whereas the local conference business targeted made financial sense, the proposed site was not ideal. We duly recommended that the client secures a more ideal site for execution of the project and our advise was duly accepted by the client.',
]

function assignmentTitle(projectText) {
  return projectText.split(': ')[0]
}

function assignmentDetail(projectText) {
  const [, ...rest] = projectText.split(': ')
  return rest.join(': ')
}

function assignmentImage(projectText, index) {
  const title = assignmentTitle(projectText).toLowerCase()

  if (title.includes('somerset')) return hospitalityProjectMedia[0]?.image
  if (title.includes('680')) return hospitalityProjectMedia[1]?.image
  if (title.includes('hyatt')) return hospitalityProjectMedia[2]?.image
  if (title.includes('rebranding to hilton') || title.includes('amber hotel')) return hospitalityProjectMedia[3]?.image
  if (title.includes('lazizi') || title.includes('crowne plaza')) return hospitalityProjectMedia[4]?.image
  if (title.includes('glee')) return hospitalityProjectMedia[5]?.image

  return hospitalityProjectMedia[index % hospitalityProjectMedia.length]?.image
}

function HospitalityAdvisoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Hospitality Advisory"
        title="Hospitality Advisory Services"
        description="Deep hospitality strategy and execution support from concept validation and feasibility, through design, operator selection, pre-opening, and operational stabilization."
      />

      <section id="hospitality-overview" className="mx-auto w-full max-w-7xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {hospitalityNarrative.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="section-card-red h-full">
                <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-3 text-slate-700">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="hospitality-gallery">
        <ProjectGallery
        title="Signature Hospitality Projects"
        description="Visual references inspired by project categories and execution contexts in Inkubate's hospitality portfolio."
        items={hospitalityProjectMedia}
        />
      </section>

      <section id="hospitality-projects" className="border-y border-red-100 bg-red-50/40 px-6 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <Reveal>
            <p className="section-kicker">Past Experience</p>
            <h2 className="section-title">Detailed Hospitality Assignments</h2>
          </Reveal>
          <div className="mt-10 grid gap-7">
            {hospitalityProjects.map((item, index) => (
              <Reveal key={item.slice(0, 44)} delay={index * 0.05} y={36}>
                <article className="hospitality-cinematic-card section-card-red overflow-hidden p-0">
                  <div className="grid items-stretch md:grid-cols-2">
                    <div className={`p-6 md:p-8 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                      <p className="section-kicker">Assignment {String(index + 1).padStart(2, '0')}</p>
                      <h3 className="mt-2 text-xl font-semibold leading-tight text-slate-900">
                        {assignmentTitle(item)}
                      </h3>
                      <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                        {assignmentDetail(item)}
                      </p>
                    </div>

                    <div className={`hospitality-cinematic-media ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                      <img
                        src={assignmentImage(item, index)}
                        alt={assignmentTitle(item)}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}

export default HospitalityAdvisoryPage
