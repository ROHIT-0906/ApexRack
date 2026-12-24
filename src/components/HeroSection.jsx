import { CheckSquare, Factory, FileDown, Gauge, Info } from 'lucide-react'
import { BRAND, HERO_CONTENT, RFQ_CONTENT } from '../data/siteContent'
import { getWhatsAppConfig } from '../utils/whatsapp'
import WhatsAppButton from './ui/WhatsAppButton'

export default function HeroSection() {
  const { isConfigured } = getWhatsAppConfig()

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <div className="inline-flex max-w-full items-start gap-2 self-start border border-[#E2E8F0] bg-white px-3 py-1.5 font-mono text-[11px] font-medium uppercase leading-snug tracking-wide text-[#0F172A] sm:items-center sm:text-xs">
              <Factory className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F172A] sm:mt-0" aria-hidden="true" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] xl:text-[2.875rem]"
            >
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {HERO_CONTENT.subheadline}
            </p>

            <div className="mt-6 inline-flex max-w-full items-center gap-2.5 self-start border border-[#E2E8F0] border-l-4 border-l-[#EA580C] bg-white px-3.5 py-2">
              <Gauge className="h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#0F172A] sm:text-sm">
                <span className="text-slate-600">{HERO_CONTENT.loadCalloutLabel} </span>
                <span className="text-[#EA580C]">{HERO_CONTENT.loadCalloutValue}</span>
              </p>
            </div>

            <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <WhatsAppButton
                label={HERO_CONTENT.primaryCtaLabel}
                message={HERO_CONTENT.defaultWhatsAppMessage}
                className="w-full sm:w-auto sm:whitespace-nowrap"
              />
              <a
                href={BRAND.catalogUrl}
                download={BRAND.catalogDownloadName}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#0F172A] bg-white px-4 py-3 text-[13px] font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white sm:w-auto sm:whitespace-nowrap"
              >
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCtaLabel}</span>
              </a>
            </div>

            {!isConfigured && (
              <div
                role="status"
                aria-live="polite"
                className="mt-3 border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-700"
              >
                <p className="flex items-start gap-2">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F172A]" aria-hidden="true" />
                  <span>
                    {RFQ_CONTENT.whatsappUnavailableNote}{' '}
                    <a
                      href="#rfq"
                      className="font-semibold text-[#0F172A] underline underline-offset-2 hover:text-slate-600"
                    >
                      Open RFQ preview
                    </a>
                    .
                  </span>
                </p>
              </div>
            )}

            <ul
              aria-label="Illustrative company credentials"
              className="mt-8 grid grid-cols-1 gap-2 border-t border-[#E2E8F0] pt-6 sm:grid-cols-2"
            >
              {BRAND.credentials.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 border border-[#E2E8F0] bg-white px-3 py-2 font-mono text-xs font-medium text-[#0F172A]"
                >
                  <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#0F172A]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col lg:col-span-5">
            <figure className="flex h-full flex-col border border-[#0F172A] bg-white">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-[#0F172A] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#F8FAFC]">
                <span>{HERO_CONTENT.heroImage.referenceCode}</span>
                <span className="text-slate-300">HIGH-BAY STORAGE</span>
              </div>

              <div className="aspect-[3/2] w-full flex-1 overflow-hidden border-b border-[#E2E8F0] bg-slate-900">
                <img
                  src={HERO_CONTENT.heroImage.src}
                  alt={HERO_CONTENT.heroImage.alt}
                  width={HERO_CONTENT.heroImage.width}
                  height={HERO_CONTENT.heroImage.height}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[#F8FAFC] px-4 py-2.5 font-mono text-[11px] text-slate-600">
                <span>{HERO_CONTENT.heroImage.caption}</span>
                <span>1200×799 WEBP</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
