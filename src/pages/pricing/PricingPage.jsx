
import { useState, useRef, useEffect } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Pricing from '../../components/home/Pricing.jsx'
import Reviews from '../../components/home/Reviews.jsx'
import Faq from '../../components/home/Faq.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'
import HowItWorks from '../../components/site/HowItWorks.jsx'
import { serviceFaqs } from '../../components/site/serviceFaqs.js'
import heroDesk from '../../assets/images/pricing/hero-desk.svg'

const included = [
  { title: 'A page for every service and town', text: 'Each one written for real searches.' },
  { title: 'Custom, mobile-first design', text: 'Built around your business and your phone visitors.' },
  { title: 'All copywriting included', text: 'Plain words that fit your trade.' },
  { title: 'SEO set up from day one', text: 'Page structure, schema and Google basics.' },
  { title: 'Leads sent straight to you', text: 'Email and WhatsApp, at once.' },
  { title: 'Domain and hosting, year one', text: 'Free, and registered in your name.' },
  { title: 'Live in about 4 weeks', text: 'About 2 hours of your time.' },
  { title: 'You own it', text: 'The site, the domain and the content.' },
]

// Each row: [feature, Website value, Growth Plan value]. '✓' means included, '—' means not in that plan.
const compare = [
  ['Custom website', '✓', '—'],
  ['Domain and hosting', 'Free, year one', '—'],
  ['Google Business Profile', '—', '✓'],
  ['Local SEO for every town', '—', '✓'],
  ['AI search optimization', '—', '✓'],
  ['Landing pages when needed', '—', '✓'],
  ['Care, backups and edits', '—', '✓'],
  ['Monthly report', '—', '✓'],
  ['Contract', 'None', 'Monthly, stop any time'],
]

