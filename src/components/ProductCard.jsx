import { MessageSquare } from 'lucide-react'

export default function ProductCard({ product, isSelected = false, onRequestQuote }) {
  return (
    <article
      className={`flex h-full min-w-0 flex-col border bg-white ${
        isSelected ? 'border-[#0F172A] ring-1 ring-[#0F172A]' : 'border-[#E2E8F0]'
      }`}
    >
      <div className="border-b border-[#E2E8F0]">
        <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#0F172A] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-200">
          <span>{product.image.referenceCode}</span>
          <span>{isSelected ? 'SELECTED IN RFQ' : product.category}</span>
        </div>

        <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <img
            src={product.image.src}
            alt={product.image.alt}
            width={product.image.width}
            height={product.image.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        <p className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 font-mono text-[10px] text-slate-600">
          Representative industrial imagery.
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600">
            {product.category}
          </span>
          <span className="border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F172A]">
            MOQ: {product.minimumOrder}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-[#0F172A]">
          {product.name}
        </h3>

        <div className="mt-4 border border-[#E2E8F0] border-l-4 border-l-[#EA580C] bg-[#F8FAFC] px-3 py-2.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
            Rated Load Capacity
          </p>
          <p className="mt-0.5 font-mono text-sm font-bold text-[#EA580C]">
            {product.capacity}
          </p>
        </div>

        <dl className="mt-4 flex-1 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] text-xs">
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

        <div className="mt-5">
          <button
            type="button"
            onClick={() => onRequestQuote(product.id)}
            aria-label={`Request quote for ${product.name}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#EA580C] bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:shadow-[inset_0_0_0_1px_#0F172A] active:border-[#0F172A] active:shadow-[inset_0_0_0_2px_#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <span>Request Quote</span>
          </button>
        </div>
      </div>
    </article>
  )
}
