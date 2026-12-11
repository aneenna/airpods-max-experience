const footerLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Overview', href: '#overview' },
  { label: 'Features', href: '#features' },
  { label: 'Colors', href: '#colors' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-wordmark" href="#product">AIR<span>/</span>MAX</a>
      <nav aria-label="Footer navigation">{footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <p>Independent creative concept. Not affiliated with Apple Inc.</p>
      <span className="footer-copyright">© 2026</span>
    </footer>
  )
}