const auditCopy = {
  title: 'Get a fixed price for your website.',
  text: 'Tell us about your business and what you need first. We reply within 1 business day with a clear, fixed-price plan.',
  checks: [
    'A fixed price for your website, in writing',
    'What the Growth Plan would add for your town',
    'A simple plan with no long contract',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

function Mark({ value }) {
  if (value === '✓') {
    return <span aria-label="Included" className="inline-flex size-[22px] items-center justify-center rounded-full bg-[#22c55e] text-[12px] font-bold text-white">✓</span>
  }
  if (value === '—') {
    return <span aria-label="Not included" className="text-[#9aa3b8]">—</span>
  }
  return <span className="text-[15px] font-medium text-[#0b1430]">{value}</span>
}

export default function PricingPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const includedRef = useRef(null)
  const [includedInView, setIncludedInView] = useState(false)
  useEffect(() => {
    const el = includedRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setIncludedInView(true); return undefined }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIncludedInView(true); io.disconnect() }
    }, { threshold: 0.18 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={<><span>Home</span><span aria-hidden className="text-[#5cd3ff]">→</span><span className="font-semibold text-white">Pricing</span></>}
        title="Simple Pricing."
        accent="No Long Contracts."
        text="One fixed price for your website, in writing, before we start. Add the Growth Plan only when you want us to help you grow."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'What is included', href: '#included' }}
        aside={
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <img src={heroDesk} alt="Designer working at a computer" fetchPriority="high" className="h-[540px] w-full rounded-[28px] object-cover object-[78%_50%] sm:h-[600px] lg:h-[640px]" />
            <div data-hero="card" className="absolute left-3 top-10 w-[min(300px,80%)] rounded-[20px] bg-white p-5 text-[#0b1430] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] sm:-left-8 sm:top-16">
              <p className="text-[11px] font-bold tracking-[1.6px] text-[#5a6378]">WEBSITE</p>
              <p className="pt-1 text-[40px] font-bold leading-none tracking-[-1px]">$599<span className="pl-1 text-[14px] font-medium tracking-normal text-[#5a6378]">one-time</span></p>
              <ul className="flex flex-col gap-2 pt-4 text-[13.5px] font-medium">
                {['Custom, mobile-first design', 'Copywriting included', 'Domain and hosting free, year one', 'Live in about 4 weeks'].map((item) => (
                  <li key={item} className="flex items-center gap-2"><span aria-hidden className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[10px] font-bold text-white">✓</span>{item}</li>
                ))}
              </ul>
            </div>
            <div data-hero="card" className="absolute bottom-8 right-3 w-[min(300px,80%)] rounded-[20px] bg-[#0b1a4a]/95 p-5 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] ring-1 ring-inset ring-white/10 sm:right-0 lg:-right-2">
              <p className="text-[11px] font-bold tracking-[1.6px] text-white/60">GROWTH PLAN</p>
              <p className="pt-1 text-[40px] font-bold leading-none tracking-[-1px]">$199<span className="pl-1 text-[14px] font-medium tracking-normal text-white/60">/ month</span></p>
              <ul className="flex flex-col gap-2 pt-4 text-[13.5px] font-medium">
                {['Local SEO for every town', 'Landing pages when needed', 'Care and monthly report'].map((item) => (
                  <li key={item} className="flex items-center gap-2"><span aria-hidden className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[10px] font-bold text-white">✓</span>{item}</li>
                ))}
              </ul>
              <p className="pt-3 text-[12.5px] text-white/60">Monthly. Stop any month.</p>
            </div>
          </div>
        }
      >
        <div className="grid w-full grid-cols-1 gap-3 pt-8 sm:grid-cols-3">
          {[
            ['From $599', 'One-time, fixed price.', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
            ['Live in 4 weeks', 'About 2 hours of your time.', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2'],
            ['You own it', 'Site and domain, in your name.', 'M20.6 13.4 11 3H4v7l9.6 10.4a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8ZM7.5 7.5h.01'],
          ].map(([title, text, path]) => (
            <div key={title} data-hero="chip" className="flex items-center gap-3 rounded-[16px] bg-white/[0.07] px-4 py-3.5 ring-1 ring-inset ring-white/10">
              <span aria-hidden className="flex size-[38px] shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#3c6cff] to-[#2457ff]">
                <svg viewBox="0 0 24 24" className="size-[19px]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[14.5px] font-semibold leading-tight">{title}</span>
                <span className="pt-0.5 text-[12px] leading-[15px] text-white/65">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </PageHero>

      <Pricing />

      <section ref={includedRef} id="included" className={`included-section relative overflow-hidden py-[80px] text-white lg:py-[96px] ${includedInView ? 'is-inview' : ''}`}>
        <style>{`
          .included-section{background:radial-gradient(900px 520px at 12% -10%,rgba(36,87,255,.45),transparent 60%),radial-gradient(800px 500px at 95% 110%,rgba(37,196,255,.22),transparent 60%),linear-gradient(135deg,#12257a 0%,#0b1a4a 45%,#06102e 100%)}
          .included-glow{position:absolute;border-radius:9999px;filter:blur(70px);pointer-events:none;animation:included-drift 11s ease-in-out infinite alternate}
          @keyframes included-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(50px,26px,0) scale(1.14)}}
          .included-head{opacity:0;transform:translateY(34px);transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1)}
          .included-section.is-inview .included-head{opacity:1;transform:none}
          .included-accent{background:linear-gradient(90deg,#7fa6ff,#5cd3ff,#7fa6ff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:included-shimmer 4.5s linear infinite}
          @keyframes included-shimmer{to{background-position:200% center}}
          .included-row{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s cubic-bezier(.22,1,.36,1),background-color .35s ease,box-shadow .35s ease}
          .included-section.is-inview .included-row{opacity:1;transform:none}
          .included-row:hover{transform:translateX(6px);background:rgba(255,255,255,.05);box-shadow:0 18px 40px -28px rgba(37,196,255,.65)}
          .included-line{transform:scaleX(0);transform-origin:left center;transition:transform .9s cubic-bezier(.22,1,.36,1)}
          .included-section.is-inview .included-line{transform:scaleX(1)}
          .included-check{transform:scale(.4);opacity:0;transition:transform .55s cubic-bezier(.34,1.56,.64,1),opacity .4s ease,box-shadow .35s ease}
          .included-section.is-inview .included-check{transform:scale(1);opacity:1}
          .included-row:hover .included-check{transform:scale(1.14) rotate(-6deg);box-shadow:0 0 0 7px rgba(34,197,94,.18),0 10px 24px -10px rgba(34,197,94,.9)}
          @media (prefers-reduced-motion: reduce){.included-section *,.included-section *::before,.included-section *::after{animation:none!important;transition:none!important}.included-head,.included-row,.included-check{opacity:1;transform:none}.included-line{transform:scaleX(1)}}
        `}</style>
        <span aria-hidden className="included-glow left-[-120px] top-[-80px] size-[340px] bg-[#2457ff]/35" />
        <span aria-hidden className="included-glow bottom-[-140px] right-[-80px] size-[380px] bg-[#25c4ff]/20" style={{ animationDelay: '-5s' }} />
        <Container className="relative">
          <div className="included-head flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-[10px]">
              <span aria-hidden className="h-[2px] w-[18px] rounded-[2px] bg-gradient-to-r from-[#7fa6ff] to-[#5cd3ff]" />
              <p className="text-[13px] font-semibold uppercase tracking-[1.04px] text-[#7fa6ff]">What is included</p>
            </div>
            <h2 className="pt-4 text-[36px] font-semibold leading-[1.1] tracking-[-1px] sm:text-[44px] lg:text-[48px] lg:leading-[1.08] lg:tracking-[-1.2px]">
              Everything in the <span className="included-accent">$599 website.</span>
            </h2>
            <p className="max-w-[640px] pt-4 text-[18px] leading-[28.8px] text-white/70">
              No add-ons to unlock the basics. This is what you get.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-14 sm:grid-cols-2 lg:gap-x-20">
            {included.map((item, i) => (
              <li key={item.title} className="included-row group relative flex gap-4 rounded-[16px] px-3 py-6" style={{ transitionDelay: `${0.12 + i * 0.09}s` }}>
                <span aria-hidden className="included-line absolute inset-x-3 top-0 h-px bg-white/15" style={{ transitionDelay: `${0.2 + i * 0.09}s` }} />
                <span aria-hidden className="included-check mt-0.5 flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[13px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(34,197,94,0.9)]" style={{ transitionDelay: `${0.28 + i * 0.09}s` }}>✓</span>
                <span className="flex flex-col">
                  <span className="text-[17px] font-bold">{item.title}</span>
                  <span className="pt-1 text-[15px] leading-[22px] text-white/65">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-page-reveal className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Compare plans</Eyebrow>
            <SectionTitle className="pt-4">
              Start with the website. <span className="text-[#2457ff]">Grow when you are ready.</span>
            </SectionTitle>
          </div>
          <div className="mt-12 overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_24px_44px_-34px_rgba(11,26,74,0.35)]">
            <div className="grid grid-cols-[1.4fr_1fr_1fr] border-b border-[#e6ecfb] bg-[#eef3ff] px-5 py-4 text-[14px] font-bold sm:px-8">
              <span>Feature</span>
              <span className="text-center">Website · $599</span>
              <span className="text-center">Growth Plan · $199/mo</span>
            </div>
            <ul>
              {compare.map(([feature, website, growth]) => (
                <li key={feature} className="grid grid-cols-[1.4fr_1fr_1fr] items-center border-b border-[#eef2fb] px-5 py-4 last:border-b-0 sm:px-8">
                  <span className="pr-3 text-[15px] font-medium text-[#0b1430]">{feature}</span>
                  <span className="flex justify-center text-center"><Mark value={website} /></span>
                  <span className="flex justify-center text-center"><Mark value={growth} /></span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <HowItWorks />
      <Reviews />
      <div id="faq">
        <Faq items={serviceFaqs} />
      </div>
      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={auditCopy} />
      </div>

      <Footer />
    </div>
  )
}
