import { useEffect, useRef, useState } from 'react'
import imgLogo from '../../assets/images/figma/pixelxero-logo.svg'
import imgIcon5 from '../../assets/images/figma/0c3d7.svg'
import Button, { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { industryMenu } from '../../lib/industries.js'
import iconArrow from '../../assets/images/services/icon-arrow.svg'

// Unique inline icon per service (stroke style matches the site icon set).
const serviceIcons = {
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M9.5 8.5 7 11l2.5 2.5M14.5 8.5 17 11l-2.5 2.5" /></>,
  pin: <><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></>,
  bag: <><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Z" /><path d="M8.5 10.5V6.8a3.5 3.5 0 0 1 7 0v3.7" /></>,
  shield: <><path d="M12 3 5 5.8v5.4c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.8L12 3Z" /><path d="m9 11.6 2.2 2.2L15.4 9.6" /></>,
  palette: <><path d="M12 21a9 9 0 1 1 9-9c0 2-1.6 3-3.4 3H15a2.4 2.4 0 0 0-1.8 4c.4.5.2 2-1.2 2Z" /><circle cx="7.5" cy="10.5" r="1.1" fill="currentColor" /><circle cx="12" cy="7.5" r="1.1" fill="currentColor" /><circle cx="16.5" cy="10.5" r="1.1" fill="currentColor" /></>,
  bot: <><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 8V4.5M8.5 13.5h.01M15.5 13.5h.01M9.5 16.5h5" /><circle cx="12" cy="4" r="1" fill="currentColor" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
}

function ServiceIcon({ name, className = 'size-[22px]' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {serviceIcons[name]}
    </svg>
  )
}

// The mega menu has three columns; split the industries evenly across them.
const perColumn = Math.ceil(industryMenu.length / 3)

const serviceMenu = [
  { label: 'Website Design and Development', text: 'Fast, mobile-first sites built to get the inquiry', href: '/services/website-design', icon: 'monitor' },
  { label: 'Local SEO Services', text: 'Get into the Google map pack in every town you serve', href: '/services/local-seo', icon: 'pin' },
  { label: 'Landing Pages and CRO', text: 'One page, one offer, one job: get the inquiry', href: '/services/landing-pages', icon: 'target' },
  { label: 'E-commerce Development', text: 'Online stores with a checkout people finish', href: '/services/ecommerce-development', icon: 'bag' },
  { label: 'Website Maintenance', text: 'Updates, backups and fixes, handled for you', href: '/services/website-maintenance', icon: 'shield' },
  { label: 'Branding and Graphic Design', text: 'Logo and look that make you look established', href: '/services/branding-graphic-design', icon: 'palette' },
  { label: 'AI Automation', text: 'Instant replies and follow-ups that save hours', href: '/services/ai-automation', icon: 'bot' },
  { label: 'UI/UX Design', text: 'Clean screens people understand at a glance', href: '/services/ui-ux-design', icon: 'layout' },
]

const companyMenu = [
  { label: 'About us', text: 'Who we are and how we work', href: '/about' },
  { label: 'Our work', text: 'Sites we have built and the results', href: '/our-work' },
  { label: 'Blog', text: 'Guides on websites, SEO and getting calls', href: '/blog' },
]

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', chevron: true, menu: 'services' },
  { label: 'Industries', href: '/industries', chevron: true, menu: 'industries' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Company', href: '/about', chevron: true, menu: 'company' },
  { label: 'Contact', href: '/contact' },
]

// Which nav item is active for the current page. Industry pages light up "Industries";
// the contact page lights up "Contact"; everything else keeps "Home" as before.
function getActiveLabel(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path.startsWith('/industries')) return 'Industries'
  if (path.startsWith('/services')) return 'Services'
  if (path === '/pricing') return 'Pricing'
  if (path === '/about' || path === '/our-work' || path.startsWith('/blog') || path.startsWith('/work/')) return 'Company'
  if (path === '/contact') return 'Contact'
  return 'Home'
}

