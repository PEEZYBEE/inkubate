import Reveal from './Reveal'

function ProjectGallery({ title, description, items }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <Reveal>
        <p className="section-kicker">Project Gallery</p>
        <h2 className="section-title">{title}</h2>
        <p className="mt-3 max-w-3xl text-slate-700">{description}</p>
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal key={item.name} delay={index * 0.04}>
            <article className="section-card-red overflow-hidden p-0">
              <img src={item.image} alt={item.name} className="h-52 w-full object-cover" loading="lazy" />
              <div className="p-5">
                <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-700">{item.caption}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default ProjectGallery
