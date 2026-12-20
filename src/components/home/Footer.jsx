
import { useLayoutEffect, useRef } from 'react'
import imgLogo from '../../assets/images/figma/pixelxero-logo.svg'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion.js'
import imgSocial1 from '../../assets/images/figma/493d2.svg'
import imgSocial3 from '../../assets/images/figma/b9d8d.svg'
import Button, { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'

const services = [
  { label: 'Website Design and Development', href: '/services/website-design' },
  { label: 'Local SEO Services', href: '/services/local-seo' },
  { label: 'Landing Pages and CRO', href: '/services/landing-pages' },
  { label: 'E-commerce Development', href: '/services/ecommerce-development' },
  { label: 'Website Maintenance', href: '/services/website-maintenance' },
  { label: 'Branding and Graphic Design', href: '/services/branding-graphic-design' },
  { label: 'AI Automation', href: '/services/ai-automation' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
]
const industries = [
  { label: 'Roofing', href: '/industries/roofing' },
  { label: 'Plumbing', href: '/industries/plumbing' },
  { label: 'HVAC & heating', href: '/industries/hvac-heating' },
  { label: 'Dentists', href: '/industries/dentists' },
  { label: 'Law firms', href: '/industries/law-firm' },
  { label: 'Remodelers', href: '/industries/remodelers' },
  { label: 'Construction', href: '/industries/construction' },
  { label: 'Real estate', href: '/industries/real-estate' },
  { label: 'Restaurants', href: '/industries' },
  { label: 'View all', href: '/industries' },
]
const company = [
  { label: 'Our team', href: '/about' },
  { label: 'Our work', href: '/our-work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]
const socials = [
  { icon: imgSocial1, label: 'PixelXero on LinkedIn', href: 'https://www.linkedin.com/in/mubashiruix/' },
  { icon: imgSocial3, label: 'PixelXero on WhatsApp', href: 'https://wa.me/923297536841' },
]
const legal = [
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms of service', href: '/terms-of-service' },
  { label: 'Sitemap', href: '/sitemap.xml' },
]

// Shared hover for footer text links: the text brightens and slides a little to the right.
const linkClass =
  'inline-block text-[17px] leading-[26px] text-[rgba(255,255,255,0.62)] transition duration-200 ease-out hover:translate-x-1 hover:text-white'

export default function Footer() {
  const footerRef = useRef(null)

  // Links and contact lines appear one after another, top to bottom, as the footer scrolls into view.
  useLayoutEffect(() => {
    const footer = footerRef.current
    if (!footer || prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap.from(footer.querySelectorAll('[data-link]'), {
        autoAlpha: 0,
        y: 14,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: footer, start: 'top 85%', once: true },
      })
    }, footer)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-[#06102e] pt-20">
      <Container>
        <div className="flex flex-col gap-6 border-b border-[rgba(255,255,255,0.1)] pb-14 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-[620px] text-[32px] leading-[1.12] font-semibold tracking-[-0.025em] text-white sm:text-[40px] lg:text-[44px] lg:leading-[48.4px] lg:tracking-[-1.1px]">
            Ready to be the business <span className="text-[#8fb0ff]">customers call first?</span>
          </h2>
          <Button href="/contact#free-audit" className="shrink-0">
            Free website &amp; SEO audit
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))]">
          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1">
            <a href="/" aria-label="PixelXero home page" className="inline-flex">
              <img loading="lazy" decoding="async" alt="PixelXero" src={imgLogo} className="h-[34px] w-auto brightness-0 invert" />
            </a>
            <p className="max-w-[340px] pt-4 text-[17px] leading-[27px] text-[rgba(255,255,255,0.62)]">
              Websites, local SEO and CRO for local service businesses. One in-house team, one plan, one fair price.
            </p>
            <div className="flex gap-[10px] pt-[22px]">
              {socials.map((social) =>
                social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`flex size-[40px] cursor-pointer items-center justify-center rounded-[12px] bg-white ${liftClass}`}
                  >
                    <img loading="lazy" decoding="async" alt="" src={social.icon} className="size-[20px]" />
                  </a>
                ) : (
                  <div key={social.label} className={`flex size-[40px] cursor-pointer items-center justify-center rounded-[12px] bg-white ${liftClass}`}>
                    <img loading="lazy" decoding="async" alt="" src={social.icon} className="size-[20px]" />
                  </div>
                ),
              )}
            </div>
          </div>

          <FooterColumn title="Services" links={services} />
          <FooterColumn title="Industries" links={industries} />
          <FooterColumn title="Company" links={company} />

          <div data-reveal className="flex min-w-0 flex-col items-start">
            <p className="text-[17px] font-semibold text-white">Contact</p>
            <p data-link className="pt-4 text-[17px] leading-[26px] text-[rgba(255,255,255,0.62)]">
              Serving local businesses
              <br />
              across the US and UK
            </p>
            <a data-link href="mailto:mubashir6332@gmail.com" className={`max-w-full break-all pt-[11px] ${linkClass}`}>
              mubashir6332@gmail.com
            </a>
            <a data-link href="https://wa.me/923297536841" target="_blank" rel="noopener noreferrer" className={`pt-[11px] ${linkClass}`}>
              WhatsApp us
            </a>
          </div>
        </div>
      </Container>

      <div className="border-t border-[rgba(255,255,255,0.1)]">
        <Container className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-[rgba(255,255,255,0.5)]">© 2026 PixelXero. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-[26px] gap-y-2">
            {legal.map((item) => (
              <a key={item.label} data-link href={item.href} className="inline-block text-[15px] text-[rgba(255,255,255,0.5)] transition duration-200 ease-out hover:translate-x-1 hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div data-reveal className="flex flex-col items-start">
      <p className="text-[17px] font-semibold text-white">{title}</p>
      {links.map((link, index) => (
        <a key={link.label} data-link href={link.href} className={`${index === 0 ? 'pt-4' : 'pt-[11px]'} ${linkClass}`}>
          {link.label}
        </a>
      ))}
    </div>
  )
}
