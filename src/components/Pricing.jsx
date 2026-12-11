import { ArrowUpRight, Check } from 'lucide-react'
import { finishes, productPrice, productUrl } from '../data/products.js'

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="pricing-heading">
        <p className="eyebrow">Make it yours</p>
        <h2>Ready when<br /><span>you are.</span></h2>
      </div>
      <div className="pricing-product">
        <div className="pricing-image-wrap"><img src="/images/starlight.png" alt="Starlight AirPods Max" loading="lazy" /></div>
        <div className="pricing-details">
          <div className="pricing-title-row"><div><p className="eyebrow">Over-ear headphones</p><h3>AirPods Max</h3></div><p className="price-value">{productPrice || 'Check current price'}</p></div>
          <div className="pricing-finish-row"><span>Available in</span><div className="mini-swatches">{finishes.map((finish) => <i key={finish.name} style={{ '--swatch': finish.color }} title={finish.name} />)}</div><span className="finish-total">5 finishes</span></div>
          <div className="pricing-points"><span><Check size={14} /> Personal listening experience</span><span><Check size={14} /> Crafted acoustic architecture</span></div>
          <a className="button button-light pricing-cta" href={productUrl} target="_blank" rel="noreferrer"><span>Buy Now</span><ArrowUpRight size={17} /></a>
          <p className="price-note">Final pricing and availability vary by region.</p>
        </div>
      </div>
    </section>
  )
}