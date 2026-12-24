import { useState } from 'react'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import ManufacturingSection from './components/ManufacturingSection'
import Navbar from './components/Navbar'
import ProcessSection from './components/ProcessSection'
import ProductCatalog from './components/ProductCatalog'
import ProofBar from './components/ProofBar'
import RFQSection from './components/RFQSection'
import ServiceCoverageSection from './components/ServiceCoverageSection'
import WhyChooseSection from './components/WhyChooseSection'

export default function App() {
  const [selectedProductId, setSelectedProductId] = useState('')

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId)
    const rfqElement = document.getElementById('rfq')
    if (rfqElement) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      rfqElement.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#0F172A] focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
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
        <ManufacturingSection />
        <WhyChooseSection />
        <ProcessSection />
        <ServiceCoverageSection />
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
