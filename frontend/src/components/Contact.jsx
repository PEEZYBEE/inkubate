import { useState } from 'react'

import { sendContactMessage } from '../services/api'

const initialForm = {
	name: '',
	email: '',
	phone: '',
	message: '',
}

function Contact({ profile }) {
	const [form, setForm] = useState(initialForm)
	const [state, setState] = useState({ loading: false, error: '', success: '' })

	function onChange(event) {
		const { name, value } = event.target
		setForm((prev) => ({ ...prev, [name]: value }))
	}

	async function onSubmit(event) {
		event.preventDefault()
		setState({ loading: true, error: '', success: '' })
		try {
			const response = await sendContactMessage(form)
			setState({ loading: false, error: '', success: response.message || 'Message sent.' })
			setForm(initialForm)
		} catch (error) {
			setState({
				loading: false,
				error: error.response?.data?.error || 'Unable to submit your request right now.',
				success: '',
			})
		}
	}

	return (
		<section id="contact" className="mx-auto w-full max-w-7xl px-6 py-20">
			<div className="grid gap-6 md:grid-cols-[0.9fr,1.1fr]">
				<article className="section-card-red">
					<p className="section-kicker">Contact</p>
					<h2 className="section-title !text-3xl">Let us pressure-test your next investment decision.</h2>
					<p className="mt-4 text-slate-700">{profile?.contact?.address}</p>
					<p className="mt-2 text-slate-700">{profile?.contact?.poBox}</p>
					<p className="mt-3 text-slate-700">
						<span className="font-semibold text-slate-900">Tel: (Office): </span>
						{profile?.contact?.officePhone}
					</p>
					<p className="mt-2 text-slate-700">
						<span className="font-semibold text-slate-900">Tel: (Mobile) </span>
						{profile?.contact?.mobilePhone}
					</p>
					<a className="mt-3 inline-block text-[#DC2626] hover:text-[#b91c1c]" href={`mailto:${profile?.contact?.email}`}>
						{profile?.contact?.email}
					</a>
				</article>

				<form onSubmit={onSubmit} className="section-card-red space-y-4">
					<label className="block">
						<span className="mb-2 block text-sm text-slate-700">Name</span>
						<input name="name" value={form.name} onChange={onChange} required className="form-input" />
					</label>
					<label className="block">
						<span className="mb-2 block text-sm text-slate-700">Email</span>
						<input type="email" name="email" value={form.email} onChange={onChange} required className="form-input" />
					</label>
					<label className="block">
						<span className="mb-2 block text-sm text-slate-700">Phone (optional)</span>
						<input name="phone" value={form.phone} onChange={onChange} className="form-input" />
					</label>
					<label className="block">
						<span className="mb-2 block text-sm text-slate-700">Project Brief</span>
						<textarea
							name="message"
							rows="5"
							value={form.message}
							onChange={onChange}
							required
							className="form-input resize-none"
						/>
					</label>

					{state.error ? <p className="text-sm text-rose-600">{state.error}</p> : null}
					{state.success ? <p className="text-sm text-emerald-700">{state.success}</p> : null}

					<button
						disabled={state.loading}
						className="rounded-full bg-[#DC2626] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c] disabled:opacity-70"
						type="submit"
					>
						{state.loading ? 'Submitting...' : 'Submit Inquiry'}
					</button>
				</form>
			</div>
		</section>
	)
}

export default Contact
