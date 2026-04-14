import Reveal from './Reveal'

const trustedBrands = [
  { name: 'Britam', domain: 'britam.com' },
  { name: 'Ascott / Somerset', domain: 'discoverasr.com' },
  { name: 'Hyatt', domain: 'hyatt.com' },
  { name: 'Hilton', domain: 'hilton.com' },
  { name: 'Crowne Plaza', domain: 'crowneplaza.com' },
  { name: 'Maanzoni Hotels', domain: 'maanzoni.co.ke' },
  { name: 'Kenya Commercial Bank (KCB)', domain: 'kcbgroup.com' },
  { name: 'Sarova', domain: 'sarovahotels.com' },
  { name: 'Renaissance Capital', domain: 'rencap.com' },
  { name: 'Norfund', domain: 'norfund.no' },
  { name: 'Umba Microfinance', domain: 'umba.com' },
  { name: 'Meridian Medical Clinics', domain: 'meridianmedicalcentre.co.ke' },
  { name: 'Engineers Board of Kenya', domain: 'ebk.go.ke' },
  { name: 'Mobile Decisioning (MoDe)', domain: 'modefinance.com' },
  { name: 'Metropol Credit Reference Bureau', domain: 'metropol.co.ke' },
  { name: 'Equity Bank', domain: 'equitygroupholdings.com' },
  { name: 'Stanbic Bank', domain: 'stanbicbank.co.ke' },
  { name: 'UBS', domain: 'ubs.com' },
  { name: 'First Africa Capital', domain: 'firstafricacapital.com' },
  { name: 'Dalberg Global Development Advisors', domain: 'dalberg.com' },
  { name: 'PricewaterhouseCoopers (PwC)', domain: 'pwc.com' },
  { name: 'Deloitte', domain: 'deloitte.com' },
  { name: 'Strathmore Research and Consultancy Center', domain: 'strathmore.edu' },
  { name: 'University of Nairobi', domain: 'uonbi.ac.ke' },
  { name: 'Capital FM', domain: 'capitalfm.co.ke' },
  { name: 'Kenya Utalii College', domain: 'utalii.ac.ke' },
  { name: 'Abercrombie & Kent East Africa', domain: 'akdeastafrica.com' },
  { name: 'Eka Hotel', domain: 'ekahotel.com' },
  { name: 'Marriott', domain: 'marriott.com' },
  { name: 'Wyndham', domain: 'wyndhamhotels.com' },
  { name: 'InterContinental', domain: 'ihg.com' },
  { name: 'Accor / Fairmont', domain: 'accor.com' },
  { name: 'Source of the Nile', domain: 'sourceofthenile.co.ug' },
]

const oneLineTrack = [...trustedBrands, ...trustedBrands]

function fontVariant(index) {
  const variants = ['trusted-font-a', 'trusted-font-b', 'trusted-font-c', 'trusted-font-d']
  return variants[index % variants.length]
}

function BrandRun({ items }) {
  return (
    <div className="trusted-row">
      <div className="trusted-track">
        {items.map((brand, index) => (
          <span key={`${brand.name}-${index}`} aria-hidden={index >= items.length / 2} className="trusted-item-wrap">
            <span className={`trusted-item trusted-name ${fontVariant(index)}`}>{brand.name}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function TrustedBy() {
  return (
    <section className="bg-white px-6 py-12 md:py-14">
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DC2626]">Trusted By</p>
          <div className="mt-3 h-[2px] w-16 bg-[#DC2626]" aria-hidden="true" />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="trusted-band mt-6" role="list" aria-label="Organizations Inkubate has worked with">
            <BrandRun items={oneLineTrack} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default TrustedBy
