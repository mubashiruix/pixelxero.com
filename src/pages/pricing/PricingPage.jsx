
import { useState, useRef, useEffect } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Pricing from '../../components/home/Pricing.jsx'
import Reviews from '../../components/home/Reviews.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'
import StepsSection from '../../components/site/StepsSection.jsx'
import imgWhatsApp from '../../assets/images/figma/371ea.svg'
import imgEmail from '../../assets/images/figma/562d5.svg'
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
  ['Custom website', '✓', '✓'],
  ['Domain and hosting', 'Free, year one', '✓'],
  ['Google Business Profile', '—', '✓'],
  ['Local SEO for every town', '—', '✓'],
  ['AI search optimization', '—', '✓'],
  ['Landing pages when needed', '—', '✓'],
  ['Care, backups and edits', '—', '✓'],
  ['Monthly report', '—', '✓'],
  ['Contract', 'None', 'Monthly, stop any time'],
]

const pricingFaqs = [
  {
    question: 'How much does a website cost?',
    answer: 'Websites start at $599, one-time, with the domain and hosting free for the first year. You get one fixed price in writing before we start.',
  },
  {
    question: 'What does the Growth Plan include?',
    answer: 'The Growth Plan is $199 a month. It includes local SEO for every town you serve, landing pages when you need them, care, backups and edits, and a monthly report. The first month is free with a new website.',
  },
  {
    question: 'Is the Growth Plan required?',
    answer: 'No. The website is yours, and it works on its own. Add the Growth Plan only when you want us to help you grow.',
  },
  {
    question: 'Is there a setup fee?',
    answer: 'No. There is no setup fee on top. The fixed price we agree in writing is the price you pay for the website.',
  },
  {
    question: 'Can I stop the Growth Plan?',
    answer: 'Yes. The Growth Plan is monthly, with no long contract. You can stop it any month, and the work already done stays yours.',
  },
  {
    question: 'What happens after the first year of hosting?',
    answer: 'Your domain and hosting renew at the normal cost after the first free year. The site and domain are in your name, so they stay yours either way.',
  },
]

