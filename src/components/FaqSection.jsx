import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_ITEMS } from '../data/siteContent'

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0]?.id || '')

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? '' : id))
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              TECHNICAL FAQ // SPECIFICATIONS &amp; LOGISTICS
            </p>
            <h2
              id="faq-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Frequently Asked Engineering &amp; Order Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Answers below reflect only the supplied catalog specifications, indicative load
              ranges, minimum order quantities, and regional dispatch scope.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-[#F8FAFC]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id
                const panelId = `${item.id}-panel`
                const buttonId = `${item.id}-button`

                return (
                  <div key={item.id} className="bg-white">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F172A]"
                      >
                        <span className="flex min-w-0 items-baseline gap-3">
                          <span className="shrink-0 font-mono text-xs font-semibold text-slate-600">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm font-semibold leading-snug text-[#0F172A] sm:text-base">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#0F172A] ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 sm:pl-12"
                      >
                        <p className="text-sm leading-relaxed text-slate-700">{item.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
