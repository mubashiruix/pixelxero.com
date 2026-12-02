import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/homeContent.js'
import Button from '../ui/Button.jsx'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="logo" aria-label="pixelxero.com home">
          <span className="logo__mark">P</span>
          <span className="logo__text">pixelxero</span>
        </a>

        <nav className={`navbar__nav ${isOpen ? 'is-open' : ''}`} aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <Button href="#audit" size="md">
            Free audit
          </Button>
          <button
            className="navbar__toggle"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
