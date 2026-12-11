import { useState } from 'react'
import { ArrowUpRight, Volume2 } from 'lucide-react'
import AudioOrbit from './AudioOrbit.jsx'

const chapters = [
  {
    number: '01', label: 'Active noise cancellation', title: 'Silence the World.\nFocus on Sound.',
    description: 'A seal of quiet, shaped by sound. Six outward-facing microphones detect noise around you, while two inward-facing microphones measure what you hear.',
    className: 'feature-anc', visual: 'wave', tag: 'A quieter kind of clarity',
  },
  {
    number: '02', label: 'Personalized spatial audio', title: 'Sound That\nSurrounds You.',
    description: 'A personal soundstage follows every turn. Dynamic head tracking places audio all around you for a theatre-like experience wherever you are.',
    className: 'feature-spatial', visual: 'orbit', tag: 'A soundstage of your own',
  },
  {
    number: '03', label: 'Premium comfort', title: 'Comfort Designed\nfor Every Moment.',
    description: 'A breathable knitted canopy distributes weight. Memory foam ear cushions create a gentle acoustic seal that feels made for long listening.',
    className: 'feature-comfort', visual: 'comfort', tag: 'Lightness, thoughtfully engineered',
  },
  {
    number: '04', label: 'High-fidelity audio', title: 'Every Detail.\nEvery Frequency.',
    description: 'A custom-built driver delivers exceptionally low distortion across the audible range, revealing every layer exactly as it was recorded.',
    className: 'feature-audio', visual: 'frequency', tag: 'Hear the full picture',
  },
]

function SoundWaves({ variant }) {
  return (
    <div className={`sound-visual sound-visual-${variant}`} aria-hidden="true">
      {Array.from({ length: variant === 'frequency' ? 45 : 8 }, (_, index) => <i key={index} style={{ '--i': index }} />)}
      {variant === 'anc' && <span className="wave-center"><Volume2 size={26} strokeWidth={1.2} /></span>}
    </div>
  )
}

export default function Features() {
  const [active, setActive] = useState(0)

  return (
    <section className="features" id="features" aria-label="AirPods Max features">
      <div className="features-intro">
        <p className="eyebrow">The details make the difference</p>
        <h2>Sound, considered<br /><span>from every angle.</span></h2>
        <div className="feature-tabs" role="tablist" aria-label="Feature chapters">
          {chapters.map((chapter, index) => (
            <button key={chapter.number} type="button" className={active === index ? 'is-active' : ''} role="tab" aria-selected={active === index} onClick={() => { setActive(index); document.getElementById(`feature-${chapter.number}`)?.scrollIntoView({ behavior: 'smooth' }) }}>
              {chapter.number}<span>{chapter.label}</span>
            </button>
          ))}
        </div>
      </div>
      {chapters.map((chapter) => (
        <article className={`feature ${chapter.className}`} id={`feature-${chapter.number}`} key={chapter.number}>
          <div className="feature-copy">
            <p className="eyebrow"><span className="feature-number">{chapter.number}</span>{chapter.label}</p>
            <h3>{chapter.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3>
            <p className="feature-description">{chapter.description}</p>
            <p className="feature-caption">{chapter.tag}</p>
          </div>
          <div className="feature-visual">
            {chapter.visual === 'orbit' ? <AudioOrbit /> : <SoundWaves variant={chapter.visual} />}
            {chapter.visual !== 'orbit' && <img src="/images/starlight.png" alt="AirPods Max hardware detail" loading="lazy" />}
            <span className="visual-index">AIR / {chapter.number}</span>
          </div>
          <a href="#pricing" className="feature-link" aria-label={`Explore ${chapter.label}`}><ArrowUpRight size={19} /></a>
        </article>
      ))}
    </section>
  )
}