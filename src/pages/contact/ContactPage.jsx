import './contact.css'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import { submitLead } from '../../lib/leads.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import FormField from '../../components/ui/FormField.jsx'
import founder from '../../assets/images/industries/real-estate/founder.webp'
import imgEmail from '../../assets/images/figma/9c408.svg'
import imgWhatsApp from '../../assets/images/figma/233c0.svg'
import imgLocation from '../../assets/images/figma/0397d.svg'
import imgCheck from '../../assets/images/figma/93118.svg'
import imgPlus from '../../assets/images/figma/63c7f.svg'
import imgArrow from '../../assets/images/figma/c46e0.svg'
import imgFaqWhatsApp from '../../assets/images/figma/371ea.svg'
import imgFaqEmail from '../../assets/images/figma/562d5.svg'

const channels = [
  { icon: imgEmail, label: 'Email', value: 'mubashir6332@gmail.com', note: 'Send us a note. We reply within 1 business day.', href: 'mailto:mubashir6332@gmail.com' },
  { icon: imgWhatsApp, label: 'WhatsApp', value: '+92 329 7536841', note: 'Quick question? Message us.', href: 'https://wa.me/923297536841' },
  { icon: imgLocation, label: 'Our office', value: '1309 Coffeen Ave, Ste 1200 Sheridan, WY 82801', note: 'Visit by appointment.' },
]

const steps = [
  { no: '01', title: 'You send a request', text: 'It takes about 60 seconds.' },
  { no: '02', title: 'We check your site', text: 'We look at three things and write them down for you.' },
  { no: '03', title: 'You get the answer', text: 'A plain reply from a real person. No pressure.' },
]

const faqs = [
  { q: 'Is the audit really free?', a: 'Yes. We look at your website, your Google listing and your competitors, and tell you what to fix. No cost.' },
  { q: 'How fast will you reply?', a: 'Within 1 business day. You will hear from a real person, not a bot.' },
  { q: 'What do you need from me?', a: 'Your business name, your website and a phone or email. Anything else is optional.' },
  { q: 'Will someone call me to sell me something?', a: 'No. We reply by email or WhatsApp, and only call if you ask us to.' },
  { q: 'How much does a website cost?', a: 'Websites start at $599, one-time. You get a fixed price in writing before we start.' },
  { q: 'Do I have to sign a long contract?', a: 'No. You pay once for the website. The Growth Plan is month to month, and you can stop it at any time.' },
]

