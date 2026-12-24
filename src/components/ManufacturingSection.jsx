import { CheckSquare } from 'lucide-react'
import { BRAND, MANUFACTURING_CONTENT } from '../data/siteContent'

export default function ManufacturingSection() {
  return (
    <section
      id="manufacturing"
      aria-labelledby="manufacturing-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              {MANUFACTURING_CONTENT.eyebrow}
            </p>
            <h2
              id="manufacturing-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              {MANUFACTURING_CONTENT.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {MANUFACTURING_CONTENT.intro}
            </p>

            <figure className="mt-6 border border-[#0F172A] bg-[#F8FAFC]">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-[#0F172A] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-200">
                <span>{MANUFACTURING_CONTENT.workshopImage.referenceCode}</span>
                <span>METAL FABRICATION</span>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-900">
                <img
                  src={MANUFACTURING_CONTENT.workshopImage.src}
                  alt={MANUFACTURING_CONTENT.workshopImage.alt}
                  width={MANUFACTURING_CONTENT.workshopImage.width}
                  height={MANUFACTURING_CONTENT.workshopImage.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono text-[11px] text-slate-600">
                <span>{MANUFACTURING_CONTENT.workshopImage.caption}</span>
                <span>THANE–BHIWANDI BELT</span>
              </figcaption>
            </figure>
          </div>

          <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
            <div className="border-t-2 border-t-[#0F172A] border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {MANUFACTURING_CONTENT.capabilities.map((item) => (
                <div
                  key={item.code}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                      {item.code}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F172A]">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 sm:col-span-8">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Supplied Concept Credentials (Unverified Demo Items)
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BRAND.credentials.map((cred) => (
                  <li
                    key={cred}
                    className="flex items-center gap-2 font-mono text-xs font-medium text-[#0F172A]"
                  >
                    <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#0F172A]" aria-hidden="true" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
