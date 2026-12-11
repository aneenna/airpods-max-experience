import { useState } from 'react'
import { Headphones, Menu, X } from 'lucide-react'

const links = [
  { label: 'Product', href: '#product' },
  { label: '360° View', href: '#rotation-view' },
  { label: 'Prices', href: '#pricing' },
  { label: 'Overview', href: '#overview' },
  { label: 'Contacts', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="brand" href="#product" aria-label="AirPods Max, home" onClick={() => setOpen(false)}>
        <Headphones size={21} strokeWidth={1.6} aria-hidden="true" />
        <span>AirPods <b>Max</b></span>
      </a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
        ))}
      </nav>
    </header>
  )
}