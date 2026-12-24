import { BRAND, PROOF_BAR_ITEMS } from '../data/siteContent'
import ScrollReveal from './ScrollReveal'

export default function ProofBar() {
  return (
    <section
      id="proof"
      aria-label="Key manufacturing and dispatch metrics"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <h2 className="sr-only">Manufacturing and Dispatch Proof Metrics</h2>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E2E8F0]">
          {PROOF_BAR_ITEMS.map((item, idx) => (
            <ScrollReveal
              as="div"
              key={item.id}
              delay={idx * 90}
              className={`min-w-0 ${idx === 0 ? 'lg:pr-8' : idx === PROOF_BAR_ITEMS.length - 1 ? 'lg:pl-8' : 'lg:px-8'}`}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd
                className={`font-mono text-[1.2rem] font-bold leading-snug tracking-tight sm:text-2xl lg:text-[1.75rem] ${
                  item.isCapacityCallout ? 'text-[#EA580C]' : 'text-[#0F172A]'
                }`}
              >
                {item.value}
              </dd>
              <p className="mt-1 text-xs font-medium text-slate-700 sm:text-sm">{item.label}</p>
            </ScrollReveal>
          ))}
        </dl>

        <p className="mt-5 border-t border-[#E2E8F0] pt-3.5 text-xs leading-relaxed text-slate-600">
          {BRAND.demoDisclosure}
        </p>
      </div>
    </section>
  )
}
