function VerticalTaskSteps({ steps }) {
  return (
    <div className="rounded-2xl border border-red-100 bg-white p-6 md:p-8">
      <ol className="space-y-4">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1

          return (
            <li key={step.title} className="relative flex gap-4 pb-2">
              <div className="relative flex w-10 shrink-0 justify-center">
                <span className="z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#DC2626] text-sm font-bold text-white">
                  {index + 1}
                </span>
                {!isLast ? <span className="absolute top-8 h-[calc(100%+0.9rem)] w-px bg-red-200" aria-hidden="true" /> : null}
              </div>

              <div className="pt-1">
                <h3 className="text-base font-bold text-slate-900 md:text-lg">{step.title}</h3>
                {step.description ? <p className="mt-1 text-sm text-slate-700">{step.description}</p> : null}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default VerticalTaskSteps
