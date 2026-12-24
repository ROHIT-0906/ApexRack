import { BRAND, NAV_LINKS } from '../data/siteContent'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-slate-800 pb-8 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-5">
            <p className="text-base font-bold tracking-tight text-white">{BRAND.name}</p>
            <p className="mt-1 text-sm text-slate-300">{BRAND.tagline}</p>
            <p className="mt-3 font-mono text-xs leading-relaxed text-slate-400">
              {BRAND.location}
            </p>
          </div>

          <div className="md:col-span-6 lg:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="whitespace-nowrap text-slate-300 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Engineering &amp; Capacity Notice
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {BRAND.capacityDisclaimer}
            </p>
            <a
              href={BRAND.catalogUrl}
              download={BRAND.catalogDownloadName}
              className="mt-4 inline-flex items-center border border-slate-600 px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:border-white"
            >
              Download 2026 Catalog (PDF)
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 font-mono text-[11px] leading-relaxed text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{BRAND.demoDisclosure}</p>
          <p className="shrink-0">{BRAND.name}</p>
        </div>
      </div>
    </footer>
  )
}
