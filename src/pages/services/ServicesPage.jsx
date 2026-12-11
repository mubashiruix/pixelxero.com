
import { useLayoutEffect, useRef, useState  } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Pricing from '../../components/home/Pricing.jsx'
import Reviews from '../../components/home/Reviews.jsx'
import { reviews as allReviews } from '../../components/home/reviewsData.js'
import Faq from '../../components/home/Faq.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import IndustryGrid from '../../components/site/IndustryGrid.jsx'
import { serviceFaqs as faqs } from '../../components/site/serviceFaqs.js'
import imgWebDesign from '../../assets/images/services/svc-web-design.webp'
import imgLocalSeo from '../../assets/images/services/svc-local-seo.webp'
import imgLanding from '../../assets/images/services/svc-landing.webp'
import imgHeroTour from '../../assets/images/services/svc-hero-tour.webp'
import imgHeroMembership from '../../assets/images/services/svc-hero-membership.webp'
import imgHeroStore from '../../assets/images/services/svc-web-design.webp'
import compareSeparate from '../../assets/images/services/compare-separate.webp'
import compareOneTeam from '../../assets/images/services/compare-one-team.webp'
import './compare.css'

const heroStats = [
  { title: 'From $599', text: 'One-time, fixed price.' },
  { title: 'Live in 4 weeks', text: 'About 2 hours of your time.' },
  { title: 'You own it', text: 'Site and domain, in your name.' },
]

const floatingChips = [
  { title: 'One team', text: 'No hand-offs', tone: 'green', className: 'left-[-40px] top-[10px]' },
  { title: 'One plan', text: 'Build, grow, keep', tone: 'blue', className: 'right-[-20px] top-[300px]' },
  { title: 'Fixed price', text: 'In writing, upfront', tone: 'amber', className: 'left-[60px] bottom-[10px]' },
]

const steps = [
  { no: '01', title: 'We build', text: 'A fast, clear website with a page for every service.' },
  { no: '02', title: 'You get found', text: 'Local SEO puts you on Maps, Search and AI answers.' },
  { no: '03', title: 'They convert', text: 'Focused pages turn visits into calls and requests.' },
  { no: '04', title: 'We keep it growing', text: 'Care, reports and fixes, month after month.' },
]


const withoutUs = [
  'A designer who ignores SEO',
  'An SEO who cannot edit the site',
  'Nobody owns the result',
  'Three invoices, three contracts',
  'Slow answers between teams',
  'Reports that do not agree',
  'You manage everyone',
]

const withUs = [
  'Design built with SEO in mind',
  'SEO and site in one team',
  'One team owns your calls',
  'One plan, one fair price',
  'Fast replies from one inbox',
  'One simple monthly report',
  'We do the managing',
]


const auditCopy = {
  title: 'Let us look at your website. It is free.',
  text: 'Tell us about your business and what you need first. We check your site, your Google listing and your competitors. Then we show you what to fix.',
  checks: [
    'A list of what to fix on your site and Google listing',
    'How you compare with your top 3 competitors',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

// The services page shows three of the client reviews, as in the Figma design.
const serviceReviews = ['Maria Gonzalez', 'Carlos Martinez', 'Amanda Brooks'].map((name) => allReviews.find((review) => review.name === name))

export default function ServicesPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <HeroSection />
      <ServicesGrid />
      <HowTheyWork />
      <IndustryGrid />
      <Compare />
      <Reviews items={serviceReviews} />
      <Pricing />
      <div id="faq">
        <Faq items={faqs} />
      </div>
      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={auditCopy} />
      </div>

      <Footer />
    </div>
  )
}

