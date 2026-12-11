export default function ProductOverview() {
  return (
    <section className="overview" id="overview">
      <div className="overview-stage">
        <div className="overview-topline">
          <p className="eyebrow overview-kicker">A study in sound & form</p>
          <p className="overview-counter">AIR / 01</p>
        </div>
        <p className="overview-ghost" aria-hidden="true">ACOUSTIC<br />ARCHITECTURE</p>
        <div className="overview-product-wrap">
          <div className="overview-halo" aria-hidden="true" />
          <img className="overview-product" src="/images/starlight.png" alt="AirPods Max in Starlight, shown from the front" loading="lazy" />
        </div>
        <div className="overview-headline">
          <p className="eyebrow">A precision-built original</p>
          <h2>Designed for an<br />extraordinary listening<br />experience<span>.</span></h2>
        </div>
        <div className="overview-note note-left"><span className="note-mark">01</span><span>Acoustically engineered<br />to fit every ear.</span></div>
        <div className="overview-note note-right"><span className="note-mark">02</span><span>Every detail has<br />a reason to be.</span></div>
        <div className="overview-progress"><span /></div>
        <p className="overview-scroll-label">Scroll to move through the details</p>
      </div>
    </section>
  )
}