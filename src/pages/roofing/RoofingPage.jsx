import './roofing.css'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Reviews from './Reviews.jsx'
import Audit from './Audit.jsx'
import Faq from './Faq.jsx'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import useCarousel from '../../lib/useCarousel.js'
import roofHero from '../../assets/images/industries/roofing/roof-hero.webp'
import roofWorker from '../../assets/images/industries/roofing/roof-worker.webp'
import houseBrick from '../../assets/images/industries/roofing/house-brick.webp'
import houseBrick2 from '../../assets/images/industries/roofing/house-brick-2.webp'
import houseGrey from '../../assets/images/industries/roofing/house-grey.webp'
import houseGrey2 from '../../assets/images/industries/roofing/house-grey-2.webp'
import buildOne from '../../assets/images/industries/roofing/build-1.webp'
import buildThree from '../../assets/images/industries/roofing/build-3.webp'
import founder from '../../assets/images/industries/roofing/founder-cutout.webp'
import buildFour from '../../assets/images/industries/roofing/build-4.webp'

const services = [
  { label: 'Repair', image: roofWorker, page: '/roof-repair', headline: 'Leaks and damage, fixed fast.', googleTitle: 'Roof Repair in Plano | Call Us Today', progress: 0.2, points: ['Emergency bar with your number on top', 'Hours and service area shown', 'Clear price before we start', 'Real reviews from your customers', 'Own page for Google to find'] },
  { label: 'Replacement', image: houseBrick, page: '/roof-replacement', headline: 'New roofs, one clear price.', googleTitle: 'Roof Replacement in Frisco | Free Estimate', progress: 0.36, points: ['Free estimate request with a time slot', 'Shingle brands you install listed', 'Financing options explained', 'Before and after photos', 'Warranty details on the page'] },
  { label: 'Storm damage', image: roofHero, page: '/storm-damage', headline: 'Storm hit? We are on the way.', googleTitle: 'Storm Damage Roof Repair in Irving', progress: 0.52, points: ['Urgent call button on every screen', 'Insurance claim help explained', 'Same-week inspections shown', 'Service area map for storm zones', 'Tap to call from any phone'] },
  { label: 'Inspections', image: houseGrey, page: '/roof-inspection', headline: 'Know what needs fixing first.', googleTitle: 'Roof Inspection in McKinney | Book Online', progress: 0.68, points: ['Book an inspection online', 'Written report sent after the visit', 'Yearly plan with savings shown', 'Available by phone and form', 'Reminders before each season'] },
  { label: 'Gutters', image: houseBrick2, page: '/gutter-installation', headline: 'Gutters that keep water away.', googleTitle: 'Gutter Installation in Garland', progress: 0.84, points: ['Seamless gutters with photos', 'Fixed price, no surprise add-ons', 'Downspout and drainage options', 'Quote request in under a minute', 'Reviews from local homeowners'] },
  { label: 'Flat roofs', image: houseGrey2, page: '/flat-roofs', headline: 'Flat roofs that do not pond.', googleTitle: 'Flat Roof Repair Near Me | Local Team', progress: 1, points: ['Coating and membrane options', 'Commercial and home work', 'Maintenance plan offered', 'Local team, fast replies', 'Service page for each town'] },
]

const seasons = [
  { range: 'Mar to May', icon: 'leaf', image: houseGrey, title: 'Spring inspection. Book online.', sub: 'Inspection season', tilt: 'rf-tilt-1' },
  { range: 'Jun to Aug', icon: 'sun', image: roofWorker, title: 'Storm damage? Call us now.', sub: 'Storm season', tilt: 'rf-tilt-2' },
  { range: 'Sep to Nov', icon: 'cloud', image: houseBrick, title: 'Roof check-up before winter.', sub: 'Pre-winter checks', tilt: 'rf-tilt-3' },
  { range: 'Dec to Feb', icon: 'snow', image: buildFour, title: 'Leak after a freeze? Call us.', sub: 'Leak calls', tilt: 'rf-tilt-4' },
]

