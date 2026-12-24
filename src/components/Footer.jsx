import { BRAND, NAV_LINKS } from '../data/siteContent'
import ScrollReveal from './ScrollReveal'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-slate-800 pb-10 md:grid-cols-12">
          <ScrollReveal delay={0} className="min-w-0 md:col-span-12 lg:col-span-5">
            <p className="text-base font-bold tracking-tight text-white">{BRAND.name}</p>
            <p className="mt-1.5 text-sm text-slate-300">{BRAND.tagline}</p>
            <p className="mt-4 font-mono text-xs leading-relaxed text-slate-400">
              {BRAND.location}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={85} className="min-w-0 md:col-span-5 lg:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={170} className="min-w-0 md:col-span-7 lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              2026 Specification Catalog
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {BRAND.capacityDisclaimer}
            </p>
            <a
              href={BRAND.catalogUrl}
              download={BRAND.catalogDownloadName}
              className="mt-4 inline-flex min-h-[40px] items-center border border-slate-500 px-3.5 py-2 font-mono text-xs font-medium text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Download 2026 Catalog (PDF)
            </a>
          </ScrollReveal>
        </div>

        <div className="mt-6 flex flex-col gap-3 font-mono text-[11px] leading-relaxed text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{BRAND.demoDisclosure}</p>
          <p className="shrink-0 text-slate-300">{BRAND.name}</p>
        </div>
      </div>
    </footer>
  )
}
