import { ArrowUpRight, Instagram, Youtube } from 'lucide-react'
import { productUrl } from '../data/products.js'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-art"><div className="contact-light" /><img src="/images/starlight.png" alt="AirPods Max, Starlight" loading="lazy" /></div>
      <div className="contact-copy">
        <p className="eyebrow">The world, on your terms</p>
        <h2>Experience Sound<br /><span>Differently.</span></h2>
        <a className="button button-light" href={productUrl} target="_blank" rel="noreferrer"><span>Explore AirPods Max</span><ArrowUpRight size={17} /></a>
      </div>
      <div className="contact-details">
        <div><p className="eyebrow">A listening experience by Apple</p><a href={productUrl} target="_blank" rel="noreferrer">Visit apple.com <ArrowUpRight size={13} /></a></div>
        <div className="social-links" aria-label="Apple social channels">
          <a href="https://www.instagram.com/apple/" target="_blank" rel="noreferrer" aria-label="Apple on Instagram"><Instagram size={17} /></a>
          <a href="https://www.youtube.com/@Apple" target="_blank" rel="noreferrer" aria-label="Apple on YouTube"><Youtube size={18} /></a>
        </div>
      </div>
    </section>
  )
}