import { NavLink } from 'react-router-dom'
import useSiteContent from '../hooks/useSiteContent'

const pageLinks = [
	{ to: '/services', label: 'Services' },
	{ to: '/experience', label: 'Experience' },
	{ to: '/team', label: 'Team' },
	{ to: '/contact', label: 'Contact' },
]

function Footer() {
	const { content } = useSiteContent()
	const profile = content?.profile
	const services = content?.services || []

	// Get first 4 services for footer display
	const featuredServices = services.slice(0, 4)

	return (
		<footer className="border-t-4 border-[#DC2626] bg-slate-50 px-6 py-16">
			<div className="mx-auto w-full max-w-7xl">
				{/* Main content grid */}
				<div className="grid gap-12 md:grid-cols-4 lg:gap-8">
					{/* Company info */}
					<div>
						<p className="text-lg font-bold text-slate-900">{profile?.name}</p>
						<p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#DC2626]">About</p>
						<p className="mt-2 text-sm leading-relaxed text-slate-700">{profile?.tagline}</p>
						<p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#DC2626]">By the Numbers</p>
						<ul className="mt-2 space-y-1 text-xs text-slate-600">
							{profile?.metrics?.slice(0, 2).map((metric, idx) => (
								<li key={idx}>
									<span className="font-semibold text-slate-900">{metric.value}</span> {metric.label}
								</li>
							))}
						</ul>
					</div>

					{/* Services */}
					<div>
						<p className="text-sm font-bold uppercase tracking-wider text-slate-900">Services</p>
						<ul className="mt-4 space-y-2">
							{featuredServices.map((service) => (
								<li key={service.title}>
									<NavLink
										to="/services"
										className="text-sm text-slate-700 transition hover:text-[#DC2626] hover:font-semibold"
									>
										{service.title}
									</NavLink>
								</li>
							))}
							{services.length > 4 && (
								<li>
									<NavLink to="/services" className="text-xs font-semibold text-[#DC2626] transition hover:underline">
										View all services →
									</NavLink>
								</li>
							)}
						</ul>
					</div>

					{/* Quick Links */}
					<div>
						<p className="text-sm font-bold uppercase tracking-wider text-slate-900">Explore</p>
						<ul className="mt-4 space-y-2">
							{pageLinks.map((link) => (
								<li key={link.to}>
									<NavLink to={link.to} className="text-sm text-slate-700 transition hover:text-[#DC2626] hover:font-semibold">
										{link.label}
									</NavLink>
								</li>
							))}
						</ul>
					</div>

					{/* Contact Info */}
					<div>
						<p className="text-sm font-bold uppercase tracking-wider text-slate-900">Get in Touch</p>
						<div className="mt-4 space-y-3 text-xs text-slate-700">
							<div>
								<p className="font-semibold text-slate-900">{profile?.contact?.address}</p>
								<p className="mt-1">{profile?.contact?.poBox}</p>
							</div>
							<div>
								<p className="font-semibold text-slate-900">Phone</p>
								<p className="mt-1">{profile?.contact?.officePhone}</p>
								<p className="mt-1">{profile?.contact?.mobilePhone}</p>
							</div>
							<div>
								<p className="font-semibold text-slate-900">Email</p>
								<a href={`mailto:${profile?.contact?.email}`} className="mt-1 text-[#DC2626] transition hover:underline">
									{profile?.contact?.email}
								</a>
							</div>
						</div>
					</div>
				</div>

				{/* Divider */}
				<div className="mt-12 border-t border-slate-200" />

				{/* Footer bottom */}
				<div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-600 md:flex-row">
					<p>© {new Date().getFullYear()} Inkubate Ltd. All rights reserved.</p>
					<p>Boutique advisory for complex investments in hospitality, real estate & corporate finance.</p>
				</div>
			</div>
		</footer>
	)
}

export default Footer
