import { useState } from 'react'
import { ArrowRight, ImageOff } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function ProductCard({
  product,
  isSelected = false,
  onRequestQuote,
  revealDelay = 0,
}) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <ScrollReveal
      as="article"
      delay={revealDelay}
      className={`flex h-full min-w-0 flex-col border bg-white ${
        isSelected ? 'border-[#0F172A] ring-1 ring-[#0F172A]' : 'border-[#E2E8F0]'
      }`}
    >
      <div className="border-b border-[#E2E8F0]">
        <div className="aspect-[3/2] w-full overflow-hidden bg-[#F8FAFC]">
          {imageFailed ? (
            <div
              role="img"
              aria-label={`Image failed to load: ${product.name}`}
              className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F4F6F8] px-4 text-center text-slate-600"
            >
              <ImageOff className="h-5 w-5 text-slate-500" aria-hidden="true" />
              <p className="font-mono text-xs font-medium">
                Product photograph unavailable
              </p>
            </div>
          ) : (
            <img
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>
        <p className="border-t border-[#E2E8F0] px-4 py-1.5 font-mono text-[10px] leading-snug text-slate-600">
          {product.image.caption}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600">
            {product.category}
          </span>
          {isSelected && (
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F172A]">
              Selected
            </span>
          )}
        </div>

        <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#0F172A]">
          {product.name}
        </h3>

        <div className="mt-4 border-l-2 border-l-[#EA580C] pl-3">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-600">
            Load Capacity
          </p>
          <p className="mt-0.5 font-mono text-sm font-bold text-[#C2410C]">
            {product.capacity}
          </p>
        </div>

        <dl className="mt-5 flex-1 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] text-xs">
          <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-3">
            <dt className="font-mono font-semibold uppercase tracking-wider text-slate-600 sm:col-span-4">
              Material
            </dt>
            <dd className="min-w-0 font-mono leading-relaxed text-[#0F172A] sm:col-span-8">
              {product.material}
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-3">
            <dt className="font-mono font-semibold uppercase tracking-wider text-slate-600 sm:col-span-4">
              Dimensions
            </dt>
            <dd className="min-w-0 whitespace-pre-line font-mono leading-relaxed text-[#0F172A] sm:col-span-8">
              {product.dimensions}
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-3">
            <dt className="font-mono font-semibold uppercase tracking-wider text-slate-600 sm:col-span-4">
              Min. Order
            </dt>
            <dd className="min-w-0 font-mono font-semibold text-[#0F172A] sm:col-span-8">
              {product.minimumOrder}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => onRequestQuote(product.id)}
            aria-label={`Request quote for ${product.name}`}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
              isSelected
                ? 'border-[#0F172A] bg-[#0F172A] text-white hover:bg-slate-800'
                : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-[#0F172A] hover:text-white'
            }`}
          >
            <span>Request Quote</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </ScrollReveal>
  )
}
