import { MapPin } from 'lucide-react'
import { PROCESS_COVERAGE_CONTENT } from '../data/siteContent'
import ScrollReveal from './ScrollReveal'

export default function ProcessCoverageSection() {
  return (
    <section
      id="process-coverage"
      aria-labelledby="process-coverage-heading"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
            {PROCESS_COVERAGE_CONTENT.eyebrow}
          </p>
          <h2
            id="process-coverage-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {PROCESS_COVERAGE_CONTENT.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            {PROCESS_COVERAGE_CONTENT.subtitle}
          </p>
        </ScrollReveal>

        <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-8 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_COVERAGE_CONTENT.steps.map((item, idx) => (
            <ScrollReveal as="li" key={item.step} delay={idx * 90} className="min-w-0">
              <p className="font-mono text-sm font-bold text-[#0F172A]">{item.step}</p>
              <h3 className="mt-2 text-base font-bold leading-snug tracking-tight text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {item.description}
              </p>
            </ScrollReveal>
          ))}
        </ol>

        <p className="mt-8 text-xs leading-relaxed text-slate-600">
          {PROCESS_COVERAGE_CONTENT.workflowDisclaimer}
        </p>

        <div className="mt-12 border-t border-[#E2E8F0] pt-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <ScrollReveal className="min-w-0 lg:col-span-4">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0F172A]" aria-hidden="true" />
                <span>{PROCESS_COVERAGE_CONTENT.coverageEyebrow}</span>
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-[#0F172A]">
                {PROCESS_COVERAGE_CONTENT.coverageHeading}
              </h3>
            </ScrollReveal>

            <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8 lg:border-l lg:border-[#E2E8F0] lg:pl-8">
              {PROCESS_COVERAGE_CONTENT.zones.map((zone, idx) => (
                <ScrollReveal key={zone.title} delay={idx * 90} className="min-w-0">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-600">
                    {zone.tag}
                  </p>
                  <p className="mt-1.5 text-base font-bold text-[#0F172A]">{zone.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {zone.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
