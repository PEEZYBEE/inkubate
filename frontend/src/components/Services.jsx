function Services({ services }) {
	return (
		<section id="services" className="mx-auto w-full max-w-7xl px-6 py-20">
			<div className="mb-10 max-w-3xl">
				<p className="section-kicker">Service Lines</p>
				<h2 className="section-title">From feasibility and valuation to transaction close and execution.</h2>
			</div>
			<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
				{(services || []).map((service) => (
					<article key={service.title} className="section-card-red">
						<h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
						<p className="mt-3 text-slate-600">{service.summary}</p>
						<ul className="mt-4 space-y-2">
							{(service.outcomes || []).map((item) => (
								<li key={item} className="flex items-start gap-2 text-sm text-slate-700">
									<span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</section>
	)
}

export default Services
