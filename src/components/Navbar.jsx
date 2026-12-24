import { useEffect, useRef, useState } from 'react'
import { FileDown, MapPin, Menu, X } from 'lucide-react'
import { BRAND, HERO_CONTENT, NAV_LINKS } from '../data/siteContent'
import WhatsAppButton from './ui/WhatsAppButton'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)

  const [primaryLocation, dispatchArea] = BRAND.location.split(' | ')
  const primaryParts = primaryLocation.split('Industrial Belt')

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
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="bg-[#0F172A] text-[#F8FAFC] border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <p className="flex items-start gap-2 font-mono text-[10.5px] leading-snug tracking-wide text-slate-200 sm:items-center sm:text-[11px]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 sm:mt-0" aria-hidden="true" />
            <span>
              {primaryParts.length > 1 ? (
                <>
                  {primaryParts[0]}
                  <span className="whitespace-nowrap">Industrial Belt</span>
                  {primaryParts[1]}
                </>
              ) : (
                primaryLocation
              )}
              {dispatchArea && (
                <>
                  <span className="hidden sm:inline"> | </span>
                  <span className="block text-slate-300 sm:inline">{dispatchArea}</span>
                </>
              )}
            </span>
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex min-w-0 shrink-0 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0F172A] bg-[#0F172A] text-[#F8FAFC]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M4 3v18M20 3v18M4 7h16M4 13h16M4 19h16M12 7v12" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
              {BRAND.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-slate-600 xl:block">
              {BRAND.tagline}
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-3.5 xl:gap-4 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#0F172A] transition-colors hover:text-slate-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href={BRAND.catalogUrl}
            download={BRAND.catalogDownloadName}
            aria-label={HERO_CONTENT.secondaryCtaLabel}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap border border-[#0F172A] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white sm:text-sm"
          >
            <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>2026 PDF</span>
          </a>
          <WhatsAppButton
            label="WhatsApp Quote"
            message={HERO_CONTENT.defaultWhatsAppMessage}
            compact
            className="whitespace-nowrap"
          />
        </div>

        <button
          ref={menuToggleRef}
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A] lg:hidden"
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
          className="border-t border-[#E2E8F0] bg-white px-4 py-4 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E2E8F0]">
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
            <WhatsAppButton
              label={HERO_CONTENT.primaryCtaLabel}
              message={HERO_CONTENT.defaultWhatsAppMessage}
              className="w-full"
            />
            <a
              href={BRAND.catalogUrl}
              download={BRAND.catalogDownloadName}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#0F172A] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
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
