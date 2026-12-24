import { PRODUCTS } from '../data/products'
import { BRAND, CATALOG_CONTENT } from '../data/siteContent'
import ProductCard from './ProductCard'
import ScrollReveal from './ScrollReveal'

export default function ProductCatalog({ selectedProductId, onSelectProduct }) {
  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="border-b border-[#E2E8F0] bg-[#F4F6F8]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
            {CATALOG_CONTENT.eyebrow}
          </p>
          <h2
            id="catalog-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {CATALOG_CONTENT.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            {CATALOG_CONTENT.subtitle}
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {PRODUCTS.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              isSelected={selectedProductId === product.id}
              onRequestQuote={onSelectProduct}
              revealDelay={(idx % 3) * 90}
            />
          ))}
        </div>

        <p className="mt-8 border-t border-[#E2E8F0] pt-4 text-xs leading-relaxed text-slate-600">
          <strong className="font-semibold text-[#0F172A]">Capacity Note:</strong>{' '}
          {BRAND.capacityDisclaimer}
        </p>
      </div>
    </section>
  )
}