function HeroSection() {
  const visualRef = useRef(null)

  // Mockups rise in one after another, then the chips float gently. Skipped for reduced motion.
  useLayoutEffect(() => {
    const root = visualRef.current
    if (!root || prefersReducedMotion()) return undefined
    const mocks = root.querySelectorAll('[data-anim="mock"]')
    const chips = root.querySelectorAll('[data-anim="chip"]')
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
    intro.fromTo(mocks, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.15 })
    intro.fromTo(chips, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.12 }, '-=0.4')
    const floats = [...chips].map((chip, index) =>
      gsap.to(chip, { y: index % 2 ? 8 : -8, duration: 2.4 + index * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.2 })
    )
    return () => {
      intro.kill()
      floats.forEach((tween) => tween.kill())
    }
  }, [])

  return (
    <section className="relative overflow-hidden rounded-b-[36px] bg-[#06102e] pt-[120px] pb-[64px] text-white sm:rounded-b-[56px] lg:pt-[190px] lg:pb-[96px]">
      <div aria-hidden className="pointer-events-none absolute -left-[260px] top-[200px] size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.5),rgba(36,87,255,0))]" />
      <Container className="relative grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className="flex flex-col items-start">
          <nav data-hero="crumb" aria-label="Breadcrumb" className="inline-flex h-[36px] items-center gap-2 rounded-full bg-white/10 px-[14px] text-[13.5px] font-semibold text-white">
            Services
          </nav>

          <h1 data-hero="title" className="pt-6 text-[40px] leading-[1.08] font-semibold tracking-[-1.2px] sm:text-[50px] lg:text-[54px] lg:leading-[56px] lg:tracking-[-1.9px]">
            Website, Local SEO and Landing Pages.
            <span className="block bg-gradient-to-r from-[#8fb0ff] to-[#5cd3ff] bg-clip-text text-transparent">One Team. One Plan.</span>
          </h1>

          <p data-hero="copy" className="pt-5 max-w-[600px] text-[17px] leading-[28px] text-white/80 sm:text-[19px] sm:leading-[29.5px]">
            Everything a local service business needs to get found, trusted and called. Built by one in-house team, for one fair price.
          </p>

          <div className="flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row">
            <Button data-hero="cta-item" href="/contact#free-audit" className="w-full shadow-[0px_14px_14px_-4px_rgba(36,87,255,0.8)] sm:w-auto">
              Free website & SEO audit
            </Button>
            <a
              data-hero="cta-item"
              href="#services"
              className="inline-flex h-[52px] items-center justify-center rounded-[14px] bg-white/10 px-6 w-full sm:w-auto text-[16px] font-semibold text-white transition hover:bg-white/15"
            >
              See the services
            </a>
          </div>

          <ul data-stagger className="grid w-full grid-cols-1 gap-3 pt-8 sm:grid-cols-3">
            {heroStats.map((item) => (
              <li key={item.title} className="flex items-center gap-3 rounded-[16px] bg-white/[0.08] px-4 py-3">
                <span aria-hidden className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[15px] font-bold">
                  ✓
                </span>
                <span className="flex flex-col">
                  <span className="text-[15px] font-semibold">{item.title}</span>
                  <span className="text-[12.5px] text-white/65">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={visualRef} className="relative hidden h-[560px] lg:block">
          <figure data-anim="mock" className="absolute left-[70px] top-0 w-[470px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_44px_-30px_rgba(0,0,0,0.55)]">
            <figcaption className="flex h-[30px] items-center bg-[#edf1fa] px-3 text-[10px] text-[#6b7690]">arviatours.com</figcaption>
            <img src={imgHeroTour} alt="Example tour booking website built by PixelXero" width="1200" height="750" loading="lazy" decoding="async" className="block h-auto w-full" />
          </figure>
          <figure data-anim="mock" className="absolute left-0 top-[200px] w-[470px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_44px_-30px_rgba(0,0,0,0.55)]">
            <figcaption className="flex h-[30px] items-center bg-[#edf1fa] px-3 text-[10px] text-[#6b7690]">ellamason.com</figcaption>
            <img src={imgHeroMembership} alt="Example membership website built by PixelXero" width="1200" height="750" loading="lazy" decoding="async" className="block h-auto w-full" />
          </figure>
          <figure data-anim="mock" className="absolute left-[150px] top-[380px] w-[470px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_44px_-30px_rgba(0,0,0,0.55)]">
            <figcaption className="flex h-[30px] items-center bg-[#edf1fa] px-3 text-[10px] text-[#6b7690]">customfiltersdirect.com</figcaption>
            <img src={imgHeroStore} alt="Example online store website built by PixelXero" width="1200" height="750" loading="lazy" decoding="async" className="block h-auto w-full" />
          </figure>
          {floatingChips.map((chip) => (
            <div
              key={chip.title}
              data-anim="chip"
              className={`absolute flex items-center gap-2.5 rounded-[16px] bg-[#0a1846]/80 px-4 py-3 shadow-[0_24px_40px_0_rgba(0,0,0,0.6)] backdrop-blur-md ${chip.className}`}
            >
              <span
                className={`flex size-[26px] items-center justify-center rounded-[8px] text-[12px] font-bold ${
                  chip.tone === 'green' ? 'bg-[#22c55e]' : chip.tone === 'blue' ? 'bg-[#2457ff]' : 'bg-[#f59e0b]'
                }`}
              >
                ✓
              </span>
              <span className="flex flex-col">
                <span className="text-[14px] font-semibold">{chip.title}</span>
                <span className="text-[11px] text-white/65">{chip.text}</span>
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

function ServicesGrid() {
  return (
    <section data-page-reveal id="services" className="bg-gradient-to-b from-[#f4f7ff] to-[#eaf0ff] py-[80px] lg:py-[96px]">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start">
            <Eyebrow>Our services</Eyebrow>
            <SectionTitle className="pt-4">
              Everything you need <span className="text-[#2457ff]">to get the call.</span>
            </SectionTitle>
          </div>
          <p className="max-w-[480px] text-[18px] leading-[28.8px] text-[#5a6378]">Start with one, or use all three. They are built to work together.</p>
        </div>

        <div data-stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[300px_300px] lg:gap-4">
          <ServiceCard
            className="md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[420px]"
            image={imgWebDesign}
            alt="Custom website built for a local business, with clear service pages"
            badge="Website design"
            extra={
              <div className="absolute top-6 left-6 rounded-[16px] bg-white px-4 py-3 text-[#0b1430] shadow-[0_24px_50px_0_rgba(6,16,46,0.5)]">
                <span className="block text-[11px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">From $599 · one-time</span>
                <span className="block pt-1 text-[15px] font-bold">Custom, mobile-first site</span>
              </div>
            }
            title="A website built to get calls"
            text="Custom design, clear pages and your own domain. Live in about 4 weeks."
            href="/services/website-design"
            large
          />
          <ServiceCard
            className="md:col-span-2 lg:col-span-2"
            image={imgLocalSeo}
            alt="Aerial view of suburban houses, the kind of local area our local SEO targets"
            badge="Local SEO & AI search"
            title="Show up where people search"
            text="Google Maps, Google Search and AI answers."
            href="/services/local-seo"
            extra={<MapsCard />}
          />
          <ServiceCard
            className="lg:col-span-1"
            image={imgLanding}
            alt="Landing page example with a clear call to action"
            badge="Landing pages & CRO"
            title="Turn clicks into calls"
            href="/services/landing-pages"
            small
          />
          <CareCard />
        </div>
      </Container>
    </section>
  )
}

function ServiceCard({ className = '', image, alt, badge, eyebrow, title, text, href, extra, large, small }) {
  return (
    <a
      href={href}
      className={`group relative block overflow-hidden rounded-[30px] bg-white shadow-[0_0_0_1px_rgba(11,26,74,0.08),0_40px_60px_-44px_rgba(11,26,74,0.6)] transition duration-300 hover:-translate-y-1 ${className}`}
    >
      <img src={image} alt={alt} loading="lazy" decoding="async" width="1300" height="812" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-[#06102ee0]" />
      {extra}
      <div className={`absolute inset-x-0 bottom-0 flex flex-col items-start ${large ? 'p-7 lg:p-6' : 'p-6'}`}>
        <span className="inline-flex h-[26px] items-center rounded-full bg-white/20 px-[11px] font-mono text-[12.5px] font-bold text-white backdrop-blur-sm">{badge}</span>
        {eyebrow && <span className="pt-2 text-[11px] font-bold tracking-[0.9px] text-white/75 uppercase">{eyebrow}</span>}
        <h3 className={`pt-2 font-semibold text-white ${large ? 'text-[30px] leading-[36px] sm:text-[34px]' : small ? 'text-[24px] leading-[30px]' : 'text-[26px] leading-[30px]'}`}>{title}</h3>
        {text && <p className="pt-1.5 text-[14.5px] leading-[21px] text-white/85">{text}</p>}
      </div>
    </a>
  )
}

function MapsCard() {
  return (
    <div className="absolute left-[12px] top-[18px] right-auto flex w-[calc(100%-24px)] max-w-[300px] flex-col gap-2 rounded-[18px] bg-white/90 px-4 py-3 shadow-[0_24px_50px_0_rgba(6,16,46,0.55)] backdrop-blur-md sm:right-[24px] sm:left-auto">
      <p className="text-[11px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">Google Maps · plumber near me</p>
      <div className="flex items-center gap-2.5 pt-1">
        <span className="flex size-[30px] items-center justify-center rounded-[10px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[14px] font-bold text-white">1</span>
        <span className="text-[15px] font-bold text-[#0b1430]">Your Business</span>
      </div>
    </div>
  )
}

function CareCard() {
  return (
    <a
      href="/contact#free-audit"
      className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[30px] bg-gradient-to-br from-[#2457ff] via-[#1b3fd0] to-[#0b1a4a] p-6 text-white shadow-[0_40px_60px_-44px_rgba(11,26,74,0.6)] transition duration-300 hover:-translate-y-1"
    >
      <div aria-hidden className="absolute -left-[16px] -top-[120px] size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(143,176,255,0.5),rgba(143,176,255,0))]" />
      <div className="relative inline-flex w-fit items-center gap-3 rounded-[16px] bg-white px-4 py-3 text-[#0b1430] shadow-[0_24px_50px_0_rgba(6,16,46,0.5)]">
        <span className="flex size-[30px] items-center justify-center rounded-[15px] bg-[#22c55e] text-white">✓</span>
        <span className="flex flex-col">
          <span className="text-[11px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">Care & hosting</span>
          <span className="text-[15px] font-bold">Updated and secure</span>
        </span>
      </div>
      <div className="relative">
        <h3 className="text-[26px] leading-[30px] font-semibold">Website care</h3>
        <p className="pt-1.5 text-[14.5px] text-white/80">Hosting, backups, edits.</p>
      </div>
    </a>
  )
}

function HowTheyWork() {
  return (
    <section data-page-reveal className="relative overflow-hidden py-[80px] text-white lg:py-[96px]" style={{ background: 'radial-gradient(ellipse 70% 80% at 0% 0%, rgba(36,87,255,0.55), rgba(36,87,255,0) 70%), linear-gradient(160deg, #06102e 35%, #0a2a4a 100%)' }}>
      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>How they work together</Eyebrow>
          <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px] sm:tracking-[-1.3px]">
            One plan, <span className="bg-gradient-to-r from-[#8fb0ff] to-[#5cd3ff] bg-clip-text text-transparent">four moves.</span>
          </h2>
          <p className="pt-4 max-w-[640px] text-[17px] leading-[28px] text-white/75 sm:text-[18px]">Each service feeds the next. That is why one team beats three vendors.</p>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-14">
          {steps.map((step, index) => (
            <li key={step.no} className="relative flex flex-col">
              <div className="relative flex h-[250px] flex-col overflow-hidden rounded-[24px] bg-white/[0.07] p-[18px] ring-1 ring-inset ring-white/15">
                <StepVisual index={index} />
              </div>
              {index < steps.length - 1 && (
                <span aria-hidden className="absolute -right-[38px] top-[120px] hidden h-[2px] w-[28px] rounded-[2px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff] lg:block" />
              )}
              <p className="pt-6 font-mono text-[13px] font-bold text-[#7fe0ff]">{step.no}</p>
              <h3 className="pt-1 text-[22px] font-bold">{step.title}</h3>
              <p className="pt-1.5 text-[14.5px] leading-[21.75px] text-white/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function StepVisual({ index }) {
  if (index === 0) {
    return (
      <div className="flex flex-col gap-[7px]">
        <div className="h-[12px] w-[100px] rounded-[6px] bg-white/20" />
        <div className="h-[44px] w-full rounded-[6px] bg-[#2457ff]" />
        <div className="h-[10px] w-[188px] rounded-[6px] bg-white/20" />
        <div className="flex gap-[7px]">
          <div className="h-[44px] flex-1 rounded-[6px] bg-white/20" />
          <div className="h-[44px] flex-1 rounded-[6px] bg-white/20" />
        </div>
        <div className="h-[26px] w-full rounded-[6px] bg-[#22c55e]" />
      </div>
    )
  }
  if (index === 1) {
    return (
      <div className="rounded-[12px] bg-white p-3 text-[#0b1430]">
        <div className="flex items-center gap-2 text-[12px] text-[#475069]">
          <span className="rounded-[4px] border border-[#0b1430] px-1.5 text-[10.5px] font-bold">Maps</span>
          Plumber near me
        </div>
        <p className="pt-1 text-[14px] font-semibold text-[#1a56db]">Your Business</p>
        <p className="text-[12px] text-[#475069]">Open now · Call · Directions</p>
      </div>
    )
  }
  if (index === 2) {
    return (
      <div className="flex flex-col gap-2.5 pt-2">
        <div className="flex items-center gap-2.5 rounded-[14px] bg-white px-3.5 py-3 text-[#0b1430]">
          <span className="flex size-[32px] items-center justify-center rounded-[10px] bg-[#22c55e] text-white">✆</span>
          <span className="flex flex-col">
            <span className="text-[10.5px] font-semibold tracking-[0.4px] text-[#6b7690] uppercase">New call</span>
            <span className="text-[14px] font-bold">From the call button</span>
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-[14px] bg-white px-3.5 py-3 text-[#0b1430]">
          <span className="flex size-[32px] items-center justify-center rounded-[10px] bg-[#2457ff] text-white"><svg viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M4 11.5a7.5 7.5 0 1 1 3.4 6.3L4 19l1.3-3.9A7.4 7.4 0 0 1 4 11.5z" /></svg></span>
          <span className="flex flex-col">
            <span className="text-[10.5px] font-semibold tracking-[0.4px] text-[#6b7690] uppercase">New request</span>
            <span className="text-[14px] font-bold">Sent to your WhatsApp</span>
          </span>
        </div>
      </div>
    )
  }
  return (
    <div className="flex h-full items-end gap-2.5 pb-1.5">
      {[72, 114, 100, 162, 191].map((height, barIndex) => (
        <div
          key={height}
          className={`flex-1 rounded-[8px] ${barIndex === 4 ? 'bg-gradient-to-b from-[#7ee2a0] to-[#22c55e]' : 'bg-gradient-to-b from-[#25c4ff] to-[#2457ff]'}`}
          style={{ height }}
        />
      ))}
    </div>
  )
}

const compareSlots = {
  bad: [
    ['cmp-l1', 'cmp-rot-a'], ['cmp-l2', 'cmp-rot-b'], ['cmp-l3', 'cmp-rot-c'], ['cmp-l4', 'cmp-rot-b'],
    ['cmp-l5', 'cmp-rot-a'], ['cmp-l6', 'cmp-rot-c'], ['cmp-l7', 'cmp-rot-a'],
  ],
  good: [
    ['cmp-r1', 'cmp-rot-a'], ['cmp-r2', 'cmp-rot-b'], ['cmp-r3', 'cmp-rot-c'], ['cmp-r4', 'cmp-rot-b'],
    ['cmp-r5', 'cmp-rot-a'], ['cmp-r6', 'cmp-rot-c'], ['cmp-r7', 'cmp-rot-a'],
  ],
}

function Compare() {
  return (
    <section data-page-reveal className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>Compare your options</Eyebrow>
          <h2 className="pt-4 max-w-[900px] text-[32px] leading-[1.15] font-semibold tracking-[-0.8px] sm:text-[42px] sm:tracking-[-1.1px] lg:max-w-none lg:text-[46px] lg:tracking-[-1.3px]">
            Three vendors, or one team? <span className="text-[#2457ff]">The difference shows in your calls.</span>
          </h2>
        </div>

        <div data-stagger className="mt-[72px] grid gap-8 md:grid-cols-2 md:gap-6 lg:gap-[24px]">
          <CompareCard tone="bad" title="With separate" bold="vendors" items={withoutUs} photo={compareSeparate} />
          <CompareCard tone="good" title="With PixelXero" bold="one team" items={withUs} photo={compareOneTeam} />
        </div>
      </Container>
    </section>
  )
}

function CompareCard({ tone, title, bold, items, photo }) {
  const isGood = tone === 'good'
  const background = isGood
    ? 'radial-gradient(ellipse at 50% 100%, rgba(36,87,255,0.6), rgba(36,87,255,0) 60%), linear-gradient(180deg, rgb(7,18,58) 0%, rgb(11,31,102) 100%)'
    : 'radial-gradient(ellipse at 50% 100%, rgba(229,72,77,0.5), rgba(229,72,77,0) 60%), linear-gradient(180deg, rgb(20,9,15) 0%, rgb(42,15,24) 100%)'
  return (
    <div className={`cmp-card ${isGood ? 'cmp-card-good' : ''} relative h-auto pt-[72px] pb-2 text-white lg:pt-0 lg:pb-0`}>
      <div className="cmp-bg" aria-hidden style={{ background }}>
        <img src={photo} alt="" loading="lazy" decoding="async" className="cmp-photo" />
      </div>

      <span
        aria-hidden
        className={`absolute left-1/2 top-[-32px] z-10 flex size-[64px] -translate-x-1/2 items-center justify-center rounded-[32px] shadow-[0_0_0_8px_#f4f7ff,0_20px_30px_-10px_rgba(6,16,46,0.5)] lg:left-[290px] lg:translate-x-0 ${
          isGood ? 'bg-gradient-to-b from-[#22c55e] to-[#15803d]' : 'bg-gradient-to-b from-[#c0343a] to-[#7e1d26]'
        }`}
      >
        {isGood ? (
          <svg viewBox="0 0 24 24" className="size-[28px]" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-[24px]" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        )}
      </span>

      <div className="relative px-6 pt-[52px] text-center lg:px-0 lg:pt-[78px]">
        <h3 className="text-[28px] leading-[1.15] font-light sm:text-[34px] sm:leading-[38px]">
          {title} <span className="block font-bold sm:inline">{bold}</span>
        </h3>
        <p className="pt-5 font-serif text-[20px] italic text-white/75 lg:pt-[18px] lg:text-[22px]" style={{ fontFamily: 'Georgia, serif' }}>
          You’ll get this:
        </p>
      </div>

      <ul className="cmp-chips relative lg:absolute">
        {items.map((item, index) => {
          const [place, rotate] = compareSlots[tone][index]
          return (
            <li key={item} className={`cmp-slot ${place}`}>
              <span className={`cmp-chip ${rotate} ${isGood ? 'cmp-chip-good' : 'cmp-chip-bad'}`}>
                <span aria-hidden className={`cmp-icon ${isGood ? 'bg-[#22c55e]' : 'bg-[#e5484d]/30'}`}>
                  {isGood ? (
                    <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="size-[11px]" fill="none" stroke="#ffb3b6" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  )}
                </span>
                {item}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
