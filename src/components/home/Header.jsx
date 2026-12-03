import { useEffect, useState } from 'react'
import imgLogo from '../../assets/images/figma/pixelxero-logo.svg'
import imgIcon5 from '../../assets/images/figma/0c3d7.svg'
import Button, { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services', chevron: true },
  { label: 'Industries', href: '#industries', chevron: true },
  { label: 'Work', href: '#our-work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Team', href: '#team', chevron: true },
  { label: 'Contact', href: '#free-audit' },
]

// The site header stays at the top while scrolling, with a darker bar once the page has moved.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled ? 'bg-[rgba(6,16,46,0.94)] shadow-[0px_12px_30px_-16px_rgba(0,0,0,0.6)] backdrop-blur-md' : ''}`}
    >
      <Container>
        <nav className="relative mt-[22px] flex h-[80px] items-center justify-between rounded-[20px] pr-[10px] pl-[18px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] bg-[rgba(255,255,255,0.1)] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.18)] ring-1 ring-[rgba(255,255,255,0.14)] backdrop-blur-xl" />
          <img alt="PixelXero" src={imgLogo} className="relative h-[40px] w-auto brightness-0 invert" />

          <ul className="relative hidden items-center gap-[6px] lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`group relative flex h-[40px] items-center gap-[6px] rounded-[12px] px-[14px] text-[15px] font-medium transition duration-300 ease-out hover:-translate-y-0.5 hover:text-white ${
                    link.label === 'Home' ? 'bg-[rgba(255,255,255,0.1)] text-white' : 'text-[rgba(255,255,255,0.78)]'
                  }`}
                >
                  {link.label}
                  {link.chevron && <img alt="" src={imgIcon5} className="size-[14px]" />}
                  <span
                    aria-hidden
                    className="absolute right-[14px] bottom-[6px] left-[14px] h-[2px] origin-left scale-x-0 rounded-full bg-[#8fb0ff] transition duration-300 ease-out group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="relative flex items-center gap-2">
            <Button href="#free-audit" className="px-[18px] sm:px-[28px]">
              <span className="sm:hidden">Free audit</span>
              <span className="hidden sm:inline">Free website &amp; SEO audit</span>
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className={`flex size-[48px] items-center justify-center rounded-[14px] bg-[rgba(255,255,255,0.1)] text-white lg:hidden ${liftClass}`}
            >
              <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>

          {menuOpen && (
            <ul
              id="mobile-menu"
              className="absolute top-full right-0 left-0 z-20 mt-2 flex flex-col gap-1 rounded-[20px] bg-[#0b1a4a] p-3 shadow-[0px_20px_40px_-12px_rgba(0,0,0,0.5)] lg:hidden"
            >
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-[48px] items-center rounded-[12px] px-[14px] text-[16px] font-medium text-[rgba(255,255,255,0.86)] transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </Container>
    </header>
  )
}
