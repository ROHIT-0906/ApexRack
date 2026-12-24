import { AlertCircle } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { BRAND, CATALOG_CONTENT } from '../data/siteContent'
import ProductCard from './ProductCard'

export default function ProductCatalog({ selectedProductId, onSelectProduct }) {
  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
            {CATALOG_CONTENT.eyebrow}
          </p>
          <h2
            id="catalog-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {CATALOG_CONTENT.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            {CATALOG_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSelected={selectedProductId === product.id}
              onRequestQuote={onSelectProduct}
            />
          ))}
        </div>

        <div
          role="note"
          aria-label="Engineering capacity disclaimer"
          className="mt-8 flex items-start gap-2.5 border border-[#E2E8F0] bg-white px-4 py-3 text-xs leading-relaxed text-slate-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#0F172A]">Engineering Note:</strong>{' '}
            {BRAND.capacityDisclaimer}
          </p>
        </div>
      </div>
    </section>
  )
}
