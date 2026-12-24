import { MessageSquare } from 'lucide-react'
import { buildWhatsAppUrl, getWhatsAppConfig } from '../../utils/whatsapp'

export default function WhatsAppButton({
  label,
  message,
  className = '',
  compact = false,
}) {
  const { isConfigured } = getWhatsAppConfig()
  const href = buildWhatsAppUrl(message)

  const baseStyles =
    'inline-flex items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] text-[#0F172A] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]'
  const sizeStyles = compact
    ? 'px-3.5 py-2 text-xs sm:text-sm min-h-[40px]'
    : 'px-4 py-3 text-[13px] sm:text-[13px] min-h-[44px]'

  if (!isConfigured || !href) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="WhatsApp submission is disabled while VITE_WHATSAPP_NUMBER is set to a placeholder."
        className={`${baseStyles} ${sizeStyles} cursor-not-allowed ${className}`.trim()}
      >
        <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
        <span>{label}</span>
      </button>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${sizeStyles} hover:border-[#0F172A] hover:shadow-[inset_0_0_0_1px_#0F172A] active:border-[#0F172A] active:shadow-[inset_0_0_0_2px_#0F172A] ${className}`.trim()}
    >
      <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
      <span>{label}</span>
    </a>
  )
}
