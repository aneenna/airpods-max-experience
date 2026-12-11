import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { finishes } from '../data/products.js'

export default function ColorShowcase() {
  const [selected, setSelected] = useState(0)
  const finish = finishes[selected]
  const move = (direction) => setSelected((current) => (current + direction + finishes.length) % finishes.length)

  return (
    <section className="color-showcase" id="colors" style={{ '--finish-glow': finish.glow }}>
      <div className="color-heading">
        <p className="eyebrow">A little more you</p>
        <h2>Five colors.<br /><span>One unmistakable sound.</span></h2>
      </div>
      <div className="color-stage">
        <p className="color-backdrop" aria-hidden="true">COLOR<br />YOUR SOUND</p>
        <img className="color-product" key={finish.name} src={`/images/${finish.file}`} alt={`AirPods Max in ${finish.name}`} loading="lazy" />
        <div className="color-controls">
          <div className="color-meta"><span className="color-dot" style={{ '--swatch': finish.color }} /><span>{finish.name}</span><span className="color-count">0{selected + 1} / 05</span></div>
          <div className="color-picker" role="group" aria-label="Choose a finish">
            {finishes.map((option, index) => (
              <button key={option.name} type="button" className={`swatch${selected === index ? ' is-selected' : ''}`} style={{ '--swatch': option.color }} aria-label={option.name} aria-pressed={selected === index} onClick={() => setSelected(index)} />
            ))}
          </div>
          <div className="color-arrows">
            <button type="button" aria-label="Previous color" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
            <button type="button" aria-label="Next color" onClick={() => move(1)}><ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}