function PricingFaq() {
  const faqRef = useRef(null)
  const [faqInView, setFaqInView] = useState(false)
  const [openIndex, setOpenIndex] = useState(0)
  useEffect(() => {
    const el = faqRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setFaqInView(true); return undefined }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setFaqInView(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={faqRef} className={`pricing-faq relative overflow-hidden py-[48px] md:py-[56px] lg:py-[64px] ${faqInView ? 'is-inview' : ''}`}>
      <style>{`
        .pricing-faq{background:radial-gradient(900px 520px at 8% -10%,rgba(36,87,255,.13),transparent 60%),radial-gradient(800px 500px at 100% 115%,rgba(37,196,255,.15),transparent 60%),linear-gradient(180deg,#eef3ff 0%,#f4f7ff 55%,#eaf6ff 100%)}
        .pricing-faq-left{opacity:0;transform:translateY(34px);transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1)}
        .pricing-faq.is-inview .pricing-faq-left{opacity:1;transform:none}
        .pricing-faq-accent{background:linear-gradient(90deg,#2457ff,#25c4ff,#2457ff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:pricing-faq-shimmer 4.5s linear infinite}
        @keyframes pricing-faq-shimmer{to{background-position:200% center}}
        .pricing-faq-card{opacity:0;transform:translateY(30px);transition:opacity .7s ease,transform .7s cubic-bezier(.22,1,.36,1),box-shadow .35s ease}
        .pricing-faq.is-inview .pricing-faq-card{opacity:1;transform:none}
        .pricing-faq-card:hover{transform:translateY(-4px);box-shadow:0 26px 50px -30px rgba(36,87,255,.65),0 0 0 1px rgba(36,87,255,.16)}
        .pricing-faq-plus{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .3s ease,color .3s ease}
        .pricing-faq-card:hover .pricing-faq-plus{transform:scale(1.12)}
        .pricing-faq-plus.is-open{transform:rotate(45deg)}
        .pricing-faq-card:hover .pricing-faq-plus.is-open{transform:rotate(45deg) scale(1.12)}
        .pricing-faq-answer{display:grid;transition:grid-template-rows .5s cubic-bezier(.22,1,.36,1),opacity .4s ease}
        .pricing-faq-contact{transition:transform .35s ease,box-shadow .35s ease}
        .pricing-faq-contact:hover{transform:translateY(-4px);box-shadow:0 30px 56px -34px rgba(36,87,255,.7)}
        .pricing-faq-btn{transition:transform .3s ease,background-color .3s ease}
        .pricing-faq-btn:hover{transform:translateY(-2px);background:#e3eaff}
        @media (prefers-reduced-motion: reduce){.pricing-faq *{animation:none!important;transition:none!important}.pricing-faq-left,.pricing-faq-card{opacity:1;transform:none}}
      `}</style>
      <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:justify-between lg:gap-[72px]">
        <div className="pricing-faq-left flex flex-col items-start">
          <Eyebrow>FAQ</Eyebrow>
          <SectionTitle className="max-w-[430px] pt-4">
            Questions owners <span className="pricing-faq-accent">ask us.</span>
          </SectionTitle>
          <p className="pt-4 text-[18px] leading-[28.8px] text-[#5a6378]">Straight answers, no jargon.</p>
          <div className="pricing-faq-contact mt-10 w-full rounded-[24px] bg-white p-[26px] shadow-[0px_5px_20px_rgba(11,26,74,0.15)]">
            <p className="text-[18px] font-semibold text-[#0b1430]">Still have a question?</p>
            <p className="pt-1 text-[15px] text-[#5a6378]">Talk to the team, not a sales rep.</p>
            <div className="flex gap-[10px] pt-[18px]">
              <a href="https://wa.me/923297536841" target="_blank" rel="noopener noreferrer" className="pricing-faq-btn flex h-[48px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#eff2ff]">
                <img loading="lazy" decoding="async" alt="" src={imgWhatsApp} className="size-[18px]" />
                <span className="whitespace-nowrap text-[15px] font-semibold text-[#0b1430]">WhatsApp us</span>
              </a>
              <a href="mailto:mubashir6332@gmail.com" className="pricing-faq-btn flex h-[48px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#eff2ff]">
                <img loading="lazy" decoding="async" alt="" src={imgEmail} className="size-[18px]" />
                <span className="whitespace-nowrap text-[15px] font-semibold text-[#0b1430]">Email us</span>
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          {pricingFaqs.map((faq, index) => {
            const open = openIndex === index
            return (
              <div key={faq.question} className="pricing-faq-card rounded-[20px] bg-white shadow-[0_10px_34px_-18px_rgba(11,26,74,0.35)]" style={{ transitionDelay: `${0.12 + index * 0.1}s` }}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-[22px] py-[20px] text-left sm:px-[26px] sm:py-[22px]"
                >
                  <span className="text-[17px] font-semibold text-[#0b1430] sm:text-[18.5px]">{faq.question}</span>
                  <span aria-hidden className={`pricing-faq-plus flex size-[34px] shrink-0 items-center justify-center rounded-full text-[20px] font-medium leading-none ${open ? 'is-open bg-[#2457ff] text-white' : 'bg-[#f4f7ff] text-[#2457ff]'} `}>+</span>
                </button>
                <div aria-hidden={!open} className="pricing-faq-answer" style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}>
                  <div className="overflow-hidden">
                    <p className="px-[22px] pb-[22px] text-[16px] leading-[26.4px] text-[#5a6378] sm:px-[26px]">{faq.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function Mark({ value, delay = 0 }) {
  if (value === '✓') {
    return <span aria-label="Included" className="compare-check inline-flex items-center justify-center text-[16px] font-bold text-[#2457ff]" style={{ transitionDelay: `${delay}s` }}>✓</span>
  }
  if (value === '—') {
    return <span aria-label="Not included" />
  }
  return <span className="text-[13.5px] font-medium text-[#5a6378] sm:text-[14.5px]">{value}</span>
}

export default function PricingPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  usePageAnimations(pageRef)
  // Pricing hero only: smooth mouse parallax with lerped easing (desktop, fine pointer).
  useEffect(() => {
    const el = heroRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    let raf = 0
    let tx = 0; let ty = 0; let cx = 0; let cy = 0
    const tick = () => {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      el.style.setProperty('--px', cx.toFixed(4))
      el.style.setProperty('--py', cy.toFixed(4))
      if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) raf = requestAnimationFrame(tick)
      else raf = 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2
      kick()
    }
    const onLeave = () => { tx = 0; ty = 0; kick() }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); cancelAnimationFrame(raf) }
  }, [])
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
  const compareRef = useRef(null)
  const [compareInView, setCompareInView] = useState(false)
  useEffect(() => {
    const el = compareRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCompareInView(true); return undefined }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setCompareInView(true); io.disconnect() }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      {/* Pricing hero only — professional motion layer, scoped so no other page changes. */}
      <div ref={heroRef} className="pricing-hero-pro">
        <style>{`
          .pricing-hero-pro{--px:0;--py:0}
          .pricing-hero-pro>section{animation:pricing-hero-bg-drop 1.2s cubic-bezier(.65,0,.35,1) .2s both;will-change:clip-path}
          @keyframes pricing-hero-bg-drop{from{clip-path:inset(0% 0% 100% 0% round 0 0 36px 36px)}to{clip-path:inset(0% 0% 0% 0% round 0 0 36px 36px)}}
          @media (min-width:640px){@keyframes pricing-hero-bg-drop{from{clip-path:inset(0% 0% 100% 0% round 0 0 56px 56px)}to{clip-path:inset(0% 0% 0% 0% round 0 0 56px 56px)}}}
          .pricing-hero-pro>section::before{content:"";position:absolute;left:-180px;bottom:-220px;width:560px;height:560px;border-radius:9999px;pointer-events:none;background:radial-gradient(closest-side,rgba(36,87,255,.28),rgba(36,87,255,0));filter:blur(10px);animation:pricing-hero-glow-b 14s ease-in-out infinite alternate}
          @keyframes pricing-hero-glow-b{from{transform:translate3d(0,0,0) scale(1);opacity:.7}to{transform:translate3d(64px,-38px,0) scale(1.14);opacity:1}}
          .pricing-hero-pro>section::after{content:"";position:absolute;right:-160px;top:-160px;width:520px;height:520px;border-radius:9999px;pointer-events:none;background:radial-gradient(closest-side,rgba(92,211,255,.30),rgba(92,211,255,0));filter:blur(10px);animation:pricing-hero-glow 11s ease-in-out infinite alternate}
          @keyframes pricing-hero-glow{from{transform:translate3d(0,0,0) scale(1);opacity:.75}to{transform:translate3d(-56px,42px,0) scale(1.16);opacity:1}}
          .pricing-hero-pro [data-hero="title"] span{background:linear-gradient(92deg,#8fb0ff 0%,#5cd3ff 38%,#cfeaff 50%,#5cd3ff 62%,#8fb0ff 100%);background-size:220% auto;-webkit-background-clip:text;background-clip:text;animation:pricing-hero-shimmer 6s ease-in-out infinite}
          @keyframes pricing-hero-shimmer{0%,100%{background-position:0% center}50%{background-position:100% center}}
          .pricing-hero-photo{translate:calc(var(--px)*-7px) calc(var(--py)*-5px);animation:pricing-hero-zoom 16s ease-in-out infinite alternate;will-change:transform,translate}
          @keyframes pricing-hero-zoom{from{transform:scale(1.02)}to{transform:scale(1.09)}}
          .pricing-hero-card-a{translate:calc(var(--px)*13px) calc(var(--py)*9px);animation:pricing-hero-float-a 7s ease-in-out 1.9s infinite alternate;will-change:transform,translate}
          .pricing-hero-card-b{translate:calc(var(--px)*19px) calc(var(--py)*13px);animation:pricing-hero-float-b 8.5s ease-in-out 2.2s infinite alternate;will-change:transform,translate}
          @keyframes pricing-hero-float-a{from{transform:translateY(0)}to{transform:translateY(-9px)}}
          @keyframes pricing-hero-float-b{from{transform:translateY(0)}to{transform:translateY(8px)}}
          .pricing-hero-check{animation:pricing-hero-pop .55s cubic-bezier(.34,1.56,.64,1) both}
          @keyframes pricing-hero-pop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}
          .pricing-hero-pro [data-hero="chip"]{transition:transform .4s cubic-bezier(.22,1,.36,1),background-color .35s ease,box-shadow .4s ease}
          .pricing-hero-pro [data-hero="chip"]:hover{transform:translateY(-4px);background:rgba(255,255,255,.12);box-shadow:0 18px 36px -20px rgba(37,196,255,.75)}
          .pricing-hero-pro [data-hero="crumb"]{box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
          @media (prefers-reduced-motion: reduce){.pricing-hero-pro *,.pricing-hero-pro>section::before,.pricing-hero-pro>section::after{animation:none!important;transition:none!important}.pricing-hero-photo,.pricing-hero-card-a,.pricing-hero-card-b{translate:none}}
        `}</style>
      <PageHero
        eyebrow={<><span>Home</span><span aria-hidden className="text-[#5cd3ff]">→</span><span className="font-semibold text-white">Pricing</span></>}
        title="Simple Pricing."
        accent="No Long Contracts."
        text="One fixed price for your website, in writing, before we start. Add the Growth Plan only when you want us to help you grow."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'What is included', href: '#included' }}
        aside={
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <img src={heroDesk} alt="Designer working at a computer" fetchPriority="high" className="pricing-hero-photo h-[540px] w-full rounded-[28px] object-cover object-[78%_50%] sm:h-[600px] lg:h-[640px]" />
            <div data-hero="card" className="pricing-hero-card-a absolute left-3 top-10 w-[min(300px,80%)] rounded-[20px] bg-white p-5 text-[#0b1430] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] sm:-left-8 sm:top-16">
              <p className="text-[11px] font-bold tracking-[1.6px] text-[#5a6378]">WEBSITE</p>
              <p className="pt-1 text-[40px] font-bold leading-none tracking-[-1px]">$599<span className="pl-1 text-[14px] font-medium tracking-normal text-[#5a6378]">one-time</span></p>
              <ul className="flex flex-col gap-2 pt-4 text-[13.5px] font-medium">
                {['Custom, mobile-first design', 'Copywriting included', 'Domain and hosting free, year one', 'Live in about 4 weeks'].map((item, i) => (
                  <li key={item} className="flex items-center gap-2"><span aria-hidden className="pricing-hero-check flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[10px] font-bold text-white" style={{ animationDelay: `${1.15 + i * 0.12}s` }}>✓</span>{item}</li>
                ))}
              </ul>
            </div>
            <div data-hero="card" className="pricing-hero-card-b absolute bottom-8 right-3 w-[min(300px,80%)] rounded-[20px] bg-[#0b1a4a]/95 p-5 text-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] ring-1 ring-inset ring-white/10 sm:right-0 lg:-right-2">
              <p className="text-[11px] font-bold tracking-[1.6px] text-white/60">GROWTH PLAN</p>
              <p className="pt-1 text-[40px] font-bold leading-none tracking-[-1px]">$199<span className="pl-1 text-[14px] font-medium tracking-normal text-white/60">/ month</span></p>
              <ul className="flex flex-col gap-2 pt-4 text-[13.5px] font-medium">
                {['Local SEO for every town', 'Landing pages when needed', 'Care and monthly report'].map((item, i) => (
                  <li key={item} className="flex items-center gap-2"><span aria-hidden className="pricing-hero-check flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[10px] font-bold text-white" style={{ animationDelay: `${1.5 + i * 0.12}s` }}>✓</span>{item}</li>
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
      </div>

      <Pricing />

      <section ref={includedRef} id="included" className={`included-section relative overflow-hidden py-[48px] text-white md:py-[56px] lg:py-[64px] ${includedInView ? 'is-inview' : ''}`}>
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

      <section ref={compareRef} className={`compare-section relative overflow-hidden py-[48px] md:py-[56px] lg:py-[64px] ${compareInView ? 'is-inview' : ''}`}>
        <style>{`
          .compare-section{background:radial-gradient(900px 520px at 8% -10%,rgba(36,87,255,.14),transparent 60%),radial-gradient(800px 500px at 100% 115%,rgba(37,196,255,.16),transparent 60%),linear-gradient(180deg,#eef3ff 0%,#f4f7ff 55%,#eaf6ff 100%)}
          .compare-head{opacity:0;transform:translateY(34px);transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1)}
          .compare-section.is-inview .compare-head{opacity:1;transform:none}
          .compare-card{opacity:0;transform:translateY(44px) scale(.985);transition:opacity .9s ease .15s,transform .9s cubic-bezier(.22,1,.36,1) .15s}
          .compare-section.is-inview .compare-card{opacity:1;transform:none}
          .compare-row{opacity:0;transform:translateY(22px);transition:opacity .65s ease,transform .65s cubic-bezier(.22,1,.36,1),background-color .3s ease}
          .compare-section.is-inview .compare-row{opacity:1;transform:none}
          .compare-row:hover{background:#f4f8ff}
          .compare-row:hover .compare-feature{transform:translateX(5px);color:#2457ff}
          .compare-feature{transition:transform .3s ease,color .3s ease}
          .compare-check{transform:scale(.3);opacity:0;transition:transform .5s cubic-bezier(.34,1.56,.64,1),opacity .35s ease}
          .compare-section.is-inview .compare-check{transform:scale(1);opacity:1}
          .compare-row:hover .compare-check{transform:scale(1.35) rotate(-8deg);text-shadow:0 6px 16px rgba(36,87,255,.55)}
          .compare-glow{position:absolute;border-radius:9999px;filter:blur(80px);pointer-events:none;animation:compare-drift 12s ease-in-out infinite alternate}
          @keyframes compare-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(60px,30px,0) scale(1.18)}}
          .compare-accent{background:linear-gradient(90deg,#2457ff,#25c4ff,#2457ff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:compare-shimmer 4.5s linear infinite}
          @keyframes compare-shimmer{to{background-position:200% center}}
          .compare-growth{position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(219,230,255,.95),rgba(238,243,255,.9))}
          .compare-growth::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.65) 50%,transparent 70%);transform:translateX(-120%);animation:compare-shine 5.5s ease-in-out infinite}
          @keyframes compare-shine{0%,55%{transform:translateX(-120%)}85%,100%{transform:translateX(120%)}}
          .compare-price{display:inline-block;opacity:0;transform:translateY(14px) scale(.92);transition:opacity .7s ease,transform .7s cubic-bezier(.34,1.56,.64,1)}
          .compare-section.is-inview .compare-price{opacity:1;transform:none}
          .compare-card{box-shadow:0 0 0 1px rgba(11,26,74,.06),0 34px 70px -42px rgba(36,87,255,.55)}
          .compare-row{position:relative}
          .compare-row:hover{box-shadow:inset 4px 0 0 #2457ff,0 14px 30px -24px rgba(36,87,255,.65);z-index:1}
          @media (prefers-reduced-motion: reduce){.compare-section *{animation:none!important;transition:none!important}.compare-head,.compare-card,.compare-row,.compare-check{opacity:1;transform:none}}
        `}</style>
        <span aria-hidden className="compare-glow left-[-100px] top-[-60px] size-[320px] bg-[#2457ff]/25" />
        <span aria-hidden className="compare-glow bottom-[-120px] right-[-60px] size-[360px] bg-[#25c4ff]/25" style={{ animationDelay: '-6s' }} />
        <Container className="relative">
          <div className="compare-head flex flex-col items-center text-center">
            <Eyebrow centered>Compare plans</Eyebrow>
            <SectionTitle className="pt-4">
              Start with the website. <span className="compare-accent">Grow when you are ready.</span>
            </SectionTitle>
          </div>
          <div className="compare-card mt-12 overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_30px_60px_-40px_rgba(11,26,74,0.45)]">
            <div className="grid grid-cols-[1.25fr_0.9fr_1.05fr] items-center border-b border-[#e6ecfb] bg-[#eef3ff] text-[13px] font-bold sm:grid-cols-[1.4fr_1fr_1fr] sm:text-[14.5px]">
              <span className="px-4 py-4 sm:px-8" />
              <span className="px-2 py-4 text-center">Website · <span className="compare-price" style={{ transitionDelay: '0.35s' }}>$599</span></span>
              <span className="compare-growth px-2 py-4 text-center">Growth Plan · <span className="compare-price" style={{ transitionDelay: '0.5s' }}>$199/mo</span></span>
            </div>
            <ul>
              {compare.map(([feature, website, growth], i) => (
                <li key={feature} className="compare-row grid grid-cols-[1.25fr_0.9fr_1.05fr] items-stretch border-b border-[#eef2fb] last:border-b-0 sm:grid-cols-[1.4fr_1fr_1fr]" style={{ transitionDelay: `${0.3 + i * 0.08}s` }}>
                  <span className="compare-feature flex items-center px-4 py-4 pr-2 text-[13.5px] font-semibold text-[#0b1430] sm:px-8 sm:text-[15px]">{feature}</span>
                  <span className="flex items-center justify-center px-2 py-4 text-center"><Mark value={website} delay={0.45 + i * 0.08} /></span>
                  <span className="compare-growth flex items-center justify-center px-2 py-4 text-center"><Mark value={growth} delay={0.55 + i * 0.08} /></span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>


      <StepsSection />

      <Reviews />
      <div id="faq">
        <PricingFaq />
      </div>
      <Footer />
    </div>
  )
}
