function About({ approach }) {
	return (
		<section id="approach" className="bg-[#fff5f5] py-20">
			<div className="mx-auto w-full max-w-7xl px-6">
			<div className="mb-10 max-w-3xl">
				<p className="section-kicker">How We Work</p>
				<h2 className="section-title">Decisions built on logic, evidence, and delivery discipline.</h2>
			</div>
			<div className="grid gap-5 md:grid-cols-3">
				{(approach || []).map((pillar) => (
					<article key={pillar.title} className="section-card-red">
						<h3 className="text-xl font-semibold text-slate-900">{pillar.title}</h3>
						<p className="mt-3 leading-relaxed text-slate-700">{pillar.detail}</p>
					</article>
				))}
			</div>
			</div>
		</section>
	)
}

export default About
