function Team({ team }) {
	return (
		<section id="team" className="bg-[#fff5f5] py-20">
			<div className="mx-auto w-full max-w-7xl px-6">
			<div className="mb-10 max-w-3xl">
				<p className="section-kicker">Leadership</p>
				<h2 className="section-title">A senior team with deep transaction and development experience.</h2>
			</div>
			<div className="grid gap-5 md:grid-cols-3">
				{(team || []).map((member) => (
					<article key={member.name} className="section-card-red">
						<h3 className="text-xl font-semibold text-slate-900">{member.name}</h3>
						<p className="mt-1 text-sm uppercase tracking-wide text-[#DC2626]">{member.role}</p>
						<p className="mt-4 text-slate-700">{member.bio}</p>
						<ul className="mt-4 space-y-2 text-sm text-slate-700">
							{(member.highlights || []).map((item) => (
								<li key={item} className="flex items-start gap-2">
									<span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
			</div>
		</section>
	)
}

export default Team
