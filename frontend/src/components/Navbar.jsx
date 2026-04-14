import { NavLink } from 'react-router-dom'

const links = [
	{ to: '/', label: 'Home' },
	{ to: '/services', label: 'Services' },
	{ to: '/services/hospitality-advisory', label: 'Hospitality' },
	{ to: '/services/financial-modeling-transaction-support', label: 'Financial Modeling' },
	{ to: '/experience', label: 'Experience' },
	{ to: '/projects', label: 'Projects' },
	{ to: '/team', label: 'Team' },
	{ to: '/insights', label: 'Insights' },
	{ to: '/contact', label: 'Contact' },
]

function Navbar() {
	return (
		<header className="sticky top-0 z-40 border-b border-red-100 bg-white/95 backdrop-blur-md">
			<nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
				<NavLink to="/" className="text-xl font-bold tracking-tight text-slate-900">
					Inkubate Ltd
				</NavLink>
				<ul className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex">
					{links.map((link) => (
						<li key={link.label}>
							<NavLink
								to={link.to}
								className={({ isActive }) =>
									`transition hover:text-[#DC2626] ${isActive ? 'text-[#DC2626]' : ''}`
								}
							>
								{link.label}
							</NavLink>
						</li>
					))}
				</ul>
				<NavLink
					to="/contact"
					className="rounded-full bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
				>
					Work With Us
				</NavLink>
			</nav>
		</header>
	)
}

export default Navbar
