import { useLayoutEffect, useRef, useState } from 'react'
import imgImage from '../../assets/images/figma/31ca8.png'
import imgImagePixelXero from '../../assets/images/figma/85973.png'
import imgIcon from '../../assets/images/figma/fcb50.svg'
import imgIcon1 from '../../assets/images/figma/36713.svg'
import imgIcon2 from '../../assets/images/figma/f1eb4.svg'
import imgIcon3 from '../../assets/images/figma/4c5f0.svg'
import imgIcon4 from '../../assets/images/figma/2deba.svg'
import imgIcon5 from '../../assets/images/figma/0c3d7.svg'
import Container from '../ui/Container.jsx'
import IndustryStrip from './IndustryStrip.jsx'
import ParticleField from './ParticleField.jsx'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services', chevron: true },
  { label: 'Industries', href: '#industries', chevron: true },
  { label: 'Work', href: '#our-work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Team', href: '#team', chevron: true },
  { label: 'Contact', href: '#free-audit' },
]

const chips = [
  { icon: imgIcon2, title: 'Free audit', text: 'See what to fix. No cost.' },
  { icon: imgIcon3, title: 'Fixed price', text: 'One price, in writing.' },
  { icon: imgIcon4, title: 'Fast reply', text: 'Within 1 business day.' },
]

const heroShade =
  'radial-gradient(ellipse 50% 40% at 50% 38%, rgba(6,16,46,0.88) 0%, rgba(6,16,46,0.45) 60%, rgba(6,16,46,0) 88%), linear-gradient(180deg, rgba(6,16,46,0.55) 0%, rgba(6,16,46,0.1) 26%, rgba(6,16,46,0.25) 58%, rgba(6,16,46,0.97) 100%)'
const glow = 'radial-gradient(ellipse at center, rgba(36,87,255,0.55) 0%, rgba(36,87,255,0) 70%)'

