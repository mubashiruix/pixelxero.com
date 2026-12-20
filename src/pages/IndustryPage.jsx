import SubmitSuccess from '../components/ui/SubmitSuccess'
import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js'
import { industries } from '../lib/industries.js'
import { submitLead } from '../lib/leads.js'
import Header from '../components/home/Header.jsx'
import Footer from '../components/home/Footer.jsx'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import FormField from '../components/ui/FormField.jsx'
import { Eyebrow } from '../components/ui/Typography.jsx'

const card = 'relative overflow-clip rounded-[24px] border border-solid border-[#e6eaf2] bg-white'

// The industry pages share one layout. Copy and images come from src/lib/industries.js.
export default function IndustryPage({ industry }) {
  const pageRef = useRef(null)

  // Sections and cards rise in as they scroll into view. Skipped when the visitor prefers reduced motion.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return undefined
    const ctx = gsap.context(() => {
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
      ScrollTrigger.refresh()
    }, pageRef)
    return () => ctx.revert()
  }, [industry.slug])

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white">
      <Header />
      <main>
        <Hero industry={industry} />
        <Ticker current={industry.slug} />
        <Problems industry={industry} />
        <Build industry={industry} />
        <Work industry={industry} />
        <Steps industry={industry} />
        <Pricing industry={industry} />
        <Faq industry={industry} />
        <Audit industry={industry} />
      </main>
      <Footer />
    </div>
  )
}

