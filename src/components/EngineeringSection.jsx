import { BRAND, ENGINEERING_CONTENT } from '../data/siteContent'
import ScrollReveal from './ScrollReveal'

export default function EngineeringSection() {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="bg-[#0F172A] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="min-w-0 lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {ENGINEERING_CONTENT.eyebrow}
            </p>
            <h2
              id="engineering-heading"
              className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              {ENGINEERING_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {ENGINEERING_CONTENT.intro}
            </p>

            <ul
              aria-label="Illustrative plant capabilities"
              className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-slate-800 pt-6 font-mono text-xs text-slate-200 sm:grid-cols-2"
            >
              {BRAND.credentials.map((credential) => (
                <li key={credential} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#EA580C]" aria-hidden="true" />
                  <span>{credential}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <div className="min-w-0 lg:col-span-6">
            <ScrollReveal as="figure" delay={100} className="border border-[#334155] bg-slate-900">
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img
                  src={ENGINEERING_CONTENT.workshopImage.src}
                  alt={ENGINEERING_CONTENT.workshopImage.alt}
                  width={ENGINEERING_CONTENT.workshopImage.width}
                  height={ENGINEERING_CONTENT.workshopImage.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#334155] px-4 py-2 font-mono text-[11px] text-slate-400">
                {ENGINEERING_CONTENT.workshopImage.caption}
              </figcaption>
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-slate-800 pt-10 md:grid-cols-2">
          {ENGINEERING_CONTENT.pillars.map((pillar, idx) => (
            <ScrollReveal
              key={pillar.code}
              delay={(idx % 2) * 90}
              className="min-w-0 border-t border-slate-700 pt-5"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                {pillar.code}
              </p>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {pillar.detail}
              </p>
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-10 border-t border-slate-800 pt-5 font-mono text-[11px] leading-relaxed text-slate-400">
          {BRAND.demoDisclosure}
        </p>
      </div>
    </section>
  )
}
