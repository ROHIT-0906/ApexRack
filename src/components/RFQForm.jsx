import { useState } from 'react'
import { AlertCircle, Check, ChevronDown, Copy, MessageSquare } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { RFQ_CONTENT } from '../data/siteContent'
import {
  buildWhatsAppUrl,
  formatRfqMessage,
  getWhatsAppConfig,
} from '../utils/whatsapp'
import ScrollReveal from './ScrollReveal'

export default function RFQForm({ selectedProductId = '', onProductChange }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [qtyArea, setQtyArea] = useState('')
  const [errors, setErrors] = useState({})
  const [generatedPreview, setGeneratedPreview] = useState(null)
  const [copied, setCopied] = useState(false)

  const { isConfigured } = getWhatsAppConfig()
  const systemIdError = selectedProductId ? undefined : errors.systemId

  const validateFields = () => {
    const nextErrors = {}
    const phoneDigits = phone.replace(/\D/g, '')

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.'
    }
    if (city.trim().length < 2) {
      nextErrors.city = 'Please enter your delivery city or PIN code.'
    }
    if (!selectedProductId) {
      nextErrors.systemId = 'Please select the required racking or storage system.'
    }
    if (!qtyArea.trim()) {
      nextErrors.qtyArea = 'Please enter approximate warehouse area or quantity.'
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
      name: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      system: systemName,
      qtyArea: qtyArea.trim(),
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
      className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
    >
      {errorCount > 0 && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 border border-[#B91C1C] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#0F172A]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
          <span>
            Please complete the {errorCount} required field{errorCount > 1 ? 's' : ''} highlighted
            below.
          </span>
        </div>
      )}

      <ScrollReveal delay={80} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="rfq-name"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="rfq-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            placeholder="e.g. Rajesh Sharma"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'rfq-name-error' : undefined}
            className={`mt-1.5 h-11 w-full border bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
              errors.name ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
            }`}
          />
          {errors.name && (
            <p id="rfq-name-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-phone"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Phone Number <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="rfq-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
            }}
            placeholder="e.g. +91 98000 00000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'rfq-phone-error' : undefined}
            className={`mt-1.5 h-11 w-full border bg-white px-3.5 font-mono text-sm text-[#0F172A] placeholder:font-sans placeholder:text-slate-400 ${
              errors.phone ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
            }`}
          />
          {errors.phone && (
            <p id="rfq-phone-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-city"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Delivery City / PIN Code <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="rfq-city"
            name="city"
            type="text"
            autoComplete="postal-code"
            value={city}
            onChange={(e) => {
              setCity(e.target.value)
              if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }))
            }}
            placeholder="e.g. Bhiwandi, 421302"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? 'rfq-city-error' : undefined}
            className={`mt-1.5 h-11 w-full border bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
              errors.city ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
            }`}
          />
          {errors.city && (
            <p id="rfq-city-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
              {errors.city}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-system"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            System Required <span className="text-[#B91C1C]">*</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="rfq-system"
              name="system"
              value={selectedProductId}
              onChange={(e) => handleSystemSelect(e.target.value)}
              aria-invalid={Boolean(systemIdError)}
              aria-describedby={systemIdError ? 'rfq-system-error' : undefined}
              className={`h-11 w-full appearance-none border bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#0F172A] ${
                systemIdError ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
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

        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-qty"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Approximate Warehouse Area / Quantity <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="rfq-qty"
            name="qtyArea"
            type="text"
            value={qtyArea}
            onChange={(e) => {
              setQtyArea(e.target.value)
              if (errors.qtyArea) setErrors((prev) => ({ ...prev, qtyArea: undefined }))
            }}
            placeholder="e.g. 2,000 sq. ft or 20 Bays"
            aria-invalid={Boolean(errors.qtyArea)}
            aria-describedby={errors.qtyArea ? 'rfq-qty-error' : undefined}
            className={`mt-1.5 h-11 w-full border bg-white px-3.5 font-mono text-sm text-[#0F172A] placeholder:font-sans placeholder:text-slate-400 ${
              errors.qtyArea ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
            }`}
          />
          {errors.qtyArea && (
            <p id="rfq-qty-error" className="mt-1 font-mono text-xs text-[#B91C1C]">
              {errors.qtyArea}
            </p>
          )}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={140} className="mt-6 flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center">
        {isConfigured ? (
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:shadow-[inset_0_0_0_1px_#0F172A] active:border-[#0F172A] active:shadow-[inset_0_0_0_2px_#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <span>Send Inquiry on WhatsApp</span>
          </button>
        ) : (
          <>
            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#0F172A] bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto"
            >
              <span>Validate &amp; Preview Inquiry</span>
            </button>
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Live WhatsApp submission is currently unavailable without a configured business number."
              className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-5 py-3 text-sm font-semibold text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto"
            >
              <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
              <span>WhatsApp Integration Coming Soon</span>
            </button>
          </>
        )}
      </ScrollReveal>

      {!isConfigured && (
        <p className="mt-3 text-xs leading-relaxed text-slate-600">
          {RFQ_CONTENT.whatsappUnavailableNote}
        </p>
      )}

      {generatedPreview && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Generated WhatsApp inquiry preview"
          className="mt-6 border border-[#E2E8F0] bg-white p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Generated WhatsApp Inquiry Preview
            </span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex min-h-[32px] items-center gap-1.5 border border-[#CBD5E1] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A] hover:border-[#0F172A]"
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
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-600">
                Formatted Inquiry Message
              </p>
              <p className="mt-1 break-words border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 font-mono text-xs leading-relaxed text-[#0F172A]">
                {generatedPreview.rawMessage}
              </p>
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-600">
                URL-Encoded Message Parameter
              </p>
              <p className="mt-1 break-all border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 font-mono text-[11px] leading-relaxed text-slate-700">
                {generatedPreview.encodedMessage}
              </p>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}