const activeClass = 'bg-[rgba(255,255,255,0.1)] text-white'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpenMenu, setMobileOpenMenu] = useState(null)
  const industriesRef = useRef(null)
  const servicesRef = useRef(null)
  const companyRef = useRef(null)
  const menuRefs = { industries: industriesRef, services: servicesRef, company: companyRef }
  const activeLabel = getActiveLabel(window.location.pathname)

  useEffect(() => {
    if (!openMenu) return undefined
    const onPointerDown = (event) => {
      const ref = { industries: industriesRef, services: servicesRef, company: companyRef }[openMenu]
      if (ref.current && !ref.current.contains(event.target)) setOpenMenu(null)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  return (
    <header
      className="pointer-events-none sticky top-0 z-50 -mb-[102px] pt-[22px]"
    >
      <Container>
        <nav className="pointer-events-auto relative flex h-[80px] items-center justify-between rounded-[20px] pr-[6px] pl-[10px] sm:pr-[10px] sm:pl-[18px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] bg-[rgba(12,24,58,0.82)] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.18),0px_14px_30px_-16px_rgba(0,0,0,0.45)] ring-1 ring-[rgba(255,255,255,0.14)] backdrop-blur-xl" />
          <a href="/" aria-label="PixelXero home page" className="relative inline-flex">
            <img alt="PixelXero" src={imgLogo} className="h-[28px] w-auto brightness-0 invert sm:h-[40px]" />
          </a>

          <ul className="hidden items-center gap-[6px] xl:flex">
            {navLinks.map((link) => (
              <li
                key={link.label}
                ref={link.menu ? menuRefs[link.menu] : undefined}
                className={!link.menu || link.menu === 'company' ? 'relative' : undefined}
              >
                <div
                  className={`group relative flex h-[40px] items-center rounded-[12px] text-[15px] font-medium transition duration-300 ease-out hover:-translate-y-0.5 hover:text-white ${
                    link.label === activeLabel ? activeClass : 'text-[rgba(255,255,255,0.78)]'
                  }`}
                >
                  <a
                    href={link.href}
                    aria-current={link.label === activeLabel ? 'page' : undefined}
                    className={`flex h-full items-center pl-[14px] ${link.menu ? 'pr-[4px]' : 'pr-[14px]'}`}
                  >
                    {link.label}
                  </a>
                  {link.menu ? (
                    <button
                      type="button"
                      onClick={() => setOpenMenu((current) => (current === link.menu ? null : link.menu))}
                      aria-haspopup="true"
                      aria-expanded={openMenu === link.menu}
                      aria-label={`${openMenu === link.menu ? 'Close' : 'Open'} ${link.label} menu`}
                      className="flex h-full items-center pr-[14px]"
                    >
                      <img
                        alt=""
                        src={imgIcon5}
                        className={`size-[14px] transition-transform duration-200 ${openMenu === link.menu ? 'rotate-180' : ''}`}
                      />
                    </button>
                  ) : (
                    link.chevron && <img alt="" src={imgIcon5} className="mr-[14px] size-[14px]" />
                  )}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-[14px] bottom-[6px] left-[14px] h-[2px] origin-left scale-x-0 rounded-full bg-[#8fb0ff] transition duration-300 ease-out group-hover:scale-x-100"
                  />
                </div>
                {link.menu === 'services' && openMenu === 'services' && (
                  <div className="absolute inset-x-0 top-full pt-3">
                    <div className="overflow-hidden rounded-[22px] bg-[#0b1a4a] shadow-[0px_34px_70px_-22px_rgba(0,0,0,0.65)] ring-1 ring-[rgba(255,255,255,0.14)]">
                      <ul className="grid grid-cols-4 gap-2 p-3">
                        {serviceMenu.map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              className="group relative flex h-full min-h-[158px] flex-col rounded-[16px] p-[18px] ring-1 ring-transparent transition duration-200 hover:-translate-y-0.5 hover:bg-[rgba(255,255,255,0.07)] hover:ring-[rgba(255,255,255,0.12)] focus-visible:bg-[rgba(255,255,255,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5cd3ff]"
                            >
                              <span className="flex items-start justify-between">
                                <span className="flex size-[44px] items-center justify-center rounded-[13px] bg-gradient-to-br from-[#2457ff] to-[#25c4ff] text-white shadow-[0_10px_22px_-10px_rgba(36,87,255,0.9)] transition duration-200 group-hover:scale-105">
                                  <ServiceIcon name={item.icon} />
                                </span>
                                <svg viewBox="0 0 24 24" aria-hidden className="size-[16px] -translate-x-1 translate-y-1 text-[#8fb0ff] opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
                              </span>
                              <span className="pt-4 text-[15.5px] leading-[21px] font-semibold text-white">{item.label}</span>
                              <span className="pt-1.5 text-[13px] leading-[19px] text-[rgba(255,255,255,0.66)]">{item.text}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between gap-4 border-t border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-6 py-3.5">
                        <p className="text-[13.5px] text-[rgba(255,255,255,0.7)]">Not sure which one you need? Start with a free website &amp; SEO audit.</p>
                        <a href="/services" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[rgba(255,255,255,0.08)] px-4 py-2 text-[13.5px] font-semibold text-white ring-1 ring-[rgba(255,255,255,0.14)] transition duration-200 hover:bg-[#2457ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5cd3ff]">
                          View all services
                          <svg viewBox="0 0 24 24" aria-hidden className="size-[15px] transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
                {link.menu === 'company' && openMenu === 'company' && (
                  <div className="absolute left-0 top-full w-[340px] pt-3">
                    <div className="overflow-hidden rounded-[20px] bg-[#0b1a4a] p-2 shadow-[0px_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-[rgba(255,255,255,0.14)]">
                      <ul className="flex flex-col gap-[2px]">
                        {companyMenu.map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              className="group flex flex-col rounded-[12px] px-[14px] py-[10px] transition duration-200 hover:bg-[rgba(255,255,255,0.1)]"
                            >
                              <span className="text-[15px] font-medium text-white">{item.label}</span>
                              <span className="text-[13px] text-[rgba(255,255,255,0.65)]">{item.text}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {link.menu === 'industries' && openMenu === 'industries' && (
                  <div className="absolute inset-x-0 top-full pt-3">
                    <div className="overflow-hidden rounded-[20px] bg-[#0b1a4a] shadow-[0px_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-[rgba(255,255,255,0.14)]">
                      <div className="grid grid-cols-3 gap-x-10 px-8 pt-7 pb-6">
                        {[0, 1, 2].map((col) => (
                          <ul key={col} className="flex flex-col gap-[2px]">
                            {industryMenu.slice(col * perColumn, col * perColumn + perColumn).map((item) => (
                              <li key={item.label}>
                                <a
                                  href={item.href}
                                  className="group flex h-[44px] items-center justify-between rounded-[12px] px-[14px] text-[15px] font-medium text-[rgba(255,255,255,0.86)] transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white"
                                >
                                  <span className="flex min-w-0 items-center gap-3">
                                    <img alt="" src={iconArrow} className="size-[12px] shrink-0 brightness-0 invert opacity-0 -translate-x-1 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                                    {item.icon && (
                                      <span className="flex size-[30px] shrink-0 items-center justify-center rounded-[10px] bg-white/10">
                                        <img alt="" src={item.icon} className="size-[16px] brightness-0 invert" />
                                      </span>
                                    )}
                                    {item.label}
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="relative flex items-center gap-1 sm:gap-2">
            <Button href="/contact#free-audit" className="px-[10px] max-[359px]:hidden sm:px-[28px]">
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
              {navLinks.map((link) =>
                link.menu ? (
                  <li key={link.label}>
                    <div
                      className={`flex h-[48px] w-full items-center rounded-[12px] text-[16px] font-medium transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white ${
                        link.label === activeLabel ? activeClass : 'text-[rgba(255,255,255,0.86)]'
                      }`}
                    >
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={link.label === activeLabel ? 'page' : undefined}
                        className="flex h-full flex-1 items-center px-[14px] text-left"
                      >
                        {link.label}
                      </a>
                      <button
                        type="button"
                        onClick={() => setMobileOpenMenu((current) => (current === link.menu ? null : link.menu))}
                        aria-expanded={mobileOpenMenu === link.menu}
                        aria-label={`${mobileOpenMenu === link.menu ? 'Close' : 'Open'} ${link.label} menu`}
                        className="flex h-full items-center pr-[14px] pl-[8px]"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden className={`size-[16px] transition-transform duration-200 ${mobileOpenMenu === link.menu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                    </div>
                    {mobileOpenMenu === link.menu && (
                      <ul className="flex flex-col pl-4">
                        {(link.menu === 'services'
                          ? serviceMenu
                          : link.menu === 'company'
                            ? companyMenu
                            : industryMenu
                        ).map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                              className="group flex min-h-[52px] items-center justify-between gap-3 rounded-[12px] px-[12px] py-2 text-[15px] text-[rgba(255,255,255,0.82)] transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5cd3ff]"
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                {item.icon && link.menu === 'services' ? (
                                  <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#2457ff] to-[#25c4ff] text-white">
                                    <ServiceIcon name={item.icon} className="size-[18px]" />
                                  </span>
                                ) : item.icon ? (
                                  <span className="flex size-[28px] shrink-0 items-center justify-center rounded-[10px] bg-white/10">
                                    <img alt="" src={item.icon} className="size-[15px] brightness-0 invert" />
                                  </span>
                                ) : null}
                                <span className="flex min-w-0 flex-col">
                                  <span className="font-medium text-white">{item.label}</span>
                                  {link.menu === 'services' && item.text && (
                                    <span className="truncate text-[12.5px] text-[rgba(255,255,255,0.6)]">{item.text}</span>
                                  )}
                                </span>
                              </span>
                              <svg viewBox="0 0 24 24" aria-hidden className="size-[15px] shrink-0 text-[rgba(255,255,255,0.45)] transition duration-200 group-hover:translate-x-0.5 group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={link.label === activeLabel ? 'page' : undefined}
                      className={`flex h-[48px] items-center rounded-[12px] px-[14px] text-[16px] font-medium transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white ${
                        link.label === activeLabel ? activeClass : 'text-[rgba(255,255,255,0.86)]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          )}
        </nav>
      </Container>
    </header>
  )
}
