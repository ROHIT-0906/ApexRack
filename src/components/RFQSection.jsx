import { CheckSquare, Info, MapPin } from 'lucide-react'
import { BRAND, RFQ_CONTENT } from '../data/siteContent'
import RFQForm from './RFQForm'

export default function RFQSection({ selectedProductId, onProductChange }) {
  return (
    <section
      id="rfq"
      aria-labelledby="rfq-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              {RFQ_CONTENT.eyebrow}
            </p>
            <h2
              id="rfq-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              {RFQ_CONTENT.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {RFQ_CONTENT.subtitle}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-6">
              {RFQ_CONTENT.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]"
                >
                  <CheckSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <p className="flex items-start gap-2 font-mono text-xs leading-relaxed text-[#0F172A]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                <span>{BRAND.location}</span>
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div
              role="note"
              aria-label="Portfolio demonstration notice"
              className="mb-4 flex items-start gap-2.5 border border-[#E2E8F0] border-l-4 border-l-[#0F172A] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
              <p>{RFQ_CONTENT.portfolioNotice}</p>
            </div>

            <RFQForm
              selectedProductId={selectedProductId}
              onProductChange={onProductChange}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
