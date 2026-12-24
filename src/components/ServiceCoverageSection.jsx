import { ArrowRight, MapPin } from 'lucide-react'
import { COVERAGE_CONTENT } from '../data/siteContent'

export default function ServiceCoverageSection() {
  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              {COVERAGE_CONTENT.eyebrow}
            </p>
            <h2
              id="coverage-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              {COVERAGE_CONTENT.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {COVERAGE_CONTENT.subtitle}
            </p>

            <div className="mt-6 border border-[#0F172A] bg-white">
              <div className="border-b border-slate-800 bg-[#0F172A] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-200">
                DISPATCH TOPOLOGY // WESTERN CORRIDOR
              </div>
              <div className="p-5 font-mono text-xs text-[#0F172A]">
                <div className="border border-[#0F172A] bg-[#0F172A] p-3 text-white">
                  <p className="text-[10px] uppercase tracking-wider text-slate-300">
                    MANUFACTURING PLANT
                  </p>
                  <p className="mt-0.5 font-semibold">Thane–Bhiwandi Industrial Belt</p>
                </div>

                <div className="ml-5 h-5 border-l-2 border-[#0F172A]" aria-hidden="true" />

                <div className="grid grid-cols-1 gap-3 border-t-2 border-[#0F172A] pt-3 sm:grid-cols-2">
                  <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <p className="text-[10px] uppercase tracking-wider text-slate-600">
                      DISPATCH ZONE 01
                    </p>
                    <p className="mt-0.5 font-bold text-[#0F172A]">Maharashtra</p>
                  </div>
                  <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <p className="text-[10px] uppercase tracking-wider text-slate-600">
                      DISPATCH ZONE 02
                    </p>
                    <p className="mt-0.5 font-bold text-[#0F172A]">Gujarat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
            <div className="space-y-4">
              {COVERAGE_CONTENT.zones.map((zone) => (
                <div
                  key={zone.code}
                  className="border border-[#E2E8F0] bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {zone.code}
                    </span>
                    <span className="font-mono text-[11px] text-slate-600">{zone.role}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{zone.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {zone.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-[#E2E8F0] bg-white px-5 py-4">
              <p className="font-mono text-xs text-slate-700">
                Confirm delivery pin code &amp; installation scheduling in the RFQ sheet.
              </p>
              <a
                href="#rfq"
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#0F172A] bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 sm:text-sm"
              >
                <span>Go to RFQ Form</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
