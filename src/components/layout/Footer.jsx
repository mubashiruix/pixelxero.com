import { Briefcase, Camera, Globe, Video } from 'lucide-react'
import { footer } from '../../data/homeContent.js'

/* Generic icons stand in for brand logos. Swap in brand SVGs when they are ready. */
const socialIcons = [
  { label: 'Website', Icon: Globe, href: '#' },
  { label: 'Photos', Icon: Camera, href: '#' },
  { label: 'Business profile', Icon: Briefcase, href: '#' },
  { label: 'Videos', Icon: Video, href: '#' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top" className="logo" aria-label="pixelxero.com home">
            <span className="logo__mark">P</span>
            <span className="logo__text">pixelxero</span>
          </a>
          <p>{footer.description}</p>
          <div className="footer__social">
            {socialIcons.map(({ label, Icon, href }) => (
              <a key={label} href={href} aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {footer.columns.map((column) => (
          <div key={column.title}>
            <h4 className="footer__title">{column.title}</h4>
            <ul className="footer__links">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer__bottom">
        <p>{footer.copyright}</p>
        <div>
          {footer.legal.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
