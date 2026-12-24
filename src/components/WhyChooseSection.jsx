import { Clock, Factory, Ruler, Truck, Wrench } from 'lucide-react'
import { WHY_CHOOSE_CONTENT } from '../data/siteContent'

const ICON_MAP = {
  factory: Factory,
  ruler: Ruler,
  clock: Clock,
  wrench: Wrench,
  truck: Truck,
}

export default function WhyChooseSection() {
  return (
    <section
      id="why-apexrack"
      aria-labelledby="why-apexrack-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              {WHY_CHOOSE_CONTENT.eyebrow}
            </p>
            <h2
              id="why-apexrack-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              {WHY_CHOOSE_CONTENT.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-700 lg:text-right">
            {WHY_CHOOSE_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px border border-[#E2E8F0] bg-[#E2E8F0] md:grid-cols-2 lg:grid-cols-6">
          {WHY_CHOOSE_CONTENT.pillars.map((pillar, index) => {
            const Icon = ICON_MAP[pillar.icon] || Factory
            const spanClass =
              index < 2
                ? 'lg:col-span-3'
                : index === 4
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2'

            return (
              <div
                key={pillar.code}
                className={`flex min-w-0 flex-col justify-between bg-white p-6 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                    <span className="font-mono text-xs font-semibold tracking-wider text-slate-600">
                      SPEC // {pillar.code}
                    </span>
                    <Icon className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {pillar.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