function Hero({ industry }) {
  return (
    <section className="relative overflow-hidden bg-[#0b1a4a] pb-[64px] lg:pb-[80px]">
      <Container className="relative pt-[120px] lg:pt-[140px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:items-start lg:gap-16">
          <div data-page-reveal className="flex min-w-0 flex-col items-start">
            <p className="text-[12.5px] font-semibold tracking-[2px] text-[#7fa6ff] uppercase sm:text-[14px]">{industry.eyebrow}</p>
            <h1 className="pt-4 text-[40px] leading-[1.06] font-semibold tracking-[-1.2px] text-white sm:text-[56px] lg:text-[64px] lg:tracking-[-1.6px]">
              {industry.title[0]}
              <span className="block text-[#7fa6ff]">{industry.title[1]}</span>
            </h1>
            <p className="pt-5 text-[17px] leading-[28px] text-[#c7d2f5] sm:text-[18px] lg:max-w-[520px]">{industry.intro}</p>
            <div className="flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row">
              <Button href="/contact#free-audit" className="w-full sm:w-auto">Free website &amp; SEO audit</Button>
              <Button href="#our-work" variant="light" className="w-full sm:w-auto">
                See our work
              </Button>
            </div>
          </div>

          <div data-page-reveal className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] lg:aspect-auto lg:h-[470px]">
              <img src={industry.heroImage} alt={industry.heroImageAlt} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
              <span className="absolute top-4 left-4 flex h-[40px] items-center rounded-[20px] bg-[#2457ff] px-[18px] text-[14px] font-semibold text-white">
                {industry.offerChip}
              </span>
            </div>
            <div className="mt-4 w-full max-w-[300px] rounded-[16px] bg-white p-5 shadow-[0_10px_24px_0_rgba(10,20,48,0.1)] lg:absolute lg:bottom-[-24px] lg:left-[-40px] lg:mt-0">
              <p className="text-[17px] font-semibold text-[#0b1430]">{industry.offer.title}</p>
              <p className="pt-1 text-[14px] text-[#5a6378]">{industry.offer.text}</p>
            </div>
          </div>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-3 lg:mt-[72px] lg:gap-4">
          {industry.trust.map((item) => (
            <li key={item.title} className="rounded-[16px] border border-solid border-white/25 bg-white/[0.08] px-5 py-4">
              <p className="text-[15px] font-semibold text-white">{item.title}</p>
              <p className="pt-1 text-[13px] text-[#c7d2f5]">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Ticker({ current }) {
  return (
    <div className="border-y border-solid border-[#e6eaf2] bg-white py-5">
      <Container>
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[13px] font-semibold tracking-[2px] text-[#5a6378] uppercase">
          {industries.map((item, index) => (
            <li key={item.slug} className="flex items-center gap-4">
              {index > 0 && <span aria-hidden className="text-[#b8c2d9]">•</span>}
              <a
                href={`/industries/${item.slug}`}
                aria-current={item.slug === current ? 'page' : undefined}
                className={item.slug === current ? 'text-[#2457ff]' : 'transition hover:text-[#2457ff]'}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}

function SectionHead({ eyebrow, title, intro, light = false }) {
  return (
    <div data-page-reveal className="flex flex-col items-start">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className={`pt-4 text-[34px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[44px] lg:text-[48px] ${
          light ? 'text-white' : 'text-[#0b1430]'
        }`}
      >
        {title}
      </h2>
      {intro && <p className={`pt-3 text-[17px] leading-[27px] ${light ? 'text-[#c7d2f5]' : 'text-[#5a6378]'}`}>{intro}</p>}
    </div>
  )
}

function Problems({ industry }) {
  const { problems } = industry
  return (
    <section className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <SectionHead eyebrow={problems.eyebrow} title={problems.title} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {problems.items.map((item) => (
            <article key={item.title} data-page-reveal className={`${card} flex flex-col`}>
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img src={item.image} alt={item.alt ?? item.title} loading="lazy" decoding="async" className="size-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[20px] leading-[28px] font-semibold text-[#0b1430]">{item.title}</h3>
                <p className="pt-3 text-[15.5px] leading-[25px] text-[#5a6378]">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Build({ industry }) {
  const { build } = industry
  return (
    <section className="bg-[#f6f8fc] py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <SectionHead eyebrow={build.eyebrow} title={build.title} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {build.items.map((item) => (
            <article key={item.title} data-page-reveal className={`${card} flex flex-col rounded-[20px]`}>
              <div className="aspect-[5/3] w-full overflow-hidden">
                <img src={item.image} alt={item.alt ?? item.title} loading="lazy" decoding="async" className="size-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[18px] leading-[24px] font-semibold text-[#0b1430]">{item.title}</h3>
                <p className="pt-2 text-[15px] leading-[22px] text-[#5a6378]">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Work({ industry }) {
  const { work } = industry
  return (
    <section id="our-work" className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div data-page-reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] lg:aspect-auto lg:h-[440px]">
            <img src={work.image} alt={work.alt ?? work.title} loading="lazy" decoding="async" className="size-full object-cover" />
          </div>
          <div data-page-reveal className="flex min-w-0 flex-col items-start">
            <Eyebrow>{work.eyebrow}</Eyebrow>
            <h2 className="pt-4 text-[32px] leading-[1.1] font-semibold tracking-[-0.8px] text-[#0b1430] sm:text-[40px]">{work.title}</h2>
            <div className="flex flex-wrap gap-2 pt-4">
              {work.tags.map((tag) => (
                <span key={tag} className="flex h-[32px] items-center rounded-[16px] bg-[#eaf0ff] px-4 text-[13px] font-semibold text-[#2457ff]">
                  {tag}
                </span>
              ))}
            </div>
            <p className="pt-5 text-[17px] leading-[27px] text-[#5a6378]">{work.text}</p>
            <p className="pt-4 text-[16px] font-semibold text-[#2457ff]">{work.url}</p>
            <p className="pt-3 text-[15px] leading-[23px] text-[#5a6378]">{work.note}</p>
            <Button href="/our-work" className="mt-7">
              {work.cta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Steps({ industry }) {
  const { steps } = industry
  return (
    <section className="bg-[#0b1a4a] py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <SectionHead eyebrow={steps.eyebrow} title={steps.title} intro={steps.intro} light />
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.items.map((step, index) => (
            <li key={step.title} data-page-reveal className="flex flex-col items-start">
              <span className="flex size-[56px] items-center justify-center rounded-full bg-[#2457ff] text-[20px] font-semibold text-white">{index + 1}</span>
              <p className="pt-6 text-[13px] font-semibold tracking-[1px] text-[#7fa6ff] uppercase">{step.day}</p>
              <h3 className="pt-2 text-[24px] font-semibold text-white">{step.title}</h3>
              <p className="pt-2 text-[15.5px] leading-[24px] text-[#c7d2f5]">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function Pricing({ industry }) {
  const { pricing } = industry
  return (
    <section id="pricing" className="bg-[#f6f8fc] py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow centered>{pricing.eyebrow}</Eyebrow>
          <h2 className="pt-4 text-[34px] leading-[1.1] font-semibold tracking-[-1px] text-[#0b1430] sm:text-[44px] lg:text-[48px]">{pricing.title}</h2>
          <p className="pt-3 max-w-[640px] text-[17px] leading-[27px] text-[#5a6378]">{pricing.intro}</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {pricing.plans.map((plan) => (
            <article
              key={plan.title}
              data-page-reveal
              className={`flex flex-col rounded-[24px] p-7 sm:p-9 ${plan.featured ? 'bg-[#0b1a4a] text-white' : 'bg-white text-[#0b1430]'}`}
            >
              <span
                className={`flex h-[30px] w-fit items-center rounded-full px-3 text-[12px] font-semibold tracking-[1px] uppercase ${
                  plan.featured ? 'bg-white text-[#0b1a4a]' : 'bg-[#eaf0ff] text-[#2457ff]'
                }`}
              >
                {plan.label}
              </span>
              <p className="pt-6 text-[22px] font-semibold">{plan.title}</p>
              <p className="pt-2 text-[44px] leading-[1.05] font-semibold tracking-[-1px]">{plan.price}</p>
              <p className={`pt-2 text-[15px] ${plan.featured ? 'text-[#c7d2f5]' : 'text-[#5a6378]'}`}>{plan.sub}</p>
              <ul className="flex flex-col gap-3 pt-6 pb-8">
                {plan.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15.5px]">
                    <span aria-hidden className={`mt-[9px] size-[6px] shrink-0 rounded-full ${plan.featured ? 'bg-[#7fa6ff]' : 'bg-[#2457ff]'}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button href="/contact#free-audit" variant={plan.featured ? 'light' : 'primary'} className="mt-auto w-full">
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Faq({ industry }) {
  const { faq } = industry
  return (
    <section className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow centered>{faq.eyebrow}</Eyebrow>
          <h2 className="pt-4 text-[34px] leading-[1.1] font-semibold tracking-[-1px] text-[#0b1430] sm:text-[44px] lg:text-[48px]">{faq.title}</h2>
        </div>
        <div className="mx-auto mt-12 max-w-[860px] divide-y divide-[#e6eaf2] border-y border-solid border-[#e6eaf2]">
          {faq.items.map((item) => (
            <details key={item.q} data-page-reveal className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-semibold text-[#0b1430]">
                {item.q}
                <span aria-hidden className="text-[24px] leading-none text-[#2457ff] transition group-open:rotate-45">+</span>
              </summary>
              <p className="pt-3 text-[16px] leading-[25px] text-[#5a6378]">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="mx-auto max-w-[860px] pt-8 text-center text-[15.5px] leading-[25px] text-[#5a6378]">
          Explore our{' '}
          <a href="/services/website-design" className="font-semibold text-[#2457ff] underline-offset-4 hover:underline">
            website design
          </a>
          ,{' '}
          <a href="/services/local-seo" className="font-semibold text-[#2457ff] underline-offset-4 hover:underline">
            local SEO services
          </a>{' '}
          and{' '}
          <a href="/industries" className="font-semibold text-[#2457ff] underline-offset-4 hover:underline">
            other industries we serve
          </a>
          , or read{' '}
          <a href="/blog" className="font-semibold text-[#2457ff] underline-offset-4 hover:underline">
            simple local SEO tips
          </a>{' '}
          on our blog.
        </p>
      </Container>
    </section>
  )
}

function Audit({ industry }) {
  const { audit } = industry
  const [lead, setLead] = useState({ website: '', name: '', phone: '', email: '' })
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)
  const update = (field) => (event) => setLead((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {

      await submitLead({ ...lead, industry: industry.slug })

      setFailed(false)

      setSent(true)

    } catch {

      setFailed(true)

    }
  }

  return (
    <section id="free-audit" className="relative overflow-hidden bg-[#0b1a4a] py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <div data-page-reveal className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <h2 className="text-[34px] leading-[1.1] font-semibold tracking-[-1px] text-white sm:text-[44px] lg:text-[48px]">{audit.title}</h2>
          <p className="pt-4 text-[17px] leading-[27px] text-[#c7d2f5]">{audit.intro}</p>
        </div>
        <form
          data-page-reveal
          onSubmit={handleSubmit}
          className="mx-auto mt-12 flex max-w-[760px] min-w-0 flex-col gap-4 rounded-[28px] bg-white p-6 sm:p-10"
        >
          {sent && (<p role="status" className="mb-5 rounded-[12px] bg-[#e4f7ec] px-4 py-2.5 text-center text-[14px] font-semibold text-[#0e7a43]">Form submitted</p>)}
          {sent ? (
            <SubmitSuccess />
          ) : (
            <>
              <p className="text-[24px] font-semibold text-[#0b1430]">{audit.formTitle}</p>
              <div className="grid gap-4 sm:grid-cols-3">
                <FormField label="Your website" name="website" value={lead.website} onChange={update('website')} placeholder="yourbusiness.com" inputMode="url" required />
                <FormField label="Your name" name="name" value={lead.name} onChange={update('name')} placeholder="John Carter" autoComplete="name" required />
                <FormField label="Phone" name="phone" type="tel" value={lead.phone} onChange={update('phone')} placeholder="Your phone number" autoComplete="tel" inputMode="tel" />
              </div>
              <FormField label="Email" name="email" type="email" value={lead.email} onChange={update('email')} placeholder="you@yourbusiness.com" autoComplete="email" required />
              {failed && <p role="alert" className="mt-4 text-[14px] font-medium text-[#ffb4b4]">Sorry, we could not send your request. Please try again, or email mubashir6332@gmail.com.</p>}
              <Button type="submit" className="mt-2 w-full">
                {audit.cta}
              </Button>
              <p className="pt-1 text-center text-[13.5px] text-[#5a6378]">{audit.note}</p>
            </>
          )}
        </form>
      </Container>
    </section>
  )
}
