import Reveal from './Reveal'

function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="border-b border-red-100 bg-gradient-to-br from-white via-red-50/60 to-white px-6 py-14 md:py-20">
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <p className="section-kicker">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-700">{description}</p>
        </Reveal>
      </div>
    </section>
  )
}

export default PageHeader
