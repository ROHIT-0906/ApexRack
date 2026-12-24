import { AlertCircle } from 'lucide-react'
import { BRAND, PROOF_BAR_ITEMS } from '../data/siteContent'

export default function ProofBar() {
  return (
    <section
      id="proof"
      aria-label="Key manufacturing and dispatch specifications"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="sr-only">Manufacturing and Dispatch Proof Metrics</h2>
        <div className="grid grid-cols-1 gap-px border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_BAR_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`flex min-w-0 flex-col justify-between bg-[#F8FAFC] p-5 sm:p-6 ${
                item.isCapacityCallout ? 'border-t-2 border-t-[#EA580C]' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-600">
                  METRIC // {item.code}
                </span>
                {item.isCapacityCallout && (
                  <span className="border border-[#EA580C] bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F172A]">
                    Load Rating
                  </span>
                )}
              </div>

              <div className="mt-3">
                <p
                  className={`font-mono text-xl font-bold tracking-tight sm:text-2xl ${
                    item.isCapacityCallout ? 'text-[#EA580C]' : 'text-[#0F172A]'
                  }`}
                >
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          role="note"
          aria-label="Demonstration disclosure"
          className="mt-4 flex items-start gap-2.5 border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-slate-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#0F172A]">Demo Disclosure:</strong>{' '}
            {BRAND.demoDisclosure}
          </p>
        </div>
      </div>
    </section>
  )
}
