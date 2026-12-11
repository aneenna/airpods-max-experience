import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { productUrl } from '../data/products.js'

export default function Hero() {
  return (
    <section className="hero section-shell" id="product">
      <div className="hero-noise" aria-hidden="true" />
      <p className="hero-backdrop" aria-hidden="true">SOUND<br />IN ITS ELEMENT</p>
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span /> A new dimension of listening</p>
        <h1 className="hero-title"><span>AirPods</span><span>Max<span className="title-period">.</span></span></h1>
        <p className="hero-description">AirPods Max combine high-fidelity audio with industry-leading Active Noise Cancellation to deliver an unparalleled listening experience.</p>
        <a className="button button-light hero-cta" href={productUrl} target="_blank" rel="noreferrer">
          <span>Buy Now</span><ArrowUpRight size={17} strokeWidth={1.8} />
        </a>
      </div>
      <div className="hero-art" aria-label="Starlight AirPods Max headphones">
        <span className="hero-orbit orbit-one" aria-hidden="true" />
        <span className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-shadow" aria-hidden="true" />
        <img className="hero-product" src="/images/starlight.png" alt="AirPods Max in Starlight with a breathable mesh canopy and cushioned ear cups" fetchPriority="high" />
        <p className="art-caption"><span>01 / 05</span><span>Starlight finish</span></p>
      </div>
      <a href="#overview" className="scroll-cue" aria-label="Scroll to product overview"><span>Scroll to explore</span><ArrowDownRight size={16} /></a>
      <p className="hero-index" aria-hidden="true">01 — 06</p>
    </section>
  )
}