function DeliveryModel({ tasks }) {
  return (
    <section id="delivery-model" className="mx-auto w-full max-w-7xl px-6 py-20">
      <div className="mb-10 max-w-3xl">
        <p className="section-kicker">Execution Framework</p>
        <h2 className="section-title">Eight interlinked tasks that move projects from concept to stable performance.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {(tasks || []).map((task) => (
          <article key={task.title} className="section-card-red">
            <h3 className="text-base font-semibold text-slate-900">{task.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{task.objective}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DeliveryModel
