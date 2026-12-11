import { useState } from 'react'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Pricing from '../../components/home/Pricing.jsx'
import Reviews from '../../components/home/Reviews.jsx'
import Faq from '../../components/home/Faq.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import imgWebDesign from '../../assets/images/services/svc-web-design.webp'
import imgLocalSeo from '../../assets/images/services/svc-local-seo.webp'
import imgLanding from '../../assets/images/services/svc-landing.webp'
import imgHeroTour from '../../assets/images/services/svc-hero-tour.webp'
import imgHeroMembership from '../../assets/images/services/svc-hero-membership.webp'
import imgHeroStore from '../../assets/images/services/svc-web-design.webp'
import imgRoofing from '../../assets/images/industries/roofing/hero.webp'
import imgPlumbing from '../../assets/images/industries/plumbing/hero.webp'
import imgDentists from '../../assets/images/industries/dentists/hero.webp'
import imgHvac from '../../assets/images/industries/hvac-heating/hero.webp'
import imgLaw from '../../assets/images/industries/law-firm/hero.webp'
import imgRemodelers from '../../assets/images/industries/remodelers/hero.webp'
import imgConstruction from '../../assets/images/industries/construction/hero.webp'
import imgRealEstate from '../../assets/images/industries/real-estate/pro-sale.webp'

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

