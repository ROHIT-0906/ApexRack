import { BRAND, RFQ_CONTENT } from '../data/siteContent'
import RFQForm from './RFQForm'
import ScrollReveal from './ScrollReveal'

export default function RFQSection({ selectedProductId, onProductChange }) {
  return (
    <section
      id="rfq"
      aria-labelledby="rfq-heading"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <ScrollReveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                {RFQ_CONTENT.eyebrow}
              </p>
              <h2
                id="rfq-heading"
                className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                {RFQ_CONTENT.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {RFQ_CONTENT.subtitle}
              </p>

              <p className="mt-6 border-t border-[#E2E8F0] pt-5 font-mono text-xs leading-relaxed text-slate-600">
                {BRAND.location}
              </p>
            </ScrollReveal>

            <ScrollReveal
              as="p"
              delay={0}
              role="note"
              aria-label="Portfolio demonstration notice"
              className="mt-5 border-l-2 border-l-[#0F172A] pl-3.5 text-xs leading-relaxed text-slate-600"
            >
              {RFQ_CONTENT.portfolioNotice}
            </ScrollReveal>
          </div>

          <div className="min-w-0 lg:col-span-7">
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
