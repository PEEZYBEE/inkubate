function CaseStudies({ caseStudies }) {
	return (
		<section id="experience" className="mx-auto w-full max-w-7xl px-6 py-20">
			<div className="mb-10 max-w-3xl">
				<p className="section-kicker">Selected Experience</p>
				<h2 className="section-title">Credibility built from execution in hospitality and corporate finance.</h2>
			</div>
			<div className="grid gap-5">
				{(caseStudies || []).map((caseStudy) => (
					<article key={caseStudy.client} className="section-card-red md:grid md:grid-cols-[0.75fr,1.25fr] md:gap-6">
						<div>
							<p className="text-sm uppercase tracking-widest text-[#DC2626]">{caseStudy.timeline}</p>
							<h3 className="mt-2 text-2xl font-semibold text-slate-900">{caseStudy.client}</h3>
							<span className="mt-3 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-[#DC2626]">
								{caseStudy.sector}
							</span>
						</div>
						<div>
							<p className="font-medium text-slate-900">Mandate</p>
							<p className="mt-1 text-slate-700">{caseStudy.mandate}</p>
							<p className="mt-4 font-medium text-slate-900">Impact</p>
							<p className="mt-1 text-slate-700">{caseStudy.impact}</p>
						</div>
					</article>
				))}
			</div>
		</section>
	)
}

export default CaseStudies
