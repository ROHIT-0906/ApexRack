import { FileDown, MessageSquare } from 'lucide-react'
import { BRAND, HERO_CONTENT } from '../data/siteContent'
import ScrollReveal from './ScrollReveal'

export default function HeroSection() {
  const handleScrollToRfq = (event) => {
    const rfqElement = document.getElementById('rfq')
    if (!rfqElement) return

    event.preventDefault()
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    rfqElement.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-14">
          <div className="flex min-w-0 flex-col justify-center">
            <ScrollReveal
              as="h1"
              id="hero-heading"
              className="max-w-[20ch] text-3xl font-bold leading-[1.12] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.35rem] xl:text-[2.75rem]"
            >
              {HERO_CONTENT.headline}
            </ScrollReveal>

            <ScrollReveal
              as="p"
              delay={90}
              className="mt-4 max-w-xl text-base leading-relaxed text-slate-700 sm:mt-5 sm:text-lg"
            >
              {HERO_CONTENT.subheadline}
            </ScrollReveal>

            <ScrollReveal
              delay={160}
              className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <a
                href="#rfq"
                onClick={handleScrollToRfq}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-6 py-3.5 text-sm font-bold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:shadow-[inset_0_0_0_1px_#0F172A] active:border-[#0F172A] active:shadow-[inset_0_0_0_2px_#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto sm:whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                <span>{HERO_CONTENT.primaryCtaLabel}</span>
              </a>

              <a
                href={BRAND.catalogUrl}
                download={BRAND.catalogDownloadName}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#CBD5E1] bg-transparent px-5 py-3 text-sm font-medium text-[#334155] transition-colors hover:border-[#0F172A] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto sm:whitespace-nowrap"
              >
                <FileDown className="h-4 w-4 shrink-0 text-[#334155]" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCtaLabel}</span>
              </a>
            </ScrollReveal>
          </div>

          <div className="min-w-0">
            <ScrollReveal as="figure" delay={110} className="border border-[#E2E8F0] bg-white">
              <div className="overflow-hidden bg-slate-100">
                <img
                  src={HERO_CONTENT.heroImage.src}
                  alt={HERO_CONTENT.heroImage.alt}
                  width={HERO_CONTENT.heroImage.width}
                  height={HERO_CONTENT.heroImage.height}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="h-[260px] w-full object-cover object-[center_bottom] sm:h-[360px] lg:h-[430px] lg:max-h-[460px] xl:h-[455px]"
                />
              </div>
              <figcaption className="border-t border-[#E2E8F0] px-4 py-2 font-mono text-[10.5px] leading-relaxed text-slate-600">
                {HERO_CONTENT.heroImage.caption}
              </figcaption>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
