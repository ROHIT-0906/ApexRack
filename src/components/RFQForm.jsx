import { useState } from 'react'
import { AlertCircle, ChevronDown, MessageSquare } from 'lucide-react'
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

    if (Object.keys(nextErrors).length > 0 || !isConfigured) {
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

    const whatsappUrl = buildWhatsAppUrl(rawMessage)
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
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

      <ScrollReveal delay={140} className="mt-6 border-t border-[#E2E8F0] pt-5">
        {isConfigured ? (
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:shadow-[inset_0_0_0_1px_#0F172A] active:border-[#0F172A] active:shadow-[inset_0_0_0_2px_#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <span>Send Inquiry on WhatsApp</span>
          </button>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Live WhatsApp submission is unavailable without a configured business number."
            className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-6 py-3 text-sm font-semibold text-[#0F172A] opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:w-auto"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <span>Send Inquiry on WhatsApp</span>
          </button>
        )}

        {!isConfigured && (
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {RFQ_CONTENT.whatsappUnavailableNote}
          </p>
        )}
      </ScrollReveal>
    </form>
  )
}