export default function HeroSection() {
  const rootRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  // Intro: headline, subtitle, buttons and chips rise in one after another; the industry strip slides in.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero="title"]', { autoAlpha: 0, y: 40, duration: 1 })
        .from('[data-hero="sub"]', { autoAlpha: 0, y: 24, duration: 0.8 }, '-=0.6')
        .from('[data-hero="cta"]', { autoAlpha: 0, y: 20, scale: 0.96, duration: 0.7, clearProps: 'transform' }, '-=0.5')
        .from('[data-hero="chip"]', { autoAlpha: 0, y: 30, stagger: 0.12, duration: 0.7, clearProps: 'transform' }, '-=0.4')
        .from('[data-hero="strip"]', { autoAlpha: 0, x: 120, duration: 1.2, ease: 'power4.out' }, '-=1')
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} id="top" className="relative overflow-hidden bg-[#06102e] pb-3">
      <img alt="" src={imgImage} className="pointer-events-none absolute inset-0 size-full object-cover" />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: heroShade }} />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[58%] left-1/2 h-[160px] w-[500px] -translate-x-1/2"
        style={{ backgroundImage: glow }}
      />

      <Container className="relative">
        <nav className="relative mt-[22px] flex h-[80px] items-center justify-between rounded-[20px] pr-[10px] pl-[18px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] bg-[rgba(255,255,255,0.06)] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.12)]" />
          <img alt="PixelXero" src={imgImagePixelXero} className="relative size-[64px] object-cover" />

          <ul className="relative hidden items-center gap-[6px] lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`flex h-[40px] items-center gap-[6px] rounded-[12px] px-[14px] text-[15px] font-medium transition duration-200 hover:bg-[rgba(255,255,255,0.1)] hover:text-white ${
                    link.label === 'Home' ? 'bg-[rgba(255,255,255,0.1)] text-white' : 'text-[rgba(255,255,255,0.78)]'
                  }`}
                >
                  {link.label}
                  {link.chevron && <img alt="" src={imgIcon5} className="size-[14px]" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="relative flex items-center gap-2">
            <a
              data-btn
              href="#free-audit"
              className="flex h-[48px] items-center rounded-[14px] bg-[#2457ff] px-[16px] text-[15px] font-semibold whitespace-nowrap text-white sm:px-[22px] sm:text-[16px]"
            >
              <span className="sm:hidden">Free audit</span>
              <span className="hidden sm:inline">Free website &amp; SEO audit</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="flex size-[48px] items-center justify-center rounded-[14px] bg-[rgba(255,255,255,0.1)] text-white lg:hidden"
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

        <div className="mt-[58px] flex flex-col items-center text-center">
          <div className="relative inline-flex h-[40px] items-center gap-3 rounded-full pr-4 pl-[6px]">
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full bg-[rgba(255,255,255,0.07)]" />
            <div className="relative flex items-start">
              <div className="relative flex size-[28px] items-center justify-center rounded-[14px] border-2 border-[#0f1e52] bg-[#2457ff]">
                <img alt="" src={imgIcon} className="size-[13px]" />
              </div>
              <div className="relative -ml-2 flex size-[28px] items-center justify-center rounded-[14px] border-2 border-[#0f1e52] bg-[#16a34a] text-[11px] font-bold text-white">
                G
              </div>
              <div className="relative -ml-2 flex size-[28px] items-center justify-center rounded-[14px] border-2 border-[#0f1e52] bg-[#0ea5e9]">
                <img alt="" src={imgIcon1} className="size-[13px]" />
              </div>
            </div>
            <p className="relative text-[14px] font-medium text-[rgba(255,255,255,0.86)]">
              Trusted by contractors, clinics and local service businesses
            </p>
          </div>

          <h1
            data-hero="title"
            className="mt-6 text-[40px] leading-[1.04] font-semibold tracking-[-0.035em] text-white sm:text-[56px] lg:text-[72px] lg:leading-[74.88px] lg:tracking-[-2.52px]"
          >
            <span className="block">We Help Local Businesses</span>
            <span className="block bg-gradient-to-r from-[#7fa6ff] to-[#5cd3ff] bg-clip-text text-transparent">
              Get More Customers
            </span>
          </h1>

          <p
            data-hero="sub"
            className="mt-[22px] max-w-[640px] text-[17px] leading-[1.55] text-[rgba(255,255,255,0.74)] sm:text-[19px] sm:leading-[29.45px]"
          >
            Websites and local SEO for roofers, HVAC pros, dentists and other service businesses, built to turn nearby
            searches into phone calls.
          </p>

          <div data-hero="cta" className="mt-[34px] flex flex-col items-center gap-3 sm:flex-row">
            <a
              data-btn
              href="#free-audit"
              className="flex h-[54px] items-center justify-center rounded-[14px] bg-[#2457ff] px-[28px] text-[16px] font-semibold whitespace-nowrap text-white"
            >
              Free website &amp; SEO audit
            </a>
            <a
              data-btn
              href="#our-work"
              className="flex h-[54px] items-center justify-center rounded-[14px] bg-white px-[28px] text-[16px] font-semibold whitespace-nowrap text-[#0b1a4a]"
            >
              See our work
            </a>
          </div>

          <div className="mt-[27px] grid w-full max-w-[810px] gap-3 sm:grid-cols-3">
            {chips.map((chip) => (
              <HeroChip key={chip.title} {...chip} />
            ))}
          </div>
        </div>
      </Container>

      <div className="relative mt-[52px]">
        <IndustryStrip />
      </div>

      <ParticleField />
    </section>
  )
}

function HeroChip({ icon, title, text }) {
  return (
    <div data-hero="chip" className="relative flex min-w-0 items-center gap-3 rounded-[16px] px-[14px] py-[11px] text-left">
      <div aria-hidden className="absolute inset-0 rounded-[16px] bg-gradient-to-b from-[rgba(255,255,255,0.12)] to-[rgba(255,255,255,0.03)] backdrop-blur-[8px]" />
      <div
        className="relative flex size-[42px] shrink-0 items-center justify-center rounded-[13px] drop-shadow-[0px_8px_8px_rgba(20,50,170,0.9)]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 15%, rgba(143,176,255,1) 0%, rgba(59,107,255,1) 45%, rgba(27,61,184,1) 100%)',
        }}
      >
        <img alt="" src={icon} className="size-[20px]" />
        <div aria-hidden className="absolute inset-0 rounded-[13px] shadow-[inset_0px_1.5px_1px_0px_rgba(255,255,255,0.55),inset_0px_-5px_8px_0px_rgba(6,16,46,0.4)]" />
      </div>
      <div className="relative flex flex-col items-start">
        <p className="text-[15px] font-semibold text-white">{title}</p>
        <p className="text-[13px] leading-[1.35] text-[rgba(255,255,255,0.68)]">{text}</p>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[16px] shadow-[inset_0px_1px_10px_0px_rgba(255,255,255,0.3),inset_0px_-14px_22px_0px_rgba(4,12,40,0.38)]" />
    </div>
  )
}
