import { useState } from 'react'
import { AlertCircle, Check, ChevronDown, Copy, MessageSquare } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { RFQ_LOAD_OPTIONS } from '../data/siteContent'
import {
  buildWhatsAppUrl,
  formatRfqMessage,
  getWhatsAppConfig,
} from '../utils/whatsapp'

export default function RFQForm({ selectedProductId = '', onProductChange }) {
  const [qtyArea, setQtyArea] = useState('')
  const [load, setLoad] = useState('')
  const [location, setLocation] = useState('')
  const [contact, setContact] = useState('')
  const [errors, setErrors] = useState({})
  const [generatedPreview, setGeneratedPreview] = useState(null)
  const [copied, setCopied] = useState(false)

  const { isConfigured } = getWhatsAppConfig()
  const systemIdError = selectedProductId ? undefined : errors.systemId

  const validateFields = () => {
    const nextErrors = {}

    if (!selectedProductId) {
      nextErrors.systemId = 'Please select the required racking or storage system.'
    }
    if (!qtyArea.trim()) {
      nextErrors.qtyArea = 'Please enter approximate warehouse area or bay/unit quantity.'
    }
    if (!load) {
      nextErrors.load = 'Please select the required load per shelf or level.'
    }
    if (location.trim().length < 2) {
      nextErrors.location = 'Please enter your delivery & installation city or pin code.'
    }
    if (contact.trim().length < 2) {
      nextErrors.contact = 'Please enter your name and company name.'
    }

    return nextErrors
  }

  const handleSystemSelect = (value) => {
    if (onProductChange) {
      onProductChange(value)
    }
    setErrors((prev) => ({ ...prev, systemId: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateFields()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setGeneratedPreview(null)
      return
    }

    const selectedProduct = PRODUCTS.find((item) => item.id === selectedProductId)
    const systemName = selectedProduct ? selectedProduct.name : selectedProductId

    const rawMessage = formatRfqMessage({
      system: systemName,
      qtyArea: qtyArea.trim(),
      load,
      location: location.trim(),
      contact: contact.trim(),
    })

    const encodedMessage = encodeURIComponent(rawMessage)
    const whatsappUrl = buildWhatsAppUrl(rawMessage)

    setGeneratedPreview({
      rawMessage,
      encodedMessage,
      whatsappUrl,
    })
    setCopied(false)

    if (isConfigured && whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }
  }

  const handleCopyMessage = async () => {
    const text = generatedPreview?.rawMessage
    if (!text) return

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        return
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const success = document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(success)
    } catch {
      setCopied(false)
    }
  }

  const activeErrors = { ...errors, systemId: systemIdError }
  const errorCount = Object.values(activeErrors).filter(Boolean).length

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Bulk racking WhatsApp quotation form"
      className="border border-[#0F172A] bg-white p-5 sm:p-7"
    >
      <div className="border-b border-[#E2E8F0] pb-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
          RFQ SPECIFICATION SHEET
        </p>
        <p className="mt-1 text-sm text-slate-600">
          All five fields are required to generate a formatted engineering quotation inquiry.
        </p>
      </div>

      {errorCount > 0 && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 border border-[#B91C1C] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#0F172A]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
          <span>
            Please complete the {errorCount} highlighted required field{errorCount > 1 ? 's' : ''}{' '}
            below before generating your inquiry.
          </span>
        </div>
      )}

      <div className="mt-5 space-y-5">
        <div>
          <label
            htmlFor="rfq-system"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            1. System Required <span className="text-[#B91C1C]">*</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="rfq-system"
              name="system"
              value={selectedProductId}
              onChange={(e) => handleSystemSelect(e.target.value)}
              aria-invalid={Boolean(systemIdError)}
              aria-describedby={systemIdError ? 'rfq-system-error' : undefined}
              className={`h-[44px] w-full appearance-none border bg-[#F8FAFC] py-2.5 pl-3 pr-10 text-sm text-[#0F172A] ${
                systemIdError ? 'border-[#B91C1C]' : 'border-[#E2E8F0]'
              }`}
            >
              <option value="">Select a racking or storage system</option>
              {PRODUCTS.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]"
              aria-hidden="true"
            />
          </div>
          {systemIdError && (
            <p id="rfq-system-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
              {systemIdError}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-qty"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            2. Approx. Warehouse Area or{' '}
            <span className="whitespace-nowrap">
              Quantity <span className="text-[#B91C1C]">*</span>
            </span>
          </label>
          <input
            id="rfq-qty"
            name="qtyArea"
            type="text"
            value={qtyArea}
            onChange={(e) => {
              setQtyArea(e.target.value)
              setErrors((prev) => ({ ...prev, qtyArea: undefined }))
            }}
            placeholder="e.g. 2,000 sq. ft or 20 Bays"
            aria-invalid={Boolean(errors.qtyArea)}
            aria-describedby={errors.qtyArea ? 'rfq-qty-error' : undefined}
            className={`mt-1.5 block min-h-[44px] w-full border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-500 ${
              errors.qtyArea ? 'border-[#B91C1C]' : 'border-[#E2E8F0]'
            }`}
          />
          {errors.qtyArea && (
            <p id="rfq-qty-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
              {errors.qtyArea}
            </p>
          )}
        </div>

        <fieldset
          aria-invalid={Boolean(errors.load)}
          aria-describedby={errors.load ? 'rfq-load-error' : undefined}
        >
          <legend className="block text-sm font-semibold text-[#0F172A]">
            3. Required Load Per Shelf/Level <span className="text-[#B91C1C]">*</span>
          </legend>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {RFQ_LOAD_OPTIONS.map((option) => {
              const optionId = `rfq-load-${option.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}`
              const checked = load === option
              return (
                <label
                  key={option}
                  htmlFor={optionId}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-2 border px-3 py-2 font-mono text-xs font-medium ${
                    checked
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : errors.load
                        ? 'border-[#B91C1C] bg-[#F8FAFC] text-[#0F172A]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-slate-400'
                  }`}
                >
                  <input
                    id={optionId}
                    type="radio"
                    name="load"
                    value={option}
                    checked={checked}
                    onChange={(e) => {
                      setLoad(e.target.value)
                      setErrors((prev) => ({ ...prev, load: undefined }))
                    }}
                    className="h-4 w-4 accent-[#0F172A]"
                  />
                  <span>{option}</span>
                </label>
              )
            })}
          </div>
          {errors.load && (
            <p id="rfq-load-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
              {errors.load}
            </p>
          )}
        </fieldset>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="rfq-location"
              className="block text-sm font-semibold text-[#0F172A]"
            >
              4. Delivery &amp; Installation City / Pin{' '}
              <span className="whitespace-nowrap">
                Code <span className="text-[#B91C1C]">*</span>
              </span>
            </label>
            <input
              id="rfq-location"
              name="location"
              type="text"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value)
                setErrors((prev) => ({ ...prev, location: undefined }))
              }}
              placeholder="e.g. Bhiwandi 421302"
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? 'rfq-location-error' : undefined}
              className={`mt-1.5 block min-h-[44px] w-full border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-500 ${
                errors.location ? 'border-[#B91C1C]' : 'border-[#E2E8F0]'
              }`}
            />
            {errors.location && (
              <p id="rfq-location-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
                {errors.location}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="rfq-contact"
              className="block text-sm font-semibold text-[#0F172A]"
            >
              5. Your Name &amp;{' '}
              <span className="whitespace-nowrap">
                Company <span className="text-[#B91C1C]">*</span>
              </span>
            </label>
            <input
              id="rfq-contact"
              name="contact"
              type="text"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value)
                setErrors((prev) => ({ ...prev, contact: undefined }))
              }}
              placeholder="e.g. Rohan Mehta, Axis Warehousing"
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? 'rfq-contact-error' : undefined}
              className={`mt-1.5 block min-h-[44px] w-full border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-500 ${
                errors.contact ? 'border-[#B91C1C]' : 'border-[#E2E8F0]'
              }`}
            />
            {errors.contact && (
              <p id="rfq-contact-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
                {errors.contact}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#0F172A] bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto"
        >
          <span>{isConfigured ? 'Validate & Send via WhatsApp' : 'Validate & Preview Inquiry'}</span>
        </button>

        {isConfigured && generatedPreview?.whatsappUrl ? (
          <a
            href={generatedPreview.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:shadow-[inset_0_0_0_1px_#0F172A] active:border-[#0F172A] active:shadow-[inset_0_0_0_2px_#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <span>Open WhatsApp Chat</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Live WhatsApp submission is currently unavailable in this portfolio demonstration."
            className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-5 py-3 text-sm font-semibold text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <span>WhatsApp Integration Coming Soon</span>
          </button>
        )}
      </div>

      {!isConfigured && (
        <p className="mt-3 text-xs leading-relaxed text-slate-600">
          Live WhatsApp submission is currently unavailable in this portfolio demonstration. Use{' '}
          <strong className="font-semibold text-[#0F172A]">Validate &amp; Preview Inquiry</strong>{' '}
          above to test field validation, view the encoded message, or copy the generated inquiry.
        </p>
      )}

      {generatedPreview && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Generated WhatsApp inquiry preview"
          className="mt-5 border border-[#0F172A] bg-[#F8FAFC] p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Generated WhatsApp Inquiry Preview
            </span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex min-h-[32px] items-center gap-1.5 border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A] hover:border-[#0F172A]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0F172A]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#0F172A]" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                Formatted Inquiry Message
              </p>
              <p className="mt-1 break-words border border-[#E2E8F0] bg-white p-2.5 font-mono text-xs leading-relaxed text-[#0F172A]">
                {generatedPreview.rawMessage}
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                URL-Encoded Message Parameter
              </p>
              <p className="mt-1 break-all border border-[#E2E8F0] bg-white p-2.5 font-mono text-[11px] leading-relaxed text-slate-700">
                {generatedPreview.encodedMessage}
              </p>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}
