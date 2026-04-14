import { NavLink } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-7xl flex-col items-center justify-center px-6 text-center">
      <p className="section-kicker">404</p>
      <h1 className="mt-2 text-4xl font-semibold text-slate-900">Page Not Found</h1>
      <p className="mt-3 max-w-xl text-slate-700">The page you requested is not available. Return to the homepage to continue browsing Inkubate.</p>
      <NavLink to="/" className="mt-6 rounded-full bg-[#DC2626] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]">
        Back to Home
      </NavLink>
    </section>
  )
}

export default NotFoundPage
