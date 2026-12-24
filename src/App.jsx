import { useState } from 'react'
import EngineeringSection from './components/EngineeringSection'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ProcessCoverageSection from './components/ProcessCoverageSection'
import ProductCatalog from './components/ProductCatalog'
import ProofBar from './components/ProofBar'
import RFQSection from './components/RFQSection'

export default function App() {
  const [selectedProductId, setSelectedProductId] = useState('')

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId)
    const rfqElement = document.getElementById('rfq')
    if (rfqElement) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      rfqElement.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#0F172A] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0F172A]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection />
        <ProofBar />
        <ProductCatalog
          selectedProductId={selectedProductId}
          onSelectProduct={handleSelectProduct}
        />
        <EngineeringSection />
        <ProcessCoverageSection />
        <FaqSection />
        <RFQSection
          selectedProductId={selectedProductId}
          onProductChange={setSelectedProductId}
        />
      </main>

      <Footer />
    </div>
  )
}
