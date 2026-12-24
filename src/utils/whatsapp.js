const RAW_WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '').trim()

export function normalizeWhatsAppNumber(number = RAW_WHATSAPP_NUMBER) {
  const trimmed = (number || '').trim()
  if (!trimmed || /[a-zA-Z]/.test(trimmed) || !/^[+\d\s-]+$/.test(trimmed)) {
    return ''
  }
  return trimmed.replace(/[^\d]/g, '')
}

export function isPlaceholderWhatsAppNumber(number = RAW_WHATSAPP_NUMBER) {
  const normalized = normalizeWhatsAppNumber(number)
  if (!normalized) return true
  if (/^0+$/.test(normalized)) return true
  if (!/^[0-9]{10,15}$/.test(normalized)) return true
  return false
}

export function getWhatsAppConfig() {
  const normalized = normalizeWhatsAppNumber(RAW_WHATSAPP_NUMBER)
  const configured = !isPlaceholderWhatsAppNumber(RAW_WHATSAPP_NUMBER)
  return {
    phoneNumber: normalized,
    isConfigured: configured,
  }
}

export function buildWhatsAppUrl(message) {
  const { phoneNumber, isConfigured } = getWhatsAppConfig()
  if (!isConfigured || !message) {
    return null
  }
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}

export function formatRfqMessage({ system, qtyArea, load, location, contact }) {
  return `Bulk Racking Inquiry — System: ${system} | Qty/Area: ${qtyArea} | Load: ${load} | Location: ${location} | From: ${contact}`
}