const industries = [
  { name: 'Roofing', text: 'Repairs, storms, replacements', image: imgRoofing, href: '/industries/roofing' },
  { name: 'Plumbing', text: 'Emergency and routine calls', image: imgPlumbing, href: '/industries/plumbing' },
  { name: 'Dentists', text: 'New patient bookings', image: imgDentists, href: '/industries/dentists' },
  { name: 'HVAC', text: 'Heating and cooling jobs', image: imgHvac, href: '/industries/hvac-heating' },
  { name: 'Law firms', text: 'Consult requests', image: imgLaw, href: '/industries/law-firm' },
  { name: 'Remodelers', text: 'Estimate requests', image: imgRemodelers, href: '/industries/remodelers' },
  { name: 'Construction', text: 'Bids and projects', image: imgConstruction, href: '/industries/construction' },
  { name: 'Real estate', text: 'Buyers and sellers', image: imgRealEstate, href: '/industries/real-estate' },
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

const faqs = [
  {
    question: 'Which service do I need first?',
    answer: 'Most local businesses start with the website, because it is the base for everything else. If you already have a good site, we start with local SEO.',
  },
  {
    question: 'Can I buy only one service?',
    answer: 'Yes. Many clients start with the website only. You can add local SEO or landing pages later, when you are ready.',
  },
  {
    question: 'How much does it cost?',
    answer: 'A website starts at $599, paid once. The Growth Plan is $199 a month and is optional.',
  },
  {
    question: 'Do you work in my industry?',
    answer: 'We build websites for local service businesses such as roofers, plumbers, dentists and law firms. Tell us your trade and we will show you examples.',
  },
  {
    question: 'Who will I talk to?',
    answer: 'You talk to the team that builds your site. Mubashir reads every request personally.',
  },
  {
    question: 'Do I have to sign a long contract?',
    answer: 'No. You pay once for the website and you own it. If you add the Growth Plan, you can stop it at any time.',
  },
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

export default function ServicesPage() {
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div className="min-h-screen bg-white text-[#0b1430]">
      <Header />

      <HeroSection />
      <ServicesGrid />
      <HowTheyWork />
      <IndustryGrid />
      <Compare />
      <Reviews />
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
  return (
    <section className="relative overflow-hidden rounded-b-[36px] bg-[#06102e] pt-[120px] pb-[64px] text-white sm:rounded-b-[56px] lg:pt-[190px] lg:pb-[96px]">
      <div aria-hidden className="pointer-events-none absolute -left-[260px] top-[200px] size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.5),rgba(36,87,255,0))]" />
      <Container className="relative grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className="flex flex-col items-start">
          <nav aria-label="Breadcrumb" className="inline-flex h-[36px] items-center gap-2 rounded-full bg-white/10 px-[14px] text-[13.5px] font-medium text-white/75">
            <a href="/" className="hover:text-white">Services</a>
            <span aria-hidden>→</span>
            <span className="font-semibold text-white">All services</span>
          </nav>

          <h1 className="pt-6 text-[40px] leading-[1.08] font-semibold tracking-[-1.2px] sm:text-[50px] lg:text-[54px] lg:leading-[56px] lg:tracking-[-1.9px]">
            Website, Local SEO and Landing Pages.
            <span className="block bg-gradient-to-r from-[#8fb0ff] to-[#5cd3ff] bg-clip-text text-transparent">One Team. One Plan.</span>
          </h1>

          <p className="pt-5 max-w-[600px] text-[17px] leading-[28px] text-white/80 sm:text-[19px] sm:leading-[29.5px]">
            Everything a local service business needs to get found, trusted and called. Built by one in-house team, for one fair price.
          </p>

          <div className="flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row">
            <Button href="/contact#free-audit" className="w-full shadow-[0px_14px_14px_-4px_rgba(36,87,255,0.8)] sm:w-auto">
              Free website & SEO audit
            </Button>
            <a
              href="#services"
              className="inline-flex h-[52px] items-center justify-center rounded-[14px] bg-white/10 px-6 w-full sm:w-auto text-[16px] font-semibold text-white transition hover:bg-white/15"
            >
              See the services
            </a>
          </div>

          <ul className="grid w-full grid-cols-1 gap-3 pt-8 sm:grid-cols-3">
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

        <div className="relative hidden h-[560px] lg:block">
          <figure className="absolute left-[70px] top-0 w-[470px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_44px_-30px_rgba(0,0,0,0.55)]">
            <figcaption className="flex h-[30px] items-center bg-[#edf1fa] px-3 text-[10px] text-[#6b7690]">arviatours.com</figcaption>
            <img src={imgHeroTour} alt="Example tour booking website built by PixelXero" width="470" height="290" loading="lazy" decoding="async" className="h-[290px] w-full object-cover" />
          </figure>
          <figure className="absolute left-0 top-[200px] w-[470px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_44px_-30px_rgba(0,0,0,0.55)]">
            <figcaption className="flex h-[30px] items-center bg-[#edf1fa] px-3 text-[10px] text-[#6b7690]">ellamason.com</figcaption>
            <img src={imgHeroMembership} alt="Example membership website built by PixelXero" width="470" height="290" loading="lazy" decoding="async" className="h-[290px] w-full object-cover" />
          </figure>
          <figure className="absolute left-[150px] top-[380px] w-[470px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_44px_-30px_rgba(0,0,0,0.55)]">
            <figcaption className="flex h-[30px] items-center bg-[#edf1fa] px-3 text-[10px] text-[#6b7690]">customfiltersdirect.com</figcaption>
            <img src={imgHeroStore} alt="Example online store website built by PixelXero" width="470" height="290" loading="lazy" decoding="async" className="h-[290px] w-full object-cover" />
          </figure>
          {floatingChips.map((chip) => (
            <div
              key={chip.title}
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
    <section id="services" className="bg-gradient-to-b from-[#f4f7ff] to-[#eaf0ff] py-[80px] lg:py-[96px]">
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

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[300px_300px] lg:gap-4">
          <ServiceCard
            className="md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[420px]"
            image={imgWebDesign}
            alt="Custom website built for a local business, with clear service pages"
            badge="Website design"
            eyebrow="From $599 · one-time"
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
    <section className="relative overflow-hidden bg-[#06102e] py-[80px] text-white lg:py-[96px]">
      <div aria-hidden className="pointer-events-none absolute left-[144px] top-0 size-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),rgba(36,87,255,0))]" />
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
          <span className="flex size-[32px] items-center justify-center rounded-[10px] bg-[#2457ff] text-white">✉</span>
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

function IndustryGrid() {
  return (
    <section id="industries" className="bg-[#06102e] pb-[80px] text-white lg:pb-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>By industry</Eyebrow>
          <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px]">
            Websites for your <span className="text-[#8fb0ff]">trade.</span>
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {industries.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="group relative flex aspect-[4/3] overflow-hidden rounded-[22px] bg-[#0b1a4a] sm:aspect-[286/210] sm:rounded-[24px]"
              >
                <img src={item.image} alt={`${item.name} business at work, example of an industry we build websites for`} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e] via-[#06102e]/30 to-transparent" />
                <div className="relative mt-auto flex w-full flex-col p-4 sm:p-5">
                  <p className="text-[17px] font-semibold sm:text-[22px]">{item.name}</p>
                  <p className="text-[12.5px] text-white/75 sm:text-[13.5px]">{item.text}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Compare() {
  return (
    <section className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>Compare your options</Eyebrow>
          <h2 className="pt-4 max-w-[900px] text-[32px] leading-[1.15] font-semibold tracking-[-0.8px] sm:text-[42px] sm:tracking-[-1.1px]">
            Three vendors, or one team? <span className="text-[#2457ff]">The difference shows in your calls.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-6">
          <CompareCard tone="bad" title="With separate" bold="vendors" items={withoutUs} />
          <CompareCard tone="good" title="With PixelXero" bold="one team" items={withUs} />
        </div>
      </Container>
    </section>
  )
}

function CompareCard({ tone, title, bold, items }) {
  const isGood = tone === 'good'
  return (
    <div
      className={`relative rounded-[28px] px-6 pt-16 pb-10 text-white shadow-[0_40px_60px_-40px_rgba(11,26,74,0.6)] sm:px-10 ${
        isGood ? 'bg-gradient-to-br from-[#1f3fbf] to-[#0b1a4a]' : 'bg-gradient-to-br from-[#5b1d22] to-[#2a0d10]'
      }`}
    >
      <span
        aria-hidden
        className={`absolute left-1/2 top-[-30px] flex size-[62px] -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#f4f7ff] text-[24px] font-bold text-white ${
          isGood ? 'bg-[#22c55e]' : 'bg-[#dc2626]'
        }`}
      >
        {isGood ? '✓' : '✕'}
      </span>
      <h3 className="text-center text-[28px] leading-[1.15] font-light">
        {title} <span className="font-bold">{bold}</span>
      </h3>
      <p className="pt-5 text-center font-serif text-[18px] italic text-white/70">You’ll get this:</p>
      <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
        {items.map((item) => (
          <li
            key={item}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-[14.5px] font-medium ${isGood ? 'bg-white/15' : 'bg-white/10 text-white/85'}`}
          >
            <span aria-hidden className={`flex size-[18px] items-center justify-center rounded-full text-[11px] text-white ${isGood ? 'bg-[#22c55e]' : 'bg-[#dc2626]'}`}>
              {isGood ? '✓' : '✕'}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
