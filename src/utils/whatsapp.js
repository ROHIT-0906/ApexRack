const RAW_WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '').trim()

export function isPlaceholderWhatsAppNumber(number = RAW_WHATSAPP_NUMBER) {
  if (!number) return true
  if (/[a-zA-Z]/.test(number)) return true
  if (!/^[0-9]{10,15}$/.test(number)) return true
  return false
}

export function getWhatsAppConfig() {
  const configured = !isPlaceholderWhatsAppNumber(RAW_WHATSAPP_NUMBER)
  return {
    phoneNumber: RAW_WHATSAPP_NUMBER,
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
