function Hero({ profile }) {
	return (
		<section id="top" className="relative overflow-hidden border-b border-red-100 bg-white px-6 pb-16 pt-12 md:pb-24 md:pt-20">
			<div className="hero-orb" aria-hidden="true" />
			<div className="hero-grid" aria-hidden="true" />
			<div className="mx-auto grid w-full max-w-7xl gap-10 md:grid-cols-[1.1fr,0.9fr] md:items-end">
				<div>
					<p className="mb-4 inline-block rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#DC2626]">
						Boutique Advisory Firm
					</p>
					<h1 className="text-balance text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
						{profile?.tagline || 'Advisory. Strategy. Transaction Support. Capital Raising.'}
					</h1>
					<p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700">
						{profile?.description}
					</p>
					<p className="mt-4 max-w-2xl text-base text-slate-600">{profile?.heroStatement}</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<a
							href="#experience"
							className="rounded-full bg-[#DC2626] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
						>
							Explore Track Record
						</a>
						<a
							href="#contact"
							className="rounded-full border border-red-300 px-6 py-3 text-sm font-semibold text-[#DC2626] transition hover:border-red-500"
						>
							Talk to Inkubate
						</a>
					</div>
				</div>
				<div className="grid gap-3 sm:grid-cols-2">
					{(profile?.metrics || []).map((metric) => (
						<article key={metric.label} className="rounded-2xl border border-red-100 bg-white p-5 shadow-[0_10px_30px_rgba(220,38,38,0.08)]">
							<p className="text-xs uppercase tracking-widest text-slate-500">{metric.label}</p>
							<p className="mt-1 text-xl font-semibold text-slate-900">{metric.value}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}

export default Hero