const steps = [
  { day: 'Day 1 to 2', chip: { label: 'Audit ready', value: '3 things to fix', kind: 'dot' }, title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', image: houseGrey },
  { day: 'Day 3', chip: { label: 'Quote', value: 'Website from $599 · signed', kind: 'check' }, title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: houseBrick },
  { day: 'Weeks 1 to 3', chip: { label: 'Progress', value: 'Pages built: 6 of 9', kind: 'bar', progress: 0.66 }, title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: buildOne },
  { day: 'Week 4', chip: { label: 'Live', value: 'New call just now', kind: 'dot' }, title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: buildThree },
]

export default function RoofingPage() {
  const pageRef = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('[data-hero="copy"]', { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 })
        .fromTo('[data-hero="photo"]', { clipPath: 'inset(0% 0% 100% 0% round 34px)' }, { clipPath: 'inset(0% 0% 0% 0% round 34px)', duration: 1.2, ease: 'power3.inOut' }, 0.2)
        .fromTo('[data-hero="card"]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.7)

      gsap.utils.toArray('[data-page-reveal]').forEach((el) => {
        gsap.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      })

      gsap.utils.toArray('[data-stagger]').forEach((parent) => {
        gsap.fromTo(parent.children, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: parent, start: 'top 85%', once: true } })
      })

      gsap.utils.toArray('[data-clip-reveal]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      })

      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }, pageRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="roofing-page">
      <Header />
      <main>
        <Hero />
        <Difference />
        <Services />
        <Seasons />
        <Anatomy />
        <Towns />
        <Steps />
        <Reviews />
        <Pricing />
        <Faq />
        <Audit />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#06102e] pt-[120px] pb-[80px] lg:pt-[140px] lg:pb-[96px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(36,87,255,0.35),transparent_55%)]" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-16">
          <div className="min-w-0">
            <p data-hero="copy" className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[13px] text-white/75 ring-1 ring-white/15">
              Industries <span aria-hidden className="text-white/45">→</span> <span className="font-semibold text-white">Roofing</span>
            </p>
            <h1 data-hero="copy" className="mt-6 text-[40px] leading-[1.06] font-semibold tracking-[-1.6px] text-white sm:text-[52px] lg:text-[56px]">
              Roofing Website Design <span className="roof-gradient-text">&amp; Local SEO That Fills Your Schedule</span>
            </h1>
            <p data-hero="copy" className="mt-6 max-w-[560px] text-[17px] leading-[28px] text-white/80">
              Roofing marketing that works: we build fast websites for roofing companies and rank them on Google Maps, so more homeowners call after a leak or storm.
            </p>
            <div data-hero="copy" className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact#free-audit">Free website &amp; SEO audit →</Button>
              <a href="#seasons" className="inline-flex h-[52px] items-center justify-center rounded-[14px] bg-white/[0.08] px-7 text-[16px] font-semibold whitespace-nowrap text-white ring-1 ring-white/20 transition duration-200 hover:bg-white/[0.14]">See the year plan</a>
            </div>
            <ul data-hero="copy" className="mt-9 grid gap-3 sm:grid-cols-3">
              <HeroChip icon="chart" title="Free audit" text="See what to fix. No cost." />
              <HeroChip icon="tag" title="Fixed price" text="One price, in writing." />
              <HeroChip icon="clock" title="Fast reply" text="Within 1 business day." />
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <div data-hero="photo" className="relative overflow-hidden rounded-[36px] bg-[#0b1430] p-2 shadow-[0_40px_80px_-30px_#000000aa] ring-1 ring-white/15">
              <img src={roofHero} alt="A roofer installing shingles on a house roof" className="aspect-[4/5] w-full rounded-[28px] object-cover object-[62%_50%]" />
            </div>
            <div data-hero="card" className="absolute top-10 -left-3 flex items-center gap-2.5 rounded-[14px] bg-[#0f1d4a] px-3.5 py-2.5 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] ring-1 ring-white/15 sm:-left-8">
              <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#2457ff] text-[12px] font-bold text-white">1</span>
              <div>
                <p className="text-[13px] font-semibold text-white">“roof repair near me”</p>
                <p className="text-[11px] text-white/60">Top of Google Maps</p>
              </div>
            </div>
            <div data-hero="card" className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-[20px] bg-white p-3 shadow-[0_24px_50px_-20px_rgba(6,16,46,0.6)]">
              <img src={founder} alt="Mubashir Hussain" className="size-[76px] shrink-0 rounded-[14px] bg-[#1d46e0] object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold tracking-[0.8px] text-[#2457ff] uppercase">Founder &amp; CEO</p>
                <p className="text-[16px] font-semibold text-[#0b1430]">Mubashir Hussain</p>
                <p className="text-[12.5px] leading-[18px] text-[#5a6378]">I review every roofing site myself.</p>
                <a href="/contact#free-audit" className="mt-2 inline-flex h-[30px] items-center rounded-[10px] bg-[#0b1430] px-3 text-[12.5px] font-semibold text-white">Let’s talk →</a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

const heroIcons = {
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  tag: <><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" /><circle cx="7" cy="7" r="1.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
}

function HeroChip({ icon, title, text }) {
  return (
    <li className="flex items-center gap-3 rounded-[16px] bg-white/[0.06] px-3.5 py-3 ring-1 ring-white/12">
      <span className="grid size-[38px] shrink-0 place-items-center rounded-[11px] bg-[#2457ff]">
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {heroIcons[icon]}
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-[14px] font-semibold text-white">{title}</p>
        <p className="text-[12.5px] text-white/60">{text}</p>
      </div>
    </li>
  )
}

function Difference() {
  const typical = ['Phone number hidden in the footer', 'One page for every service', 'A generic “Contact us” box', 'Not on Google Maps', 'Slow on a phone', 'Missed emergency calls', 'No pages for your towns']
  const ours = ['Tap-to-call on every screen', 'A page for each service', 'Service request with a time slot', 'Google profile set up', 'Fast, mobile-first design', 'Emergency bar on top', 'A page for every town']
  return (
    <section className="bg-white py-[80px] lg:py-[96px]">
      <Container>
        <div className="text-center" data-page-reveal>
          <p className="text-[13px] font-semibold tracking-[1.17px] text-[#2457ff] uppercase">The difference</p>
          <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-[-1.2px] text-[#0b1430] sm:text-[44px]">
            Most roofing websites lose the call. <span className="text-[#2457ff]">Here is why ours do not.</span>
          </h2>
        </div>
        <div className="mt-6 grid gap-8 md:grid-cols-2" data-stagger>
          <DifferenceCard tone="bad" title="With a typical" subtitle="Roofing website" items={typical} image={houseBrick} />
          <DifferenceCard tone="good" title="With a PixelXero" subtitle="Roofing website" items={ours} image={houseGrey} />
        </div>
      </Container>
    </section>
  )
}

function DifferenceCard({ tone, title, subtitle, items, image }) {
  const good = tone === 'good'
  return (
    <div className="relative mt-8">
    <span aria-hidden className={`absolute top-[-26px] left-1/2 z-10 grid size-[52px] -translate-x-1/2 place-items-center rounded-full text-[22px] font-bold text-white ring-4 ring-white ${good ? 'bg-[#22c55e]' : 'bg-[#dc2626]'}`}>{good ? '✓' : '✕'}</span>
    <div data-clip-reveal className="relative overflow-hidden rounded-[32px] px-6 pt-16 pb-12 text-center text-white shadow-[0px_22px_34px_-18px_#06102e66] sm:px-10">
      <img data-parallax src={image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 size-full scale-110 object-cover" />
      <div aria-hidden className={`absolute inset-0 ${good ? 'bg-[linear-gradient(180deg,rgba(36,87,255,0.78),rgba(6,16,46,0.9))]' : 'bg-[linear-gradient(180deg,rgba(200,40,40,0.8),rgba(6,16,46,0.9))]'}`} />
      <div className="relative">
        <p className="text-[24px] leading-tight text-white/90">{title}</p>
        <p className="text-[24px] leading-tight font-semibold">{subtitle}</p>
        <p className="mt-5 font-serif text-[18px] italic text-white/80">You’ll get this:</p>
        <ul className="mx-auto mt-5 flex max-w-[520px] flex-wrap justify-center gap-2.5">
          {items.map((item) => (
            <li key={item} className="inline-flex items-center gap-2 rounded-full bg-white/[0.12] px-3.5 py-2 text-[13.5px] text-white ring-1 ring-white/15">
              <span aria-hidden className={`grid size-[17px] shrink-0 place-items-center rounded-full text-[10px] font-bold text-white ${good ? 'bg-[#22c55e]' : 'bg-[#dc2626]'}`}>{good ? '✓' : '✕'}</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
    </div>
  )
}

function Services() {
  const [active, setActive] = useState(0)
  const current = services[active]
  const stageRef = useRef(null)
  const imgRef = useRef(null)
  const barRef = useRef(null)
  const firstRun = useRef(true)

  // Switching a service wipes the photo open, zooms it in, and steps the cards and checklist in again.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return undefined
    }
    if (prefersReducedMotion() || !stageRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(stageRef.current, { clipPath: 'inset(0% 0% 100% 0% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath' })
      gsap.fromTo(imgRef.current, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' })
      gsap.fromTo('[data-svc-card]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, delay: 0.35, ease: 'power3.out', clearProps: 'transform,opacity,visibility' })
      gsap.fromTo('[data-svc-item]', { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.06, delay: 0.45, clearProps: 'transform,opacity,visibility' })
      gsap.fromTo(barRef.current, { width: '0%' }, { width: `${current.progress * 100}%`, duration: 1, delay: 0.3, ease: 'power3.out' })
    }, stageRef)
    return () => ctx.revert()
  }, [active, current])

  return (
    <section className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:items-end" data-page-reveal>
          <div>
            <p className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[1.17px] text-[#2457ff] uppercase">
              <span aria-hidden className="h-[2px] w-[16px] rounded-full bg-[#2457ff]" />
              Pages we build
            </p>
            <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-[-1.2px] text-[#0b1430] sm:text-[44px]">
              A page for every <span className="text-[#2457ff]">service you sell.</span>
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-[#5a6378]">Each service gets its own page, so Google can match it to what people search.</p>
        </div>

        <div role="tablist" aria-label="Services" className="mt-8 flex flex-wrap gap-2.5" data-stagger>
          {services.map((service, index) => {
            const isActive = index === active
            return (
              <button
                key={service.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(index)}
                className={`inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 text-[14px] font-medium transition duration-200 ${isActive ? 'bg-[#0b1430] text-white' : 'bg-white text-[#2b3550] ring-1 ring-[#dbe3f5] hover:-translate-y-0.5'}`}
              >
                <img src={service.image} alt="" aria-hidden loading="lazy" decoding="async" className="size-[30px] rounded-full object-cover" />
                {service.label}
              </button>
            )
          })}
        </div>

        <div ref={stageRef} data-clip-reveal className="mt-8 md:relative md:h-[520px] md:overflow-hidden md:rounded-[32px] md:shadow-[0_40px_80px_-40px_rgba(6,16,46,0.5)]">
          <img ref={imgRef} src={current.image} alt={`${current.label} work on a roof`} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[28px] object-cover md:absolute md:inset-0 md:aspect-auto md:h-full md:rounded-none" />

          <div data-svc-card className="mt-4 rounded-[18px] bg-white p-5 shadow-[0_20px_40px_-20px_rgba(6,16,46,0.5)] md:absolute md:top-6 md:left-6 md:mt-0 md:w-[300px]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[15px] font-semibold text-[#0b1430]">{current.page} page</p>
              <span className="rounded-full bg-[#e4f7ec] px-2.5 py-0.5 text-[11px] font-bold text-[#0e7a43]">Live</span>
            </div>
            <div className="mt-3 h-[6px] overflow-hidden rounded-full bg-[#e4eaf7]">
              <div ref={barRef} style={{ width: `${current.progress * 100}%` }} className="h-full rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
            </div>
            <ul className="mt-4 space-y-2">
              {current.points.map((point) => (
                <li key={point} data-svc-item className="flex items-start gap-2.5 text-[13.5px] text-[#2b3550]">
                  <span aria-hidden className="mt-[3px] grid size-[14px] shrink-0 place-items-center rounded-full bg-[#22c55e] text-[9px] font-bold text-white">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div data-svc-card className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_20px_40px_-20px_rgba(6,16,46,0.5)] md:absolute md:top-6 md:right-6 md:mt-0 md:w-[330px]">
            <p className="text-[10.5px] font-semibold tracking-[0.8px] text-[#5a6378] uppercase">Google · roof {current.label.toLowerCase()} near me</p>
            <div className="mt-2 flex items-center gap-3">
              <span aria-hidden className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-[#2457ff] text-[16px] font-bold text-white">G</span>
              <div className="min-w-0">
                <p className="truncate text-[14.5px] font-semibold text-[#1a4fd8]">{current.googleTitle}</p>
                <p className="text-[12px] text-[#5a6378]"><span className="text-[#f5b301]">★★★★★</span> Open now · Call</p>
              </div>
            </div>
          </div>

          <div data-svc-card className="mt-4 rounded-[16px] bg-[#0f1d4a] p-4 text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] md:absolute md:right-6 md:bottom-6 md:mt-0 md:w-[260px]">
            <p className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.8px] text-white/60 uppercase"><span aria-hidden className="size-[7px] rounded-full bg-[#22c55e]" />New call</p>
            <p className="mt-1 text-[14px] font-semibold">From the call button</p>
            <span className="mt-3 inline-flex h-[32px] items-center rounded-[9px] bg-[#22c55e] px-3.5 text-[12.5px] font-semibold text-white">Call now</span>
          </div>

          <div data-svc-card className="mt-4 flex items-center gap-3 rounded-[14px] bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(6,16,46,0.5)] md:absolute md:bottom-6 md:left-6 md:mt-0">
            <span aria-hidden className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-[#2457ff] text-[14px] font-bold text-white">▦</span>
            <div>
              <p className="text-[10.5px] font-semibold tracking-[0.8px] text-[#5a6378] uppercase">Service page</p>
              <p className="text-[14px] font-semibold text-[#0b1430]">{current.page}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Seasons() {
  // The four cards are shown side by side. Dragging moves them as a loop: the card that leaves one edge re-enters at the other.
  const [order, setOrder] = useState(seasons)
  const { viewportRef, trackRef, step } = useCarousel(order.length + 2)
  const [dx, setDx] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [snap, setSnap] = useState(0)
  const [settling, setSettling] = useState(false)
  const dragStart = useRef(null)
  const dxRef = useRef(0)
  const reduced = prefersReducedMotion()

  // Rendered row: the last card in front and the first card at the back, so both edges always have a card to reveal.
  const rendered = [order[order.length - 1], ...order, order[0]]

  // Slide one card in a direction, then reorder the cards and jump back to the resting position with no animation.
  const settleTo = (direction) => {
    setSettling(true)
    setSnap(direction)
    setDx(0)
    dxRef.current = 0
    setTimeout(() => {
      setSettling(false)
      setSnap(0)
      setOrder((current) => (direction < 0
        ? [...current.slice(1), current[0]]
        : [current[current.length - 1], ...current.slice(0, -1)]))
    }, reduced ? 0 : 600)
  }

  // Moves one card to the left on its own every 10 seconds. The timer restarts after every move or drag.
  useEffect(() => {
    if (reduced || dragging || settling) return undefined
    const timer = setTimeout(() => settleTo(-1), 10000)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order, dragging, settling, reduced])

  const onPointerDown = (event) => {
    if (settling) return
    event.currentTarget.setPointerCapture?.(event.pointerId)
    dragStart.current = event.clientX
    setDragging(true)
  }
  const onPointerMove = (event) => {
    if (!dragging || dragStart.current === null) return
    const moved = event.clientX - dragStart.current
    dxRef.current = moved
    setDx(moved)
  }
  const onPointerEnd = () => {
    if (!dragging) return
    setDragging(false)
    dragStart.current = null
    const threshold = step * 0.15
    if (dxRef.current < -threshold) settleTo(-1)
    else if (dxRef.current > threshold) settleTo(1)
    else {
      setDx(0)
      dxRef.current = 0
    }
  }

  // Resting position shows the middle four cards; drag and settle offsets move it.
  const offset = -step + dx + snap * step

  return (
    <section id="seasons" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),transparent)]" />
      <Container className="relative">
        <div data-page-reveal className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[1.17px] text-[#8fb0ff] uppercase">
            <span aria-hidden className="h-[2px] w-[16px] rounded-full bg-[#8fb0ff]" />
            The roofing year
          </p>
          <h2 className="mt-4 max-w-[900px] text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-white sm:text-[40px] lg:text-[46px]">
            Roofing calls come in waves. <span className="roof-gradient-text">Your website should too.</span>
          </h2>
          <p className="mt-4 max-w-[640px] text-[17px] leading-[28px] text-white/75">
            We change the offer on your site with the season, so you always show what people are searching for.
          </p>
        </div>

        <div data-page-reveal className="mt-14">
          <div
            ref={viewportRef}
            className={`rf-viewport ${dragging ? 'is-dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <div
              ref={trackRef}
              className={`rf-track ${dragging || !settling || reduced ? 'is-still' : ''}`}
              style={{ transform: `translateX(${offset}px)` }}
            >
              {rendered.map((season, position) => (
                <article key={`${position}-${season.range}`} className={`rf-season ${season.tilt} relative h-[400px] w-full shrink-0 overflow-hidden rounded-[30px] shadow-[0px_50px_80px_-30px_black] sm:w-[280px] lg:w-[calc((100%-72px)/4)]`}>
                  <img src={season.image} alt="" loading="lazy" decoding="async" draggable={false} className="absolute inset-0 size-full object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[rgba(6,16,46,0.25)] via-transparent to-[rgba(6,16,46,0.6)]" />
                  <span className="absolute top-4 left-4 inline-flex h-[36px] items-center gap-1.5 rounded-full bg-[rgba(6,16,46,0.6)] px-[14px] text-[11.5px] font-bold tracking-[0.75px] text-white uppercase backdrop-blur-md">
                    <SeasonIcon name={season.icon} />
                    {season.range}
                  </span>
                  <div className="absolute inset-x-3 bottom-3 rounded-[18px] bg-[rgba(255,255,255,0.93)] px-4 py-3.5">
                    <p className="text-[10.5px] font-extrabold tracking-[1.05px] text-[#f97316] uppercase">On your site</p>
                    <p className="mt-1 text-[16px] leading-[20px] font-bold text-[#0b1430]">{season.title}</p>
                    <p className="mt-1 text-[12.5px] text-[#5a6378]">{season.sub}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div data-page-reveal className="mt-10 text-center">
          <p className="text-[22px] font-semibold text-white sm:text-[24px]">Always showing what people search for</p>
          <p className="mt-2 text-[15px] text-white/70">Four seasons. Four offers. One website that keeps up.</p>
        </div>
      </Container>
    </section>
  )
}

function SeasonIcon({ name }) {
  const paths = {
    leaf: <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l7-7" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    cloud: <path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z" />,
    snow: <><path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" /></>,
  }
  return (
    <svg viewBox="0 0 24 24" className="size-[13px] text-[#f97316]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  )
}

// Which side of the phone each callout sits on, and the order the connector lines are drawn in.
const flowOrder = [1, 2, 3, 4, 5, 6]
const flowSide = { 1: 'left', 3: 'left', 5: 'left', 2: 'right', 4: 'right', 6: 'right' }

function Anatomy() {
  const panelRef = useRef(null)
  const [flows, setFlows] = useState([])
  const left = [
    { n: 1, title: 'Emergency bar', text: 'Phone number and hours at the very top.', tag: 'Calls' },
    { n: 3, title: 'Service tiles', text: 'Repair, replacement, gutters and inspections in one tap.', tag: 'Calls' },
    { n: 5, title: 'Trust badges', text: 'Licenses, brands you install and real reviews.', tag: 'Trust' },
  ]
  const right = [
    { n: 2, title: 'Tap-to-call button', text: 'On every screen, on every phone.', tag: 'Calls' },
    { n: 4, title: 'Maintenance plan offer', text: 'Turns one-time jobs into repeat customers.', tag: 'Revenue' },
    { n: 6, title: 'Towns you serve', text: 'Each one links to its own page.', tag: 'Local SEO' },
  ]

  // Works out where each line starts (its callout) and ends (its part of the phone), in pixels inside the panel.
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) return undefined
    const measure = () => {
      const base = panel.getBoundingClientRect()
      const next = []
      for (const n of flowOrder) {
        const from = panel.querySelector(`[data-callout="${n}"]`)
        const to = panel.querySelector(`[data-anchor="${n}"]`)
        if (!from || !to) continue
        const side = flowSide[n]
        const a = from.getBoundingClientRect()
        const b = to.getBoundingClientRect()
        const x1 = (side === 'left' ? a.right : a.left) - base.left
        const y1 = a.top + a.height / 2 - base.top
        const x2 = (side === 'left' ? b.left : b.right) - base.left
        const y2 = b.top + b.height / 2 - base.top
        const dir = side === 'left' ? 1 : -1
        const k = Math.abs(x2 - x1) * 0.5
        next.push({ n, d: `M ${x1} ${y1} C ${x1 + dir * k} ${y1}, ${x2 - dir * k} ${y2}, ${x2} ${y2}`, x2, y2 })
      }
      setFlows(next)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(panel)
    return () => observer.disconnect()
  }, [])

  // Each line draws itself in order when the panel scrolls into view, then a small light travels along it.
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel || !flows.length) return undefined
    const ctx = gsap.context(() => {
      const lines = flows.map(({ n }) => panel.querySelector(`[data-flow-line="${n}"]`)).filter(Boolean)
      const ends = flows.map(({ n }) => panel.querySelector(`[data-flow-end="${n}"]`)).filter(Boolean)
      lines.forEach((line) => {
        const length = line.getTotalLength()
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
      })
      gsap.set(ends, { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' })

      if (prefersReducedMotion()) {
        gsap.set(lines, { strokeDashoffset: 0 })
        gsap.set(ends, { autoAlpha: 1, scale: 1 })
        return
      }

      const timeline = gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 80%', once: true } })
      timeline
        .to(lines, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.18 })
        .to(ends, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', stagger: 0.18 }, '-=0.5')

      flows.forEach(({ n }, index) => {
        const line = panel.querySelector(`[data-flow-line="${n}"]`)
        const dot = panel.querySelector(`[data-flow-pulse="${n}"]`)
        if (!line || !dot) return
        const length = line.getTotalLength()
        const travel = { t: 0 }
        const place = () => {
          const point = line.getPointAtLength(length * travel.t)
          dot.setAttribute('cx', point.x)
          dot.setAttribute('cy', point.y)
        }
        place()
        gsap.to(travel, { t: 1, duration: 2.8, ease: 'power1.inOut', repeat: -1, repeatDelay: 1.2, delay: 1.8 + index * 0.35, onUpdate: place })
      })
    }, panel)
    return () => ctx.revert()
  }, [flows])

  return (
    <section className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
      <Container>
        <div className="text-center" data-page-reveal>
          <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[1.17px] text-[#2457ff] uppercase">
            <span aria-hidden className="h-[2px] w-[16px] rounded-full bg-[#2457ff]" />
            Anatomy of the page
          </p>
          <h2 className="mt-4 text-[30px] leading-[1.15] font-semibold tracking-[-1px] text-[#0b1430] sm:text-[40px]">
            Six parts of a roofing site <span className="text-[#2457ff]">that get the call.</span>
          </h2>
        </div>

        <div ref={panelRef} data-clip-reveal className="relative mt-12 overflow-hidden rounded-[32px] px-4 py-8 sm:px-8 sm:py-10 lg:px-10">
          <img data-parallax src={houseGrey} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 size-full scale-110 object-cover blur-[6px]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,16,46,0.82),rgba(6,16,46,0.9))]" />

          {/* Lines sit above the phone so each one reaches its part of the screen. Shown on desktop, where the callouts sit beside the phone. */}
          <svg aria-hidden className="rf-anatomy-flow pointer-events-none absolute inset-0 z-10 hidden size-full overflow-visible lg:block">
            <defs>
              <linearGradient id="rfAnatomyFlow" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#5cd3ff" />
                <stop offset="1" stopColor="#8fb0ff" />
              </linearGradient>
            </defs>
            {flows.map(({ n, d, x2, y2 }) => (
              <g key={n}>
                <path data-flow-line={n} d={d} fill="none" stroke="url(#rfAnatomyFlow)" strokeWidth="2.5" strokeLinecap="round" />
                <circle data-flow-end={n} cx={x2} cy={y2} r="5" fill="#5cd3ff" />
                <circle data-flow-end={n} data-flow-pulse={n} r="3.5" fill="#ffffff" />
              </g>
            ))}
          </svg>

          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-10">
            <div data-stagger className="order-2 grid gap-4 lg:order-none lg:flex lg:flex-col lg:justify-between lg:gap-10 lg:self-stretch lg:py-4">
              {left.map((item) => <AnatomyCallout key={item.n} {...item} />)}
            </div>

            <div className="order-1 mx-auto lg:order-none">
              <div className="relative mx-auto w-[260px] rounded-[38px] bg-[#0b1430] p-2.5 shadow-[0_40px_80px_-30px_#000000cc] ring-1 ring-white/20 sm:w-[280px]">
                <div className="overflow-hidden rounded-[30px] bg-white">
                  <div data-anchor="1" className="bg-[#e5484d] py-1.5 text-center text-[10.5px] font-semibold text-white">Storm repair · Call now</div>
                  <div className="flex items-center justify-between px-4 pt-3 pb-2.5">
                    <p className="text-[13px] font-semibold text-[#0b1430]">Your Roofing Co.</p>
                    <span data-anchor="2" className="rounded-full bg-[#2457ff] px-3 py-1 text-[11px] font-semibold text-white">Call now</span>
                  </div>
                  <div className="relative h-[170px]">
                    <img src={buildOne} alt="" aria-hidden loading="lazy" decoding="async" className="size-full object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e]/90 via-[#06102e]/30 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4">
                      <p className="text-[15px] leading-[18px] font-semibold text-white">Roof leaking? We are on the way.</p>
                      <span className="mt-2 inline-flex h-[26px] items-center rounded-[8px] bg-[#f97316] px-3 text-[11px] font-semibold text-white">Request service</span>
                    </div>
                  </div>
                  <div data-anchor="3" className="grid grid-cols-2 gap-2 px-3 pt-3">
                    {['Repair', 'Replacement', 'Storm damage', 'Inspections'].map((tile) => (
                      <span key={tile} className="rounded-[10px] bg-[#f4f7ff] px-2.5 py-2.5 text-[11.5px] font-semibold text-[#2b3550]">{tile}</span>
                    ))}
                  </div>
                  <div data-anchor="4" className="mx-3 mt-3 flex items-center justify-between gap-2 rounded-[10px] bg-[#2457ff] px-3 py-2.5 text-[10.5px] leading-[14px] text-white">
                    <span>Yearly inspection plan. Save on repairs.</span>
                    <span className="shrink-0 rounded-[7px] bg-white px-2 py-1 font-semibold text-[#2457ff]">See plans</span>
                  </div>
                  <div data-anchor="5" className="flex flex-wrap gap-1.5 px-3 pt-3 text-[10px] text-[#2b3550]">
                    <span className="rounded-full bg-[#f4f7ff] px-2 py-1">Licensed &amp; insured</span>
                    <span className="rounded-full bg-[#f4f7ff] px-2 py-1">Real Google reviews</span>
                    <span className="rounded-full bg-[#f4f7ff] px-2 py-1">Shingle brands</span>
                  </div>
                  <div data-anchor="6" className="flex flex-wrap items-center gap-1.5 px-3 pt-2.5 text-[10px] text-[#2b3550]">
                    <span className="font-semibold">We serve:</span>
                    {['Plano', 'Frisco', 'Irving'].map((town) => (
                      <span key={town} className="rounded-full border border-[#dbe3f5] px-2 py-0.5 text-[#2457ff]">{town}</span>
                    ))}
                  </div>
                  <div className="mx-3 mt-3 mb-3 rounded-[12px] bg-[#22c55e] py-3 text-center text-[12px] font-semibold text-white">Tap to call</div>
                </div>
              </div>
            </div>

            <div data-stagger className="order-3 grid gap-4 lg:order-none lg:flex lg:flex-col lg:justify-between lg:gap-10 lg:self-stretch lg:py-4">
              {right.map((item) => <AnatomyCallout key={item.n} {...item} />)}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function AnatomyCallout({ n, title, text, tag }) {
  return (
    <div data-callout={n} className="flex items-start gap-3.5 rounded-[18px] bg-white/[0.08] p-4 ring-1 ring-white/15 backdrop-blur-sm sm:p-5">
      <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-[15px] font-bold text-white shadow-[0_0_0_4px_rgba(36,87,255,0.25)]">{n}</span>
      <div className="min-w-0">
        <p className="text-[15.5px] font-semibold text-white">{title}</p>
        <p className="mt-1 text-[13px] leading-[19px] text-white/70">{text}</p>
        <span className="mt-2.5 inline-flex rounded-full bg-[#22d3ee]/15 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.8px] text-[#67e8f9] uppercase">{tag}</span>
      </div>
    </div>
  )
}

function Towns() {
  const mapRef = useRef(null)
  const [links, setLinks] = useState({ hub: null, spokes: [] })
  const pins = [
    { label: 'McKinney', pos: 'left-[18%] top-[13%]' },
    { label: 'Frisco', pos: 'left-[58%] top-[25%]' },
    { label: 'Your Roofing Co.', pos: 'left-[46%] top-[44%]', you: true },
    { label: 'Irving', pos: 'left-[10%] top-[45%]' },
    { label: 'Garland', pos: 'left-[60%] top-[58%]' },
    { label: 'Plano', pos: 'left-[14%] top-[70%]' },
  ]
  const urls = [
    ['/roof-repair/', 'plano'],
    ['/roof-repair/', 'frisco'],
    ['/roof-replacement/', 'irving'],
    ['/gutter-installation/', 'garland'],
  ]

  // Each town pin is linked to the agency's own pin. Positions are measured inside the map so the lines follow the pins.
  useLayoutEffect(() => {
    const map = mapRef.current
    if (!map) return undefined
    const measure = () => {
      const base = map.getBoundingClientRect()
      const hub = map.querySelector('[data-town="brand"]')
      if (!hub) return
      const h = hub.getBoundingClientRect()
      const spokes = [...map.querySelectorAll('[data-town]:not([data-town="brand"])')].map((el) => {
        const r = el.getBoundingClientRect()
        return { name: el.dataset.town, x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top }
      })
      setLinks({ hub: { x: h.left + h.width / 2 - base.left, y: h.top + h.height / 2 - base.top }, spokes })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(map)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end" data-page-reveal>
          <div>
            <p className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[1.17px] text-[#2457ff] uppercase">
              <span aria-hidden className="h-[2px] w-[16px] rounded-full bg-[#2457ff]" />
              Local SEO
            </p>
            <h2 className="mt-4 text-[30px] leading-[1.15] font-semibold tracking-[-1px] text-[#0b1430] sm:text-[40px]">
              A page for every <span className="text-[#2457ff]">town you serve.</span>
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-[#5a6378] lg:max-w-[440px] lg:justify-self-end">People search “roof repair in [town]”. We build a real page for each town, with its own words. No copy and paste.</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div ref={mapRef} data-clip-reveal className="relative min-h-[360px] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(6,16,46,0.5)] lg:min-h-0">
            <img src={houseGrey} alt="A grey house with a roof in one of your towns" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e]/90 via-[#06102e]/25 to-transparent" />
            {links.hub && (
              <svg aria-hidden className="pointer-events-none absolute inset-0 hidden size-full overflow-visible sm:block">
                {links.spokes.map((spoke, index) => (
                  <line key={spoke.name} x1={spoke.x} y1={spoke.y} x2={links.hub.x} y2={links.hub.y} className="towns-link" style={{ animationDelay: `${index * 0.15}s, 0s` }} />
                ))}
              </svg>
            )}
            {pins.map((pin) => (
              <span
                key={pin.label}
                data-town={pin.you ? 'brand' : pin.label}
                className={`absolute ${pin.pos} hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-[0_10px_20px_-8px_rgba(0,0,0,0.5)] sm:inline-flex ${pin.you ? 'towns-ring bg-[#2457ff] text-white' : 'bg-white text-[#0b1430]'}`}
              >
                <svg viewBox="0 0 24 24" className={`size-[12px] ${pin.you ? 'text-white' : 'text-[#2457ff]'}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                {pin.label}
              </span>
            ))}
            <div className="absolute inset-x-6 bottom-6">
              <span className="text-[10px] font-semibold tracking-[1px] text-white/70 uppercase">Local SEO</span>
              <p className="mt-1 text-[24px] leading-tight font-semibold text-white sm:text-[28px]">Your towns, on the map</p>
              <p className="mt-2 max-w-[420px] text-[13.5px] text-white/75">Every town you serve gets its own page and shows up in local search.</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div data-clip-reveal className="rounded-[28px] bg-[linear-gradient(180deg,#eef4ff,#dfe9ff)] p-5 sm:col-span-2 sm:p-6">
              <div className="rounded-[18px] bg-white p-4 shadow-[0_20px_40px_-20px_rgba(6,16,46,0.35)]">
                <p className="text-[10px] font-semibold tracking-[0.8px] text-[#5a6378] uppercase">Google Maps · roof repair near me</p>
                <div className="mt-3 flex items-center gap-3 rounded-[12px] bg-[#e6f0ff] px-3 py-2.5">
                  <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#2457ff] text-[12px] font-bold text-white">1</span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#0b1430]">Your Roofing Co.</p>
                    <p className="text-[11.5px] text-[#0e7a43]">Open now · Call us</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3 rounded-[12px] px-3 py-2.5">
                  <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#e5e7eb] text-[12px] font-bold text-[#5a6378]">2</span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#0b1430]">Another Roofing Co.</p>
                    <p className="text-[11.5px] text-[#5a6378]"><span className="text-[#f5b301]">★</span> 4.2</p>
                  </div>
                </div>
              </div>
              <p className="mt-5 text-[20px] font-semibold text-[#0b1430]">Be the first call</p>
              <p className="mt-1 text-[13.5px] text-[#5a6378]">We set up your Google profile so you show up near the top.</p>
            </div>

            <div data-clip-reveal className="flex min-h-[200px] flex-col justify-between rounded-[28px] bg-[linear-gradient(160deg,#2457ff,#0b1a4a)] p-5 text-white sm:p-6">
              <div className="rounded-[16px] bg-white/95 p-4 text-[#0b1430]">
                <p className="text-[10px] font-semibold tracking-[0.8px] text-[#5a6378] uppercase">Pages</p>
                <p className="mt-1 text-[15px] font-semibold">4 services × 6 towns</p>
                <div className="mt-3 h-[5px] overflow-hidden rounded-full bg-[#e4eaf7]">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[#25c4ff] to-[#2457ff]" />
                </div>
              </div>
              <p className="mt-6 text-[20px] leading-tight font-semibold">Own words for every town</p>
            </div>

            <div data-clip-reveal className="flex min-h-[200px] flex-col justify-between rounded-[28px] bg-white p-5 shadow-[0_20px_40px_-25px_rgba(6,16,46,0.35)] sm:p-6">
              <ul className="space-y-3">
                {urls.map(([base, town]) => (
                  <li key={`${base}${town}`} className="flex items-center justify-between gap-2 text-[13px] text-[#2b3550]">
                    <span className="font-mono">{base}<span className="text-[#2457ff]">{town}</span></span>
                    <span aria-hidden className="grid size-[16px] shrink-0 place-items-center rounded-full bg-[#e4f7ec] text-[9px] font-bold text-[#0e7a43]">✓</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[20px] font-semibold text-[#0b1430]">Real URLs</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Steps() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true } })
        .fromTo('[data-step-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' })
        .fromTo('[data-step-circle]', { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.35 }, 0.25)
        .fromTo('[data-step-card]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.35 }, 0.7)
        .fromTo('[data-step-text]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.35 }, 1.0)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[linear-gradient(180deg,#06102e,#0a1d56)] py-[80px] lg:py-[96px]">
      <Container>
        <div className="text-center" data-page-reveal>
          <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[1.17px] text-[#8fb0ff] uppercase">
            <span aria-hidden className="h-[2px] w-[16px] rounded-full bg-[#8fb0ff]" />
            How it works
          </p>
          <h2 className="mt-4 text-[30px] leading-[1.15] font-semibold tracking-[-1px] text-white sm:text-[40px]">
            Four steps. <span className="text-[#8fb0ff]">You stay on the job.</span>
          </h2>
        </div>

        <div className="relative mt-12 hidden md:grid md:grid-cols-4 md:gap-5">
          <div className="absolute top-1/2 left-[calc(12.5%-8px)] right-[calc(12.5%-8px)] h-[2px] -translate-y-1/2">
            <div data-step-line className="absolute inset-0 origin-left">
              <div className="step-line-dashes absolute inset-0" />
            </div>
            <div className="step-line-pulse absolute top-1/2 left-0 size-[9px] -translate-y-1/2 rounded-full bg-[#2457ff] shadow-[0_0_12px_4px_rgba(36,87,255,0.45)]" />
          </div>
          {steps.map((step, index) => (
            <div key={step.title} className="relative z-10 flex justify-center">
              <span data-step-circle className="group relative grid size-[40px]">
                <span aria-hidden className="step-ring absolute inset-0 rounded-full border-2 border-[#2457ff]" style={{ animationDelay: `${index * 0.7}s` }} />
                <span className="step-float relative grid size-full place-items-center rounded-full bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-[15px] font-bold text-white shadow-[0_0_0_5px_rgba(36,87,255,0.2),0_0_20px_rgba(36,87,255,0.6)]">{index + 1}</span>
              </span>
            </div>
          ))}
        </div>

        <ol className="mt-8 grid gap-5 md:mt-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} data-step-card className="relative h-[460px] overflow-hidden rounded-[28px] bg-[#0b1430] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
              <img src={step.image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e] via-[rgba(6,16,46,0.55)] to-[rgba(6,16,46,0.1)]" />

              <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-[#0b1430]/75 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.8px] text-white uppercase ring-1 ring-white/15 backdrop-blur">{step.day}</span>
              <span className="absolute top-4 right-4 grid size-[34px] place-items-center rounded-full bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-[14px] font-bold text-white md:hidden">{index + 1}</span>

              <div className="absolute inset-x-4 top-16 rounded-[16px] bg-white p-3.5 shadow-[0_14px_26px_-14px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-2.5">
                  {step.chip.kind === 'check' ? (
                    <span aria-hidden className="grid size-[18px] shrink-0 place-items-center rounded-[5px] bg-[#22c55e] text-[11px] font-bold text-white">✓</span>
                  ) : (
                    <span aria-hidden className="size-[8px] shrink-0 rounded-full bg-[#22c55e]" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[9.5px] font-semibold tracking-[0.8px] text-[#5a6378] uppercase">{step.chip.label}</p>
                    <p className="text-[13px] font-semibold text-[#0b1430]">{step.chip.value}</p>
                  </div>
                </div>
                {step.chip.kind === 'bar' && (
                  <div className="mt-2.5 h-[5px] overflow-hidden rounded-full bg-[#e4eaf7]">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#25c4ff] to-[#2457ff]" style={{ width: `${step.chip.progress * 100}%` }} />
                  </div>
                )}
              </div>

              <div className="absolute inset-x-5 bottom-5">
                <p data-step-text className="text-[22px] font-semibold text-white">{step.title}</p>
                <p data-step-text className="mt-2 text-[13.5px] leading-[21px] text-white/75">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex justify-center">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.08] px-4 py-2.5 text-[13px] text-white ring-1 ring-white/15">
            <svg viewBox="0 0 24 24" className="size-[16px] text-[#8fb0ff]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            About 2 hours of your time in total
          </p>
        </div>
      </Container>
    </section>
  )
}

function Pricing() {
  return (
    <section className="bg-white py-[80px] lg:py-[96px]">
      <Container>
        <div className="text-center" data-page-reveal>
          <p className="text-[13px] font-semibold tracking-[1.17px] text-[#2457ff] uppercase">Pricing</p>
          <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-[-1.2px] text-[#0b1430] sm:text-[44px]">
            Simple pricing. <span className="text-[#2457ff]">No long contracts.</span>
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-[900px] gap-6 md:grid-cols-2" data-stagger>
          <div className="relative rounded-[30px] bg-[#0b1430] p-8 text-white shadow-[0_40px_70px_-30px_rgba(6,16,46,0.6)]">
            <span className="absolute top-6 right-6 rounded-full bg-[#2457ff] px-3 py-1 text-[12px] font-semibold">Most popular</span>
            <p className="text-[18px] font-semibold">Website</p>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-[14px] text-white/70">from</span>
              <span className="text-[48px] font-semibold tracking-[-1.5px]">$599</span>
            </p>
            <p className="text-[14px] text-white/70">one-time</p>
            <p className="mt-4 text-[14.5px] leading-[23px] text-white/75">A custom website on your own domain. Domain and hosting are set up for you.</p>
            <ul className="mt-6 space-y-2.5">
              {['A page for every service and town', 'Custom, mobile-first design', 'All copywriting included', 'SEO set up from day one', 'Leads sent straight to your inbox'].map((item) => (
                <PriceItem key={item} text={item} dark />
              ))}
            </ul>
            <Button href="/contact#free-audit" variant="light" className="mt-8 w-full">Get my website</Button>
          </div>

          <div className="rounded-[30px] bg-[#f4f7ff] p-8 ring-1 ring-[#dbe3f5]">
            <p className="text-[18px] font-semibold text-[#0b1430]">Growth Plan</p>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-[48px] font-semibold tracking-[-1.5px] text-[#0b1430]">$199</span>
              <span className="text-[14px] text-[#5a6378]">/ month</span>
            </p>
            <p className="text-[14px] text-[#5a6378]">Optional</p>
            <p className="mt-4 text-[14.5px] leading-[23px] text-[#2b3550]">Everything that brings in more calls, once your site is live.</p>
            <ul className="mt-6 space-y-2.5">
              {['Google Business Profile and reviews', 'Local SEO in every town you serve', 'AI search optimization', 'Landing pages when you need them', 'Care, backups and a monthly report'].map((item) => (
                <PriceItem key={item} text={item} />
              ))}
            </ul>
            <Button href="/contact#free-audit" className="mt-8 w-full">Start growing</Button>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-[#5a6378]">
          <li>✓ You own your website</li>
          <li>✓ No setup fees</li>
          <li>✓ Stop the monthly plan anytime</li>
        </ul>
      </Container>
    </section>
  )
}

function PriceItem({ text, dark = false }) {
  return (
    <li className={`flex items-start gap-2.5 text-[14.5px] ${dark ? 'text-white/90' : 'text-[#2b3550]'}`}>
      <span aria-hidden className={`mt-[2px] font-bold ${dark ? 'text-[#7cf0a6]' : 'text-[#22c55e]'}`}>✓</span>
      {text}
    </li>
  )
}

function FinalCta() {
  return (
    <section className="bg-white pb-[80px] lg:pb-[96px]">
      <Container>
        <div data-clip-reveal className="flex flex-col items-start justify-between gap-6 rounded-[32px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff] p-8 sm:flex-row sm:items-center sm:p-12">
          <p className="max-w-[560px] text-[28px] leading-[1.2] font-semibold tracking-[-0.8px] text-white sm:text-[34px]">Ready to be the roofer customers call first?</p>
          <Button href="/contact#free-audit" variant="light">Get my free audit</Button>
        </div>
      </Container>
    </section>
  )
}