export default function ContactPage() {
  // Links from other pages open this page with #free-audit. The page loads in after the browser has tried
  // to scroll to the hash, so scroll to the form once the page is in place.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return undefined
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    }, 400)
    return () => clearTimeout(timer)
  }, [])
  const pageRef = useRef(null)

  // Same motion language as the Real Estate page: sections rise in, lists step in, and the hero enters first.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero="title"]', { autoAlpha: 0, y: 36, duration: 0.9 })
        .from('[data-hero="copy"]', { autoAlpha: 0, y: 20, duration: 0.7 }, '-=0.5')
        .fromTo('[data-hero="cta-item"]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, clearProps: 'transform,opacity,visibility' }, '-=0.4')
        .from('[data-hero="chip"]', { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .from('[data-hero="card"]', { autoAlpha: 0, y: 40, scale: 0.97, duration: 1 }, 0.2)
      gsap.utils.toArray('[data-page-reveal]').forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
      gsap.utils.toArray('[data-clip-reveal]').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(0% 0% 100% 0% round 30px)',
          duration: 1.2,
          ease: 'power3.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: element, start: 'top 85%', once: true },
        })
      })
      gsap.utils.toArray('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0,
          y: 16,
          scale: 0.96,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: group, start: 'top 90%', once: true },
        })
      })
    }, pageRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="contact-page min-h-screen overflow-x-clip bg-white">
      <Header />
      <main>
        <Hero />
        <Channels />
        <Steps />
        <Faq />
        <Audit />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-b-[40px] bg-[#06102e] pb-[80px] lg:rounded-b-[56px] lg:pb-[96px]">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),transparent)]" />
      <Container className="relative pt-[120px] lg:pt-[150px]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
          <div className="min-w-0">
            <nav data-hero="crumb" aria-label="Breadcrumb" className="inline-flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.1)] px-[14px] py-[8px] text-[13.5px] font-medium text-white/80">
              <a href="/" className="hover:text-white">Home</a>
              <span aria-hidden>→</span>
              <span className="text-white">Contact</span>
            </nav>
            <h1 data-hero="title" className="mt-6 text-[40px] leading-[1.05] font-semibold tracking-[-1.6px] text-white sm:text-[54px] lg:text-[64px] lg:leading-[68px]">
              Talk to a <span className="co-gradient-text">real person.</span>
            </h1>
            <p data-hero="copy" className="mt-5 max-w-[560px] text-[17px] leading-[27px] text-[rgba(255,255,255,0.78)] sm:text-[19px] sm:leading-[29px]">
              Tell us about your business. We check your website, your Google listing and your competitors, then we show you what to fix.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <Button data-hero="cta-item" href="#free-audit" className="w-full sm:w-auto">
                Free website &amp; SEO audit <span aria-hidden>→</span>
              </Button>
              <Button data-hero="cta-item" href="#channels" variant="outline" className="w-full sm:w-auto">
                How it works
              </Button>
            </div>
            <ul className="mt-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ['From $599', 'Fixed price, one-time'],
                ['Live in 4 weeks', 'About 2 hours of your time'],
                ['You own it', 'Site and domain in your name'],
              ].map(([title, text]) => (
                <li key={title} data-hero="chip" className="flex min-w-0 items-center gap-3 rounded-[16px] bg-[rgba(255,255,255,0.08)] px-[12px] py-[12px] ring-1 ring-[rgba(255,255,255,0.1)]">
                  <span className="grid size-[36px] shrink-0 place-items-center rounded-[10px] bg-gradient-to-b from-[#4f7bff] to-[#1d46e0]">
                    <img src={imgCheck} alt="" aria-hidden className="size-[16px] brightness-0 invert" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-white">{title}</p>
                    <p className="text-[12px] leading-[16px] text-white/65">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div data-hero="card" className="relative mx-auto w-full max-w-[460px]">
            <div data-clip-reveal className="relative overflow-hidden rounded-[30px] bg-gradient-to-b from-[#2457ff] to-[#0b1a4a] p-3 shadow-[0px_50px_90px_-40px_#000000cc]">
              <img src={founder} alt="Mubashir Hussain, founder of PixelXero" loading="lazy" decoding="async" className="h-[340px] w-full rounded-[22px] object-cover object-top sm:h-[380px]" />
              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[16px] font-bold text-white">Mubashir reads every request</p>
                  <p className="text-[12.5px] text-white/70">Founder &amp; CEO, PixelXero</p>
                </div>
              </div>
            </div>
            <div className="absolute -left-60 top-4 w-[200px] rounded-[16px] bg-white p-3 shadow-[0px_30px_50px_-20px_#000000aa] sm:-left-8 sm:w-[210px]">
              <p className="text-[12px] font-bold text-[#0b1430]">PixelXero</p>
              <p className="mt-2 rounded-[12px] bg-[#f1f5ff] px-3 py-2 text-[12.5px] text-[#0b1430]">Hi, can you look at my plumbing website?</p>
              <p className="mt-2 rounded-[12px] bg-[#e4f7ec] px-3 py-2 text-[12.5px] text-[#0b1430]">Yes. Send us the link and we will reply within 1 business day.</p>
            </div>
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-[16px] bg-white px-4 py-3 shadow-[0px_30px_50px_-20px_#000000aa]">
              <img src={imgEmail} alt="" aria-hidden className="size-[22px]" />
              <div>
                <p className="text-[11px] text-[#5a6378]">Email</p>
                <p className="text-[14px] font-semibold text-[#0b1430]">mubashir6332@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Channels() {
  return (
    <section id="channels" className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
            Choose how you want to <span className="text-[#2457ff]">reach us.</span>
          </h2>
        </div>
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {channels.map((item) => {
            const content = (
              <>
                <span className="grid size-[52px] place-items-center rounded-[14px] bg-[#eef3ff]">
                  <img src={item.icon} alt="" aria-hidden className="size-[26px]" />
                </span>
                <p className="mt-5 text-[20px] font-semibold text-[#0b1430]">{item.label}</p>
                <p className="mt-1 text-[14.5px] text-[#5a6378]">{item.note}</p>
                <p className="mt-4 text-[15.5px] font-semibold break-words text-[#2457ff]">{item.value}</p>
              </>
            )
            return (
              <li key={item.label} className="co-card rounded-[24px] bg-white p-7 shadow-[0px_0px_0px_1px_#0b1a4a14,0px_30px_50px_-34px_#0b1a4a99]">
                {item.href ? <a href={item.href} className="flex h-full flex-col items-start">{content}</a> : <div className="flex h-full flex-col items-start">{content}</div>}
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

function Steps() {
  const sectionRef = useRef(null)

  // The line draws across, each numbered circle pops in as the line reaches it, then the cards fade up.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-parallax]', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap
        .timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true } })
        .fromTo('[data-step-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' })
        .fromTo('[data-step-circle]', { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.35 }, 0.25)
        .fromTo('[data-step-card]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.35 }, 0.7)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="steps" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <div data-parallax aria-hidden className="pointer-events-none absolute -top-32 left-[-120px] size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),transparent)]" />
      <Container className="relative">
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow light>What happens next</Eyebrow>
          <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-white sm:text-[40px] lg:text-[46px]">
            Three steps. <span className="co-gradient-text">No pressure.</span>
          </h2>
        </div>

        <div className="relative mt-16 grid gap-x-6 gap-y-14 md:grid-cols-3">
          <div aria-hidden className="pointer-events-none absolute top-[27px] left-[16.6%] right-[16.6%] hidden h-[3px] md:block">
            <div data-step-line className="absolute inset-0 origin-left">
              <div className="step-line-dashes absolute inset-0" />
            </div>
            <div className="step-line-pulse absolute top-1/2 left-0 size-[9px] -translate-y-1/2 rounded-full bg-[#2457ff] shadow-[0_0_12px_4px_rgba(36,87,255,0.45)]" />
          </div>

          {steps.map((step, index) => (
            <div key={step.no} className="relative flex flex-col">
              {index < steps.length - 1 && (
                <span aria-hidden className="absolute top-full left-1/2 h-[56px] w-[2px] -translate-x-1/2 md:hidden">
                  <span className="step-line-dashes-v absolute inset-0" />
                  <span className="step-line-pulse-v absolute top-0 left-[-3.5px] size-[9px] rounded-full bg-[#2457ff] shadow-[0_0_12px_4px_rgba(36,87,255,0.45)]" />
                </span>
              )}
              <span data-step-circle className="group relative z-10 mx-auto grid size-[56px]">
                <span aria-hidden className="step-ring absolute inset-0 rounded-full border-2 border-[#2457ff]" style={{ animationDelay: `${index * 0.7}s` }} />
                <span
                  className="step-float relative grid size-full place-items-center rounded-full bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-[20px] font-bold text-white shadow-[0_0_0_6px_rgba(36,87,255,0.2),0_0_24px_rgba(36,87,255,0.6)] transition duration-300 group-hover:scale-110"
                  style={{ animationDelay: `${index * 0.7}s` }}
                >
                  {index + 1}
                </span>
              </span>
              <div data-step-card className="mt-8 rounded-[26px] bg-white/[0.06] p-7 text-center ring-1 ring-white/15">
                <p className="text-[22px] font-semibold text-white">{step.title}</p>
                <p className="mt-2 text-[15.5px] leading-[24px] text-white/70">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="bg-[#eef3ff] py-[80px] lg:py-[96px]">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:justify-between lg:gap-[72px]">
        <div data-page-reveal className="flex flex-col items-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="max-w-[430px] pt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
            Questions owners <span className="text-[#2457ff]">ask us.</span>
          </h2>
          <p className="pt-4 text-[18px] leading-[28.8px] text-[#5a6378]">Straight answers, no jargon.</p>
          <div className="mt-10 w-full rounded-[24px] bg-white p-[26px] shadow-[0px_5px_20px_rgba(11,26,74,0.15)]">
            <p className="text-[18px] font-semibold text-[#0b1430]">Still have a question?</p>
            <p className="pt-1 text-[15px] text-[#5a6378]">Talk to the team, not a sales rep.</p>
            <div className="flex gap-[10px] pt-[18px]">
              <a href="https://wa.me/923297536841" target="_blank" rel="noopener noreferrer" className="flex h-[48px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#eff2ff]">
                <img src={imgFaqWhatsApp} alt="" aria-hidden className="size-[18px]" />
                <span className="text-[15px] font-semibold whitespace-nowrap text-[#0b1430]">WhatsApp us</span>
              </a>
              <a href="mailto:mubashir6332@gmail.com" className="flex h-[48px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#eff2ff]">
                <img src={imgFaqEmail} alt="" aria-hidden className="size-[18px]" />
                <span className="text-[15px] font-semibold whitespace-nowrap text-[#0b1430]">Email us</span>
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          {faqs.map((faq, index) => {
            const open = openIndex === index
            return (
              <button
                key={faq.q}
                type="button"
                data-page-reveal
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                className="group relative flex w-full cursor-pointer flex-col items-start rounded-[20px] bg-white px-[22px] py-[20px] text-left drop-shadow-[0px_4px_15.5px_rgba(11,26,74,0.15)] transition duration-200 hover:-translate-y-0.5 sm:px-[26px] sm:py-[22px]"
              >
                <div className="flex w-full items-center justify-between gap-4">
                  <p className="text-[17px] font-semibold text-[#0b1430] sm:text-[18.5px]">{faq.q}</p>
                  <div className={`flex size-[34px] shrink-0 items-center justify-center rounded-[17px] transition duration-200 ${open ? 'bg-[#2457ff]' : 'bg-[#f4f7ff] group-hover:bg-[#e3eaff]'}`}>
                    <img loading="lazy" decoding="async" alt="" className={`size-[16px] transition duration-300 ${open ? 'rotate-45' : ''}`} src={open ? imgPlus : imgArrow} />
                  </div>
                </div>
                <div aria-hidden={!open} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="pt-3 text-[16px] leading-[26.4px] text-[#5a6378]">{faq.a}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function Audit() {
  const [lead, setLead] = useState({ name: '', business: '', website: '', phone: '', email: '', need: '', details: '' })
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)
  const update = (field) => (event) => setLead((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {

      await submitLead({ ...lead, industry: 'contact' })

      setFailed(false)

      setSent(true)

    } catch {

      setFailed(true)

    }
  }

  return (
    <section id="free-audit" className="relative scroll-mt-24 overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16">
          <div data-page-reveal className="min-w-0">
            <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[1.17px] text-[#8fb0ff] uppercase">
              <span aria-hidden className="h-[2px] w-[18px] rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
              Free website &amp; SEO audit
            </p>
            <h2 className="mt-4 text-[38px] leading-[1.06] font-semibold tracking-[-1.4px] text-white sm:text-[48px] lg:text-[52px]">
              Let us look at your website. <span className="text-[#8fb0ff]">It is free.</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-[17.5px] leading-[28.8px] text-white/80">
              Tell us about your business. We check your website, your Google listing and your competitors. Then we show you what to fix.
            </p>
            <ul className="mt-8 space-y-3">
              <li className="flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3">
                <img src={imgEmail} alt="" aria-hidden className="size-[40px] rounded-[12px] bg-white p-2" />
                <div><p className="text-[12.5px] text-white/60">Email us</p><p className="text-[16.5px] font-semibold text-white">mubashir6332@gmail.com</p></div>
              </li>
              <li>
                <a href="https://wa.me/923297536841" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3 transition-colors hover:bg-white/15">
                  <img src={imgWhatsApp} alt="" aria-hidden className="size-[40px] rounded-[12px] bg-white p-2" />
                  <div><p className="text-[12.5px] text-white/60">WhatsApp</p><p className="text-[16.5px] font-semibold text-white">+92 329 7536841</p></div>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3">
                <img src={imgLocation} alt="" aria-hidden className="size-[40px] rounded-[12px] bg-white p-2" />
                <div><p className="text-[12.5px] text-white/60">Our office</p><p className="text-[16.5px] font-semibold break-words text-white">1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA</p></div>
              </li>
            </ul>
          </div>

          <form data-page-reveal onSubmit={handleSubmit} className="min-w-0 rounded-[30px] bg-white p-6 shadow-[0px_0px_0px_8px_rgba(255,255,255,0.08),0px_60px_100px_-40px_#000000cc] sm:p-9">
            {sent && (<p role="status" className="mb-5 rounded-[12px] bg-[#e4f7ec] px-4 py-2.5 text-center text-[14px] font-semibold text-[#0e7a43]">Form submitted</p>)}
            {sent ? (
              <p className="py-12 text-center text-[20px] font-semibold text-[#0b1430]">Thanks. We reply within 1 business day.</p>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[24px] font-semibold text-[#0b1430] sm:text-[28px]">Get your free audit</p>
                  <span className="rounded-full bg-[#e4f7ec] px-3.5 py-1.5 text-[13px] font-bold text-[#0e7a43]">100% free</span>
                </div>
                <p className="mt-2 text-[15px] text-[#5a6378]">Takes 60 seconds. We reply in 1 business day.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <FormField label="Your name" name="name" value={lead.name} onChange={update('name')} placeholder="John Carter" autoComplete="name" required />
                  <FormField label="Business name" name="business" value={lead.business} onChange={update('business')} placeholder="Carter Plumbing" />
                  <FormField label="Website" name="website" value={lead.website} onChange={update('website')} placeholder="carterplumbing.com" inputMode="url" required />
                  <FormField label="Phone / WhatsApp" name="phone" type="tel" value={lead.phone} onChange={update('phone')} placeholder="+92 329 7536841" autoComplete="tel" inputMode="tel" />
                </div>
                <div className="mt-3 grid gap-3">
                  <FormField label="Email" name="email" type="email" value={lead.email} onChange={update('email')} placeholder="john@carterplumbing.com" autoComplete="email" required />
                  <FormField label="What do you need?" name="need" value={lead.need} onChange={update('need')} placeholder="A new website and more calls" />
                  <FormField label="Anything else? (optional)" name="details" value={lead.details} onChange={update('details')} placeholder="Tell us about your services and the towns you cover" multiline />
                </div>
                {failed && <p role="alert" className="mt-4 text-[14px] font-medium text-[#ffb4b4]">Sorry, we could not send your request. Please try again, or email mubashir6332@gmail.com.</p>}
                <Button type="submit" className="mt-6 w-full">Send my free audit request</Button>
                <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-[#5a6378]">
                  <span className="flex items-center gap-2"><img src={imgCheck} alt="" aria-hidden className="size-[13px]" />Reply in 1 business day</span>
                  <span className="flex items-center gap-2"><img src={imgCheck} alt="" aria-hidden className="size-[13px]" />Your info stays private</span>
                </div>
              </>
            )}
          </form>
        </div>
      </Container>
    </section>
  )
}

function Cta() {
  return (
    <section className="bg-white py-[80px] lg:py-[96px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-start justify-between gap-8 rounded-[32px] bg-gradient-to-br from-[#2457ff] via-[#1b3fd0] to-[#0b1a4a] p-8 sm:flex-row sm:items-center sm:p-12">
          <p className="max-w-[640px] text-[32px] leading-[1.1] font-semibold tracking-[-1px] text-white sm:text-[40px]">
            Ready to be the business customers call first?
          </p>
          <Button href="#free-audit" variant="light">Free website &amp; SEO audit</Button>
        </div>
      </Container>
    </section>
  )
}

function Eyebrow({ children, light = false }) {
  return (
    <p className={`flex items-center gap-2.5 text-[13px] font-semibold tracking-[1.17px] uppercase ${light ? 'text-[#8fb0ff]' : 'text-[#2457ff]'}`}>
      <span aria-hidden className="h-[2px] w-[18px] rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
      {children}
    </p>
  )
}
