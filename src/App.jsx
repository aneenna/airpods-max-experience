import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProductOverview from './components/ProductOverview.jsx'
import Features from './components/Features.jsx'
import ColorShowcase from './components/ColorShowcase.jsx'
import Pricing from './components/Pricing.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import usePageMotion from './hooks/usePageMotion.js'

const Product360Viewer = lazy(() => import('./components/Product360Viewer.jsx'))

function Product360Fallback() {
  return (
    <section className="rotation-section" id="rotation-view" aria-labelledby="rotation-heading">
      <div className="rotation-stage">
        <div className="rotation-heading">
          <p className="eyebrow">A closer look / 360°</p>
          <h2 id="rotation-heading">Turn it over<span>.</span></h2>
        </div>
        <div className="rotation-module-loader" aria-hidden="true"><span className="rotation-loader-ring" /></div>
      </div>
    </section>
  )
}

export default function App() {
  usePageMotion()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductOverview />
        <Suspense fallback={<Product360Fallback />}>
          <Product360Viewer />
        </Suspense>
        <Features />
        <ColorShowcase />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  )
}