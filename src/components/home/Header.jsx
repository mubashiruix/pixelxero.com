import { useState } from 'react'
import imgLogo from '../../assets/images/figma/pixelxero-logo.svg'
import imgIcon5 from '../../assets/images/figma/0c3d7.svg'
import Button, { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { industryMenu } from '../../lib/industries.js'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services', chevron: true },
  { label: 'Industries', href: '/#industries', chevron: true, dropdown: true },
  { label: 'Work', href: '/#our-work' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Team', href: '/#team', chevron: true },
  { label: 'Contact', href: '/#free-audit' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)

  return (
    <header
      className="pointer-events-none sticky top-0 z-50 -mb-[102px] pt-[22px]"
    >
      <Container>
        <nav className="pointer-events-auto relative flex h-[80px] items-center justify-between rounded-[20px] pr-[6px] pl-[10px] sm:pr-[10px] sm:pl-[18px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] bg-[rgba(12,24,58,0.82)] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.18),0px_14px_30px_-16px_rgba(0,0,0,0.45)] ring-1 ring-[rgba(255,255,255,0.14)] backdrop-blur-xl" />
          <img alt="PixelXero" src={imgLogo} className="relative h-[28px] w-auto brightness-0 invert sm:h-[40px]" />

          <ul className="relative hidden items-center gap-[6px] xl:flex">
            {navLinks.map((link) => (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={link.dropdown ? () => setIndustriesOpen(true) : undefined}
                onMouseLeave={link.dropdown ? () => setIndustriesOpen(false) : undefined}
              >
                <a
                  href={link.href}
                  onFocus={link.dropdown ? () => setIndustriesOpen(true) : undefined}
                  onBlur={link.dropdown ? () => setIndustriesOpen(false) : undefined}
                  aria-haspopup={link.dropdown ? 'true' : undefined}
                  aria-expanded={link.dropdown ? industriesOpen : undefined}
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
                {link.dropdown && industriesOpen && (
                  <div className="absolute top-full left-1/2 z-30 mt-2 max-h-[min(720px,80vh)] w-[260px] -translate-x-1/2 overflow-y-auto overscroll-contain rounded-[18px] bg-[#0b1a4a] p-2 shadow-[0px_20px_40px_-12px_rgba(0,0,0,0.5)] ring-1 ring-[rgba(255,255,255,0.14)]">
                    {industryMenu.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex h-[42px] items-center rounded-[12px] px-[14px] text-[15px] font-medium text-[rgba(255,255,255,0.86)] transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white"
                      >
                        {item.label}
                      </a>
                    ))}
                    <a
                      href="/#industries"
                      className="mt-1 flex h-[42px] items-center rounded-[12px] px-[14px] text-[14px] font-semibold text-[#8fb0ff] transition duration-200 hover:bg-[rgba(255,255,255,0.1)]"
                    >
                      View all industries
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="relative flex items-center gap-1 sm:gap-2">
            <Button href="/#free-audit" className="px-[10px] max-[359px]:hidden sm:px-[28px]">
              <span className="sm:hidden">Free audit</span>
              <span className="hidden sm:inline">Free website &amp; SEO audit</span>
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className={`flex size-[40px] items-center justify-center rounded-[14px] sm:size-[48px] text-white xl:hidden ${liftClass}`}
            >
              <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>

          {menuOpen && (
            <ul
              id="mobile-menu"
              className="absolute top-full right-0 left-0 z-20 mt-2 flex max-h-[80vh] flex-col gap-1 overflow-y-auto rounded-[20px] bg-[#0b1a4a] p-3 shadow-[0px_20px_40px_-12px_rgba(0,0,0,0.5)] xl:hidden"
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
                  {link.dropdown && (
                    <ul className="flex flex-col pl-4">
                      {industryMenu.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex h-[42px] items-center rounded-[12px] px-[14px] text-[15px] text-[rgba(255,255,255,0.78)] transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </nav>
      </Container>
    </header>
  )
}
