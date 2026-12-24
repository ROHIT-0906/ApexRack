import { useEffect, useRef, useState } from 'react'
import { FileDown, Menu, X } from 'lucide-react'
import { BRAND, HERO_CONTENT, NAV_LINKS } from '../data/siteContent'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)

  useEffect(() => {
    if (!mobileMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex min-w-0 shrink-0 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] lg:gap-3"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#0F172A] text-[#F8FAFC] lg:h-9 lg:w-9"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 lg:h-5 lg:w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M4 3v18M20 3v18M4 7h16M4 13h16M4 19h16M12 7v12" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-[#0F172A] md:text-base lg:text-lg">
              {BRAND.name}
            </span>
            <span className="hidden truncate font-mono text-[10.5px] tracking-wide text-slate-600 xl:block">
              {BRAND.tagline}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 md:flex lg:gap-7 xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#0F172A] transition-colors hover:text-slate-600 lg:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center md:flex">
          <a
            href="#rfq"
            className="inline-flex min-h-[38px] items-center justify-center whitespace-nowrap border border-[#0F172A] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white lg:min-h-[40px] lg:px-4 lg:py-2 lg:text-sm"
          >
            Get Quote
          </a>
        </div>

        <button
          ref={menuToggleRef}
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A] md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E2E8F0] bg-white px-4 py-4 sm:px-6 md:hidden"
        >
          <p className="mb-3 font-mono text-[11px] leading-relaxed text-slate-600">
            {BRAND.tagline}
          </p>
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4">
            <a
              href="#rfq"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center border border-[#0F172A] bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Get Quote
            </a>
            <a
              href={BRAND.catalogUrl}
              download={BRAND.catalogDownloadName}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-medium text-[#334155] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
            >
              <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{HERO_CONTENT.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
