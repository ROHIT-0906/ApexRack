import { Info } from 'lucide-react'
import { PROCESS_CONTENT } from '../data/siteContent'

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
            {PROCESS_CONTENT.eyebrow}
          </p>
          <h2
            id="process-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {PROCESS_CONTENT.heading}
          </h2>
        </div>

        <div
          role="note"
          aria-label="Illustrative workflow distinction"
          className="mt-5 flex items-start gap-2.5 border border-[#E2E8F0] border-l-4 border-l-[#0F172A] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-slate-700"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
          <p>{PROCESS_CONTENT.disclaimer}</p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-px border border-[#E2E8F0] bg-[#E2E8F0] md:grid-cols-2 lg:grid-cols-5">
          {PROCESS_CONTENT.steps.map((item, idx) => (
            <li
              key={item.step}
              className={`flex min-w-0 flex-col bg-[#F8FAFC] p-5 ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                <span className="inline-flex h-7 min-w-[2.25rem] items-center justify-center bg-[#0F172A] px-2 font-mono text-xs font-bold text-white">
                  {item.step}
                </span>
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-600">
                  STEP {item.step}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold leading-snug text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
