import './real-estate.css'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion.js'
import { submitLead } from '../../lib/leads.js'
import useCarousel from '../../lib/useCarousel.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import FormField from '../../components/ui/FormField.jsx'
import heroAgent from '../../assets/images/industries/real-estate/hero-agent.webp'
import houseA from '../../assets/images/industries/real-estate/house-a.webp'
import houseB from '../../assets/images/industries/real-estate/house-b.webp'
import founder from '../../assets/images/industries/real-estate/founder.webp'
import reviewMaria from '../../assets/images/industries/real-estate/review-maria.webp'
import reviewCarlos from '../../assets/images/industries/real-estate/review-carlos.webp'
import reviewAmanda from '../../assets/images/industries/real-estate/review-amanda.webp'

/*
 * Real estate industry page. Built from the Figma "Real Estate Website Design & Local SEO" frame.
 * Copy is kept in this file; the animations use the same reveal as the other industry pages.
 */

const typicalIssues = [
  'Phone number hidden in the footer',
  'One page for every service',
  'A generic “Contact us” box',
  'Not on Google Maps',
  'Slow on a phone',
  'Missed buyer calls',
  'No pages for your towns',
]

const pixelxeroFeatures = [
  'Tap-to-call on every screen',
  'A page for each service',
  'Book a showing with a time slot',
  'Google profile set up',
  'Fast, mobile-first design',
  'Valuation bar on top',
  'A page for every town',
]

const services = [
  { label: 'Buyers', image: heroAgent, page: '/buy-a-home', headline: 'Free valuation button on top' },
  { label: 'Sellers', image: houseB, page: '/sell-your-home', headline: 'Free home valuation, today.' },
  { label: 'Listings', image: houseA, page: '/listings', headline: 'Spring listings. Book a showing.' },
  { label: 'Valuations', image: heroAgent, page: '/valuations', headline: 'Know what your home is worth.' },
  { label: 'Relocation', image: houseA, page: '/relocation', headline: 'Relocating? See neighborhoods.' },
  { label: 'Neighborhood', image: houseB, page: '/neighborhoods', headline: 'Find the right area for you.' },
]

const seasons = [
  { range: 'Mar to May', image: heroAgent, title: 'Spring listings. Book a showing.', note: 'Listing season', tilt: 're-tilt-1' },
  { range: 'Jun to Aug', image: houseB, title: 'Free home valuation, today.', note: 'Summer move rush', tilt: 're-tilt-2' },
  { range: 'Sep to Nov', image: houseA, title: 'Fall buyers: see new listings.', note: 'Fall buyer season', tilt: 're-tilt-3' },
  { range: 'Dec to Feb', image: houseA, title: 'Relocating? See neighborhoods.', note: 'Relocation tips', tilt: 're-tilt-4' },
]

const anatomyLeft = [
  { n: 1, title: 'Valuation bar', text: 'Phone number and hours at the very top.', tag: 'Calls' },
  { n: 3, title: 'Listing tiles', text: 'Buy, sell, rent and value in one tap.', tag: 'Calls' },
  { n: 5, title: 'Trust badges', text: 'License, brokerage and real reviews.', tag: 'Trust' },
]

const anatomyRight = [
  { n: 2, title: 'Tap-to-call button', text: 'On every screen, on every phone.', tag: 'Calls' },
  { n: 4, title: 'Buyer guide offer', text: 'Turns past clients into repeat business.', tag: 'Revenue' },
  { n: 6, title: 'Towns you serve', text: 'Each one links to its own page.', tag: 'Local SEO' },
]

const towns = [
  { name: 'Georgetown', top: '12%', left: '8%' },
  { name: 'Round Rock', top: '22%', left: '56%' },
  { name: 'Cedar Park', top: '40%', left: '6%' },
  { name: 'Your Realty Team', top: '38%', left: '36%', brand: true },
  { name: 'Pflugerville', top: '52%', left: '58%' },
  { name: 'Bee Cave', top: '58%', left: '14%' },
]

const steps = [
  { label: 'Day 1 to 2', image: heroAgent, chipTitle: 'Audit ready', chipText: '3 things to fix', title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.' },
  { label: 'Day 3', image: houseB, chipTitle: 'Quote', chipText: 'Website from $599 · signed', title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.' },
  { label: 'Weeks 1 to 3', image: heroAgent, chipTitle: 'Progress', chipText: 'Pages built: 6 of 9', title: 'We build it', text: 'We design, write and build your site. You approve every page.', progress: 66 },
  { label: 'Week 4', image: houseA, chipTitle: 'Live', chipText: 'New call just now', title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.' },
]

const reviews = [
  { name: 'Maria Gonzalez', role: 'Owner, Gonzalez Plumbing', quote: 'Clear price from the start and no pushy sales talk. Our calls went up in the first month.', date: '09/09/2026', photo: reviewMaria },
  { name: 'Carlos Martinez', role: 'Owner, Martinez HVAC', quote: 'Fast replies and good advice. We now show up on Google Maps when people search for us.', date: '09/15/2026', photo: reviewCarlos },
  { name: 'Amanda Brooks', role: 'Owner, Brooks Landscaping', quote: 'Good team. They explained everything in simple words and finished on time.', date: '09/02/2026', photo: reviewAmanda },
]

const faqs = [
  { q: 'How much does a real estate website cost?', a: 'Websites start at $599, one-time. The final price depends on how many pages and towns you need. You get a fixed price in writing before we start.' },
  { q: 'How long does it take?', a: 'Most sites go live within about four weeks. We check your site in the first two days, send a fixed price on day three, build over one to three weeks, then launch.' },
  { q: 'Do I own my website?', a: 'Yes. You own the website and the domain, registered in your name. Nothing is locked to us, so you can take everything with you if you ever leave.' },
  { q: 'Will my realtor website show up on Google Maps?', a: 'We set up your Google Business Profile and local SEO from the start, which is how local buyers and sellers find you. No one can promise a top spot, but most local sites start appearing in local searches within a few months.' },
  { q: 'Can the site help with real estate lead generation?', a: 'Yes. Every page has a clear call button and a free valuation or showing request, and each new lead is sent straight to your inbox.' },
  { q: 'Do I have to sign a long contract?', a: 'No. You pay once for the website. The Growth Plan is month to month, and you can stop it at any time.' },
]

export default function RealEstatePage() {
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
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white">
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
      </main>
      <Footer />
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-b-[40px] bg-[#06102e] pb-[64px] lg:rounded-b-[56px] lg:pb-[80px]">
      <div aria-hidden className="pointer-events-none absolute -left-[260px] top-[200px] h-[700px] w-[1000px] bg-[radial-gradient(closest-side,rgba(36,87,255,0.5),transparent)]" />
      <Container className="relative pt-[120px] lg:pt-[150px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)] lg:items-center lg:gap-16">
          <div data-page-reveal className="flex min-w-0 flex-col items-start">
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.1)] px-[14px] py-[8px] text-[13.5px] font-medium text-[rgba(255,255,255,0.72)]">
              <a href="/#industries" className="hover:text-white">Industries</a>
              <span aria-hidden>→</span>
              <span className="font-semibold text-white">Real Estate</span>
            </nav>
            <h1 className="mt-6 text-[40px] leading-[1.05] font-semibold tracking-[-1.6px] text-white sm:text-[54px] lg:text-[68px] lg:leading-[70px] lg:tracking-[-2.4px]">
              Real Estate Website Design &amp; Local SEO That{' '}
              <span className="re-gradient-text">Gets You More Leads</span>
            </h1>
            <p className="mt-5 max-w-[600px] text-[17px] leading-[27px] text-[rgba(255,255,255,0.78)] sm:text-[19px] sm:leading-[29px]">
              We build fast websites for real estate agents and teams and rank them on Google Maps, so more buyers and sellers reach out when they are ready to move.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <Button href="/#free-audit" className="w-full sm:w-auto">
                Free website &amp; SEO audit →
              </Button>
              <Button href="/#pricing" variant="outline" className="w-full sm:w-auto">
                See the year plan
              </Button>
            </div>
            <ul className="mt-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              <HeroChip title="Free audit" text="See what to fix. No cost." icon="chart" />
              <HeroChip title="Fixed price" text="One price, in writing." icon="tag" />
              <HeroChip title="Fast reply" text="Within 1 business day." icon="clock" />
            </ul>
          </div>

          <div data-page-reveal className="relative mx-auto w-full max-w-[470px]">
            <div className="relative h-[520px] overflow-hidden rounded-[34px] shadow-[0px_50px_90px_-40px_#000000cc] ring-8 ring-[rgba(255,255,255,0.06)] sm:h-[640px]">
              <img src={heroAgent} alt="A real estate agent handing house keys to a young couple" className="absolute inset-0 size-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-[rgba(6,16,46,0.55)]" />
            </div>
            <div className="absolute -top-2 left-[-18px] flex items-center gap-3 rounded-[20px] bg-[rgba(10,24,70,0.72)] px-[14px] py-[12px] shadow-[0px_30px_50px_0px_rgba(0,0,0,0.6)] backdrop-blur-md sm:-left-[120px] sm:top-[60px]">
              <span className="grid size-[34px] place-items-center rounded-[10px] bg-[#2457ff] text-[12px] font-bold text-white/70">1</span>
              <div>
                <p className="text-[14px] font-bold text-white">“realtor near me”</p>
                <p className="text-[12px] text-white/65">Top of Google Maps</p>
              </div>
            </div>
            <div className="absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-[26px] bg-white p-2 shadow-[0px_40px_35px_#000000b3] sm:inset-x-auto sm:-right-[44px] sm:bottom-[-20px] sm:w-[400px] sm:gap-4">
              <img src={founder} alt="Mubashir Hussain" loading="lazy" decoding="async" className="size-[120px] shrink-0 rounded-[19px] object-cover sm:h-[160px] sm:w-[150px] sm:size-auto" />
              <div className="min-w-0 pr-2">
                <p className="text-[12px] font-bold tracking-[0.84px] text-[#2457ff] uppercase">Founder &amp; CEO</p>
                <p className="mt-1 text-[20px] font-bold text-[#0b1430] sm:text-[22px]">Mubashir Hussain</p>
                <p className="mt-1 text-[14px] text-[#5a6378]">I review every real estate site myself.</p>
                <a href="/#free-audit" className="mt-3 inline-flex h-[36px] items-center gap-2 rounded-[10px] bg-[#06102e] px-[14px] text-[13.5px] font-semibold text-white">
                  Let’s talk <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function HeroChip({ title, text, icon }) {
  return (
    <li className="flex min-w-0 items-center gap-3 rounded-[16px] bg-[rgba(255,255,255,0.08)] px-[12px] py-[12px] ring-1 ring-[rgba(255,255,255,0.1)]">
      <span className="grid size-[42px] shrink-0 place-items-center rounded-[12px] bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-white">
        <Icon name={icon} className="size-[20px]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold text-[rgba(255,255,255,0.85)]">{title}</span>
        <span className="block text-[12.5px] text-[rgba(255,255,255,0.6)]">{text}</span>
      </span>
    </li>
  )
}

function Difference() {
  return (
    <section className="bg-[#f4f7ff] py-[80px] lg:py-[84px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow>The difference</Eyebrow>
          <h2 className="mt-4 max-w-[900px] text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
            Most real estate websites lose the lead.{' '}
            <span className="text-[#2457ff]">Here is why ours do not.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <DifferenceCard tone="bad" title="With a typical" subtitle="Agent website" items={typicalIssues} image={houseB} />
          <DifferenceCard tone="good" title="With a PixelXero" subtitle="Agent website" items={pixelxeroFeatures} image={houseA} />
        </div>
      </Container>
    </section>
  )
}

function DifferenceCard({ tone, title, subtitle, items, image }) {
  const isBad = tone === 'bad'
  return (
    <div data-page-reveal className="relative overflow-visible pt-10">
      <div
        className={`absolute -top-1 left-1/2 z-10 grid size-[64px] -translate-x-1/2 place-items-center rounded-full text-white shadow-[0px_0px_0px_8px_#f4f7ff,0px_20px_30px_-10px_#06102e80] ${
          isBad ? 'bg-gradient-to-b from-[#c0343a] to-[#7e1d26]' : 'bg-gradient-to-b from-[#22c55e] to-[#15803d]'
        }`}
      >
        <Icon name={isBad ? 'x' : 'check'} className="size-[26px]" />
      </div>
      <div className="relative overflow-hidden rounded-[34px] pb-10 shadow-[0px_50px_40px_#06102ee6]">
        <img loading="lazy" decoding="async" src={image} alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-30" />
        <div className={`absolute inset-0 ${isBad ? 'bg-[linear-gradient(180deg,#14090f,#2a0f18)]' : 'bg-[linear-gradient(180deg,#07123a,#0b1f66)]'} opacity-90`} />
        <div className="relative px-6 pt-20 text-center sm:px-10">
          <p className="text-[26px] font-normal text-white sm:text-[34px]">{title}</p>
          <p className="text-[26px] font-bold text-white sm:text-[34px]">{subtitle}</p>
          <p className="mt-2 font-serif text-[20px] text-white/75 italic">You’ll get this:</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {items.map((item) => (
              <li
                key={item}
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-left text-[14px] text-white/85 backdrop-blur-sm sm:text-[15.5px] ${isBad ? 'bg-[rgba(229,72,77,0.18)]' : 'bg-white/10'}`}
              >
                <span className={`grid size-[22px] shrink-0 place-items-center rounded-full ${isBad ? 'bg-[#e5484d]' : 'bg-[#22c55e]'}`}>
                  <Icon name={isBad ? 'x' : 'check'} className="size-[12px] text-white" />
                </span>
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
  return (
    <section className="bg-gradient-to-b from-[#f4f7ff] to-[#e8f3ff] py-[80px] lg:py-[84px]">
      <Container>
        <div data-page-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Pages we build</Eyebrow>
            <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
              A page for every <span className="text-[#2457ff]">service you sell.</span>
            </h2>
          </div>
          <p className="max-w-[430px] text-[17px] leading-[28px] text-[#5a6378]">
            Each service gets its own page, so Google can match it to what buyers and sellers search.
          </p>
        </div>

        <div role="tablist" aria-label="Services" className="mt-10 flex flex-wrap justify-start gap-2 lg:justify-center">
          {services.map((service, index) => (
            <button
              key={service.label}
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => setActive(index)}
              className={`flex h-[52px] items-center gap-2.5 rounded-full py-[5px] pr-[18px] pl-[5px] text-[14.5px] font-semibold shadow-[0_0_0_1px_rgba(11,26,74,0.08)] transition duration-200 ${
                index === active ? 'bg-[#0b1430] text-white' : 'bg-white text-[#5a6378] hover:text-[#0b1430]'
              }`}
            >
              <img loading="lazy" decoding="async" src={service.image} alt="" className="size-[42px] rounded-full object-cover" />
              {service.label}
            </button>
          ))}
        </div>

        <div data-page-reveal className="relative mt-8 overflow-hidden rounded-[32px] shadow-[0px_60px_90px_-50px_#06102ecc] lg:rounded-[40px]">
          <img loading="lazy" decoding="async" src={houseB} alt="" className="h-[460px] w-full object-cover sm:h-[520px] lg:h-[560px]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[rgba(6,16,46,0.7)] via-[rgba(6,16,46,0.1)] to-[rgba(6,16,46,0.35)]" />
          <div className="absolute top-5 left-5 w-[min(420px,calc(100%-40px))] rounded-[20px] bg-[rgba(255,255,255,0.93)] p-5 shadow-[0_24px_25px_#06102e8c] lg:top-12 lg:left-12 lg:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[18px] font-bold text-[#0b1430] lg:text-[20px]">{current.page} page</p>
              <span className="rounded-full bg-[#e5f7ec] px-[10px] py-[4px] text-[12px] font-bold text-[#15803d]">Live</span>
            </div>
            <div className="mt-3 h-[9px] rounded-full bg-[#e4ecff]">
              <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
            </div>
            <ul className="mt-4 space-y-2 text-[14.5px] font-semibold text-[#0b1430]">
              {['Free valuation button on top', 'Hours and service area shown', 'Clear fee before we start', 'Real reviews from your clients', 'Own page for Google to find'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="grid size-[18px] place-items-center rounded-full bg-[#22c55e]"><Icon name="check" className="size-[10px] text-white" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="absolute top-6 right-5 hidden w-[430px] rounded-[20px] bg-[rgba(255,255,255,0.94)] px-5 py-4 shadow-[0_24px_25px_#06102e8c] md:block lg:right-10">
            <p className="text-[11px] font-bold tracking-[0.88px] text-[#5a6378] uppercase">Google · realtor near me</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid size-[40px] place-items-center rounded-[10px] bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-white"><Icon name="pin" className="size-[16px]" /></span>
              <div>
                <p className="text-[17px] font-medium text-[#1a56db]">Homes for Sale in Austin | Free Valuation</p>
                <p className="text-[12px] text-[#5a6378]"><span className="text-[#f5b301]">★★★★★</span> Open now · Call</p>
              </div>
            </div>
          </div>
          <div className="absolute right-5 bottom-5 w-[min(360px,calc(100%-40px))] rounded-[20px] bg-[rgba(11,20,48,0.94)] p-5 shadow-[0_24px_25px_#06102e8c] lg:right-12 lg:bottom-12">
            <div className="flex items-center gap-3">
              <span className="size-[9px] rounded-full bg-[#22c55e]" />
              <div>
                <p className="text-[11px] font-bold tracking-[0.88px] text-white/60 uppercase">New lead</p>
                <p className="text-[15.5px] font-bold text-white">From the call button</p>
              </div>
            </div>
            <span className="mt-4 inline-flex h-[34px] items-center gap-2 rounded-[10px] bg-[#22c55e] px-[14px] text-[13px] font-bold text-white"><Icon name="phone" className="size-[14px]" /> Call now</span>
          </div>
          <div className="absolute bottom-5 left-5 hidden items-center gap-3 rounded-[20px] bg-[rgba(255,255,255,0.94)] px-4 py-3 shadow-[0_24px_25px_#06102e8c] sm:flex lg:bottom-12 lg:left-12">
            <span className="grid size-[34px] place-items-center rounded-[10px] bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-white"><Icon name="calendar" className="size-[18px]" /></span>
            <div>
              <p className="text-[11px] font-bold tracking-[0.88px] text-[#5a6378] uppercase">Service page</p>
              <p className="text-[15.5px] font-bold text-[#0b1430]">{current.page}</p>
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
  const [dx, setDx] = useState(0)          // how far the pointer has moved while dragging
  const [dragging, setDragging] = useState(false)
  const [snap, setSnap] = useState(0)      // -1 = settling one card left, +1 = one card right, 0 = resting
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
    <section className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),transparent)]" />
      <Container className="relative">
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow light>The sales year</Eyebrow>
          <h2 className="mt-4 max-w-[900px] text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-white sm:text-[40px] lg:text-[46px]">
            Home sales come in waves. <span className="re-gradient-text">Your website should too.</span>
          </h2>
          <p className="mt-4 max-w-[640px] text-[17px] leading-[28px] text-white/75">
            We change the offer on your site with the season, so you always show what people are searching for.
          </p>
        </div>

        <div data-page-reveal className="mt-14">
          <div
            ref={viewportRef}
            className={`re-viewport ${dragging ? 'is-dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <div
              ref={trackRef}
              className={`re-track ${dragging || !settling || reduced ? 'is-still' : ''}`}
              style={{ transform: `translateX(${offset}px)` }}
            >
              {rendered.map((season, position) => (
                <article key={`${position}-${season.range}`} className={`re-season ${season.tilt} relative h-[400px] w-[260px] shrink-0 overflow-hidden rounded-[30px] shadow-[0px_50px_80px_-30px_black] sm:w-[280px] lg:w-[calc((100%-72px)/4)]`}>
                  <img src={season.image} alt="" loading="lazy" decoding="async" draggable={false} className="absolute inset-0 size-full object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[rgba(6,16,46,0.25)] via-transparent to-[rgba(6,16,46,0.6)]" />
                  <span className="absolute top-4 left-4 inline-flex h-[36px] items-center rounded-full bg-[rgba(6,16,46,0.6)] px-[14px] text-[12.5px] font-bold tracking-[0.75px] text-white uppercase backdrop-blur-md">
                    {season.range}
                  </span>
                  <div className="absolute inset-x-3 bottom-3 rounded-[18px] bg-[rgba(255,255,255,0.93)] px-4 py-3.5">
                    <p className="text-[10.5px] font-extrabold tracking-[1.05px] text-[#f97316] uppercase">On your site</p>
                    <p className="mt-1 text-[16.5px] leading-[20px] font-bold text-[#0b1430]">{season.title}</p>
                    <p className="mt-1 text-[12.5px] text-[#5a6378]">{season.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div data-page-reveal className="mt-10 text-center">
          <p className="text-[22px] font-semibold text-white sm:text-[24px]">Always showing what buyers search for</p>
          <p className="mt-2 text-[15px] text-white/70">Four seasons. Four offers. One website that keeps up.</p>
        </div>
      </Container>
    </section>
  )
}

// Which side of the phone each callout sits on, and the order the lines are drawn in.
const flowOrder = [1, 2, 3, 4, 5, 6]
const flowSide = { 1: 'left', 3: 'left', 5: 'left', 2: 'right', 4: 'right', 6: 'right' }

function Anatomy() {
  const panelRef = useRef(null)
  const [flows, setFlows] = useState([])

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
        next.push({
          n,
          d: `M ${x1} ${y1} C ${x1 + dir * k} ${y1}, ${x2 - dir * k} ${y2}, ${x2} ${y2}`,
          x2,
          y2,
        })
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
        gsap.to(travel, {
          t: 1,
          duration: 2.8,
          ease: 'power1.inOut',
          repeat: -1,
          repeatDelay: 1.2,
          delay: 1.8 + index * 0.35,
          onUpdate: place,
        })
      })
    }, panel)
    return () => ctx.revert()
  }, [flows])

  return (
    <section className="bg-gradient-to-b from-[#f4f7ff] to-[#e6f4ff] py-[80px] lg:py-[96px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow>Anatomy of the page</Eyebrow>
          <h2 className="mt-4 max-w-[900px] text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
            Six parts of a real estate site <span className="text-[#2457ff]">that get the lead.</span>
          </h2>
        </div>
        <div ref={panelRef} className="relative mt-14 overflow-hidden rounded-[30px] bg-[#06102e] px-4 py-10 shadow-[0px_60px_90px_-50px_#06102ecc] sm:px-8 lg:rounded-[44px] lg:px-12 lg:py-14">
          <img src={houseA} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-50 blur-[6px]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[rgba(6,16,46,0.4)] to-[rgba(6,16,46,0.85)]" />
          <div className="relative grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px_minmax(0,1fr)] lg:items-center lg:gap-8">
            <div className="flex flex-col gap-5">
              {anatomyLeft.map((item) => <Callout key={item.n} {...item} />)}
            </div>
            <div className="mx-auto w-full max-w-[330px] rounded-[46px] border-[10px] border-[#0a0f1f] bg-white shadow-[0px_60px_45px_black] lg:max-w-none">
              <PhoneScreen />
            </div>
            <div className="flex flex-col gap-5">
              {anatomyRight.map((item) => <Callout key={item.n} {...item} />)}
            </div>
          </div>
          {/* Lines sit above the phone so each one reaches its part of the screen. Shown on desktop, where the callouts sit beside the phone. */}
          <svg aria-hidden className="anatomy-flow pointer-events-none absolute inset-0 z-10 hidden size-full overflow-visible lg:block">
            <defs>
              <linearGradient id="anatomyFlow" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#5cd3ff" />
                <stop offset="1" stopColor="#8fb0ff" />
              </linearGradient>
            </defs>
            {flows.map(({ n, d, x2, y2 }) => (
              <g key={n}>
                <path data-flow-line={n} d={d} fill="none" stroke="url(#anatomyFlow)" strokeWidth="2.5" strokeLinecap="round" />
                <circle data-flow-end={n} cx={x2} cy={y2} r="5" fill="#5cd3ff" />
                <circle data-flow-end={n} data-flow-pulse={n} r="3.5" fill="#ffffff" />
              </g>
            ))}
          </svg>
        </div>
      </Container>
    </section>
  )
}

function Callout({ n, title, text, tag }) {
  return (
    <div data-callout={n} className="flex items-start gap-3.5 rounded-[22px] bg-[rgba(255,255,255,0.12)] px-5 py-4 ring-1 ring-white/20 backdrop-blur-md">
      <span className="grid size-[36px] shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-[16px] font-bold text-white shadow-[0_0_0_5px_rgba(255,255,255,0.12)]">{n}</span>
      <div className="min-w-0">
        <p className="text-[18px] font-bold text-white">{title}</p>
        <p className="mt-1 text-[14px] leading-[20px] text-white/75">{text}</p>
        <span className="mt-3 inline-flex h-[24px] items-center rounded-full bg-[rgba(37,196,255,0.18)] px-[10px] text-[11px] font-extrabold tracking-[0.88px] text-[#7fe0ff] uppercase">{tag}</span>
      </div>
    </div>
  )
}

function PhoneScreen() {
  return (
    <div className="flex h-[650px] flex-col overflow-hidden rounded-[36px] bg-white text-[#0b1430]">
      <div data-anchor="1" className="flex h-[34px] items-center justify-center bg-[#e5484d] text-[12px] font-bold text-white">Free valuation · Call now</div>
      <div className="flex h-[56px] items-center justify-between px-4">
        <p className="text-[15px] font-bold">Your Realty Team</p>
        <span data-anchor="2" className="inline-flex h-[34px] items-center gap-1.5 rounded-[10px] bg-[#0e6bd6] px-3 text-[12.5px] font-bold text-white"><Icon name="phone" className="size-[14px]" />Call now</span>
      </div>
      <div className="relative h-[190px] shrink-0">
        <img loading="lazy" decoding="async" src={houseA} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,16,46,0.05)] via-transparent to-[rgba(6,16,46,0.9)]" />
        <div className="absolute inset-x-4 bottom-4">
          <p className="text-[20px] leading-[24px] font-bold text-white">Thinking of selling? Get a value.</p>
          <span className="mt-3 inline-flex h-[34px] items-center rounded-[9px] bg-[#f97316] px-[13px] text-[12.5px] font-bold text-white">Book a showing</span>
        </div>
      </div>
      <div data-anchor="3" className="grid grid-cols-2 gap-2 p-3">
        {['Buyers', 'Sellers', 'Listings', 'Valuations'].map((label) => (
          <div key={label} className="flex h-[48px] items-center rounded-[12px] bg-[#eef3ff] px-3 text-[13px] font-semibold">{label}</div>
        ))}
      </div>
      <div data-anchor="4" className="mx-3 flex items-center justify-between rounded-[12px] bg-gradient-to-r from-[#0e6bd6] to-[#2457ff] px-3 py-3 text-[12px] font-semibold text-white">
        New listings every week. Get alerts.
        <span className="rounded-[8px] bg-white px-2.5 py-1 text-[12px] font-bold text-[#0e6bd6]">Get alerts</span>
      </div>
      <div data-anchor="5" className="mt-3 flex flex-wrap gap-2 px-3">
        {['Licensed agents', 'Real Google reviews', 'Your brokerage'].map((badge) => (
          <span key={badge} className="rounded-full bg-[#f4f7ff] px-[11px] py-[5px] text-[11.5px] font-semibold ring-1 ring-[#0b14301a]">✓ {badge}</span>
        ))}
      </div>
      <div data-anchor="6" className="mt-3 flex flex-wrap items-center gap-1.5 px-3 text-[12px] font-bold">
        We serve:
        {['Austin', 'Round Rock', 'Cedar Park'].map((town) => (
          <span key={town} className="rounded-full bg-[#eef3ff] px-2.5 py-[4px] font-semibold text-[#0b3fd0]">{town}</span>
        ))}
      </div>
      <div className="mt-auto m-3 flex h-[46px] items-center justify-center gap-2 rounded-[14px] bg-[#16a34a] text-[14px] font-bold text-white">
        <Icon name="phone" className="size-[14px]" /> Tap to call
      </div>
    </div>
  )
}

function Towns() {
  const mapRef = useRef(null)
  const [links, setLinks] = useState({ hub: null, spokes: [] })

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
        <div data-page-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Local SEO</Eyebrow>
            <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
              A page for every <span className="text-[#2457ff]">town you serve.</span>
            </h2>
          </div>
          <p className="max-w-[520px] text-[17px] leading-[28px] text-[#5a6378]">
            People search “homes for sale in [town]”. We build a real page for each town, with its own words. No copy and paste.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,648px)_minmax(0,1fr)] lg:gap-4">
          <div ref={mapRef} data-page-reveal className="relative min-h-[560px] overflow-hidden rounded-[30px] shadow-[0px_0px_0px_1px_#0b1a4a14,0px_40px_60px_-44px_#0b1a4a99] lg:min-h-[616px]">
            <img loading="lazy" decoding="async" src={heroAgent} alt="" className="absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-[rgba(6,16,46,0.88)]" />
            {links.hub && (
              <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
                {links.spokes.map((spoke, index) => (
                  <line
                    key={spoke.name}
                    x1={spoke.x}
                    y1={spoke.y}
                    x2={links.hub.x}
                    y2={links.hub.y}
                    className="towns-link"
                    style={{ animationDelay: `${index * 0.15}s, 0s` }}
                  />
                ))}
              </svg>
            )}
            {towns.map((town) => (
              <span
                key={town.name}
                data-town={town.brand ? 'brand' : town.name}
                style={{ top: town.top, left: town.left }}
                className={`absolute inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-bold shadow-[0px_14px_14px_#06102e99] ${
                  town.brand ? 'towns-ring bg-gradient-to-b from-[#2f63ff] to-[#1f4ff0] text-white' : 'bg-white text-[#0b1430]'
                }`}
              >
                <Icon name="pin" className="size-[13px]" />
                {town.name}
              </span>
            ))}
            <div className="absolute inset-x-6 bottom-6">
              <span className="inline-flex h-[26px] items-center rounded-full bg-[rgba(255,255,255,0.18)] px-3 font-mono text-[12.5px] font-bold text-white">Local SEO</span>
              <p className="mt-3 text-[30px] leading-[36px] font-semibold tracking-[-0.7px] text-white lg:text-[36px]">Your towns, on the map</p>
              <p className="mt-2 text-[14.5px] text-white/85">Every town you serve gets its own page and shows up in local search.</p>
            </div>
          </div>

          <div className="grid gap-4">
            <div data-page-reveal className="rounded-[30px] bg-white p-6 shadow-[0px_0px_0px_1px_#0b1a4a14,0px_40px_60px_-44px_#0b1a4a99]">
              <p className="text-[11px] font-bold tracking-[0.88px] text-[#5a6378] uppercase">Google Maps · realtor near me</p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3 rounded-[14px] bg-[#e4ecff] px-3 py-3 ring-1 ring-[#2457ff]">
                  <span className="grid size-[32px] place-items-center rounded-full bg-[#2457ff] text-[13px] font-bold text-white">1</span>
                  <div>
                    <p className="text-[14.5px] font-bold text-[#0b1430]">Your Realty Team</p>
                    <p className="text-[12px] text-[#5a6378]">★ Open now · Call</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[14px] bg-[#f4f7ff] px-3 py-3 opacity-70">
                  <span className="grid size-[32px] place-items-center rounded-full bg-[#c5ccdb] text-[13px] font-bold text-white">2</span>
                  <div>
                    <p className="text-[14.5px] font-bold text-[#0b1430]">Another Realty Co.</p>
                    <p className="text-[12px] text-[#5a6378]">★ 4.2</p>
                  </div>
                </div>
              </div>
              <p className="mt-6 text-[26px] font-semibold tracking-[-0.5px] text-[#0b1430]">Be the first call</p>
              <p className="mt-1 text-[14.5px] text-[#5a6378]">We set up your Google profile so you show up near the top.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div data-page-reveal className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#2457ff] via-[#1b3fd0] to-[#0b1a4a] p-6 shadow-[0px_0px_0px_1px_#0b1a4a14,0px_40px_60px_-44px_#0b1a4a99]">
                <div className="rounded-[20px] bg-white/95 p-4">
                  <p className="text-[11px] font-bold tracking-[0.88px] text-[#5a6378] uppercase">Pages</p>
                  <p className="mt-1 text-[15.5px] font-bold text-[#0b1430]">4 services × 6 towns</p>
                  <div className="mt-3 h-[7px] rounded-full bg-[#e4ecff]"><div className="h-full w-[85%] rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" /></div>
                </div>
                <p className="mt-24 text-[24px] leading-[28px] font-semibold tracking-[-0.4px] text-white">Own words for every town</p>
              </div>
              <div data-page-reveal className="rounded-[30px] bg-white p-6 shadow-[0px_0px_0px_1px_#0b1a4a14,0px_40px_60px_-44px_#0b1a4a99]">
                <p className="text-[20px] font-semibold text-[#0b1430]">Real URLs</p>
                <ul className="mt-4 space-y-3 font-mono text-[12px] text-[#0b1430]">
                  {[
                    ['/homes-for-sale/', 'austin'],
                    ['/sell-your-home/', 'round-rock'],
                    ['/new-listings/', 'cedar-park'],
                    ['/relocation/', 'georgetown'],
                  ].map(([path, town]) => (
                    <li key={path} className="flex items-center justify-between rounded-[12px] bg-[#f4f7ff] px-3 py-3">
                      <span>{path}<strong className="text-[#2457ff]">{town}</strong></span>
                      <Icon name="check" className="size-[12px] text-[#22c55e]" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Steps() {
  const sectionRef = useRef(null)

  // The line draws across, each numbered circle pops in as the line reaches it, then the photos, labels and text fade up.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true } })
        .fromTo('[data-step-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' })
        .fromTo('[data-step-circle]', { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.35 }, 0.25)
        .fromTo('[data-step-card]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.35 }, 0.7)
        .fromTo('[data-step-text]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.35 }, 1.0)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <div aria-hidden className="pointer-events-none absolute -top-32 left-[-120px] size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),transparent)]" />
      <Container className="relative">
        <div data-page-reveal className="flex flex-col items-center text-center">
          <Eyebrow light>How it works</Eyebrow>
          <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-white sm:text-[40px] lg:text-[46px]">
            Four steps. <span className="re-gradient-text">You stay on the job.</span>
          </h2>
        </div>

        <div className="relative mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="pointer-events-none absolute top-[27px] left-[12.5%] right-[12.5%] hidden h-[3px] lg:block">
            <div data-step-line className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff] shadow-[0_0_14px_rgba(37,196,255,0.55)]" />
          </div>

          {steps.map((step, index) => (
            <div key={step.title} className="relative flex flex-col">
              <span
                data-step-circle
                className="relative z-10 mx-auto grid size-[56px] place-items-center rounded-full bg-gradient-to-b from-[#4f7bff] to-[#1d46e0] text-[20px] font-bold text-white shadow-[0_0_0_6px_rgba(36,87,255,0.2),0_0_24px_rgba(36,87,255,0.6)]"
              >
                {index + 1}
              </span>

              <div data-step-card className="relative mt-8 h-[520px] overflow-hidden rounded-[28px] ring-1 ring-white/15 shadow-[0px_40px_60px_-40px_black]">
                <img src={step.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[rgba(6,16,46,0.15)] via-transparent to-[rgba(6,16,46,0.92)]" />

                <span className="absolute top-4 left-4 inline-flex h-[34px] items-center rounded-full bg-[rgba(6,16,46,0.6)] px-[14px] text-[12.5px] font-bold tracking-[0.75px] text-white uppercase backdrop-blur-md">
                  {step.label}
                </span>

                <div className="absolute inset-x-3 top-[64px] rounded-[16px] bg-white/95 px-4 py-3 shadow-[0_18px_30px_-16px_black]">
                  <div className="flex items-center gap-2.5">
                    {index === 1 ? (
                      <span className="grid size-[18px] shrink-0 place-items-center rounded-[5px] bg-[#22c55e]">
                        <Icon name="check" className="size-[11px] text-white" />
                      </span>
                    ) : (
                      !step.progress && <span className="size-[9px] shrink-0 rounded-full bg-[#22c55e]" />
                    )}
                    <div className="min-w-0 text-left">
                      <p className="text-[10px] font-bold tracking-[0.9px] text-[#5a6378] uppercase">{step.chipTitle}</p>
                      <p className="text-[14.5px] font-bold text-[#0b1430]">{step.chipText}</p>
                    </div>
                  </div>
                  {step.progress && (
                    <div className="mt-2.5 h-[7px] rounded-full bg-[#e4ecff]">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" style={{ width: `${step.progress}%` }} />
                    </div>
                  )}
                </div>

                <div className="absolute inset-x-5 bottom-6 text-left">
                  <h3 data-step-text className="text-[24px] font-semibold tracking-[-0.4px] text-white">{step.title}</h3>
                  <p data-step-text className="mt-2 text-[14.5px] leading-[21px] text-white/80">{step.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div data-page-reveal className="mt-16 flex justify-center">
          <span className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-white/10 px-[22px] text-[15px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-md">
            <Icon name="clock" className="size-[20px] text-[#2457ff]" />
            About 2 hours of your time in total
          </span>
        </div>
      </Container>
    </section>
  )
}

function Reviews() {
  const [index, setIndex] = useState(1)
  const count = reviews.length
  const prev = reviews[(index - 1 + count) % count]
  const current = reviews[index]
  const next = reviews[(index + 1) % count]
  const move = (direction) => setIndex((value) => (value + direction + count) % count)

  return (
    <section className="bg-[#f4f6fb] py-[80px] lg:py-[96px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-center text-center">
          <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-white px-[14px] text-[13px] font-semibold text-[#2457ff] shadow-[0_0_0_1px_rgba(36,87,255,0.16)]">
            <span className="size-[6px] rounded-full bg-[#2457ff]" /> Reviews
          </span>
          <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
            Local business owners <span className="text-[#2457ff]">love working with us.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-[28px] text-[#5a6378]">
            See what our clients say about their experience <br className="hidden sm:block" />and the results they got.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <RatingBadge rating="5.0" label="on Google" stars="★★★★★" starColor="text-[#fbbc04]" />
            <RatingBadge rating="4.9" label="on Trustpilot" stars="★★★★★" starColor="text-[#00b67a]" />
          </div>
        </div>

        <div data-page-reveal className="mt-14 flex items-center justify-center gap-4">
          <button type="button" onClick={() => move(-1)} aria-label="Previous review" className="hidden size-[40px] shrink-0 place-items-center rounded-[10px] bg-[#0b1a4a] text-white shadow-[0_14px_12px_#06102e99] transition hover:scale-105 md:grid">
            <Icon name="arrowLeft" className="size-[18px]" />
          </button>
          <div className="hidden w-[300px] shrink-0 md:block">
            <ReviewCard review={prev} compact />
          </div>
          <article className="relative h-[520px] w-full max-w-[420px] overflow-hidden rounded-[28px] shadow-[0px_50px_80px_-40px_#0b1a4acc]">
            <img loading="lazy" decoding="async" key={current.name} src={current.photo} alt={current.name} className="absolute inset-0 size-full object-cover transition-opacity duration-500" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[rgba(6,16,46,0.1)] via-transparent to-[rgba(6,16,46,0.95)]" />
            <span className="absolute top-5 right-5 grid size-[40px] place-items-center rounded-[11px] bg-white"><GoogleG /></span>
            <div className="absolute top-5 left-6">
              <p className="text-[19px] font-semibold text-white">{current.name}</p>
              <p className="text-[12.5px] text-white/75">{current.role}</p>
            </div>
            <div className="absolute inset-x-6 bottom-6">
              <p className="text-[18px] leading-[26px] text-white">“{current.quote}”</p>
              <div className="mt-4 flex items-center justify-between text-[13px] text-white/75">
                <span className="text-[#fbbc04]">★★★★★</span>
                <span>{current.date}</span>
              </div>
            </div>
          </article>
          <div className="hidden w-[300px] shrink-0 md:block">
            <ReviewCard review={next} compact />
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next review" className="hidden size-[40px] shrink-0 place-items-center rounded-[10px] bg-[#2457ff] text-white shadow-[0_14px_12px_#06102e99] transition hover:scale-105 md:grid">
            <Icon name="arrowRight" className="size-[18px]" />
          </button>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3 md:hidden">
          <button type="button" onClick={() => move(-1)} aria-label="Previous review" className="grid size-[40px] place-items-center rounded-[10px] bg-[#0b1a4a] text-white"><Icon name="arrowLeft" className="size-[18px]" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next review" className="grid size-[40px] place-items-center rounded-[10px] bg-[#2457ff] text-white"><Icon name="arrowRight" className="size-[18px]" /></button>
        </div>

        <div data-page-reveal className="mt-12 flex justify-center">
          <Button href="/#free-audit">Get a free audit</Button>
        </div>
      </Container>
    </section>
  )
}

function ReviewCard({ review, compact = false }) {
  return (
    <article className="flex h-[258px] flex-col rounded-[20px] bg-[#fafbfd] p-[18px] shadow-[0px_20px_20px_#0b1a4a73]">
      <div className="flex items-center gap-2.5">
        <img loading="lazy" decoding="async" src={review.photo} alt="" className="size-[36px] rounded-[18px] object-cover" />
        <div>
          <p className="text-[14px] font-bold text-[#0b1430]">{review.name}</p>
          <p className="text-[11.5px] text-[#5a6378]">{review.role}</p>
        </div>
      </div>
      <p className={`mt-4 flex-1 text-[13.5px] leading-[21px] text-[#4a5268] ${compact ? '' : ''}`}>“{review.quote}”</p>
      <div className="flex items-center justify-between text-[12px] text-[#9aa2b4]">
        <span className="tracking-[2px] text-[#3dbe8b]">★★★★★</span>
        <span>{review.date}</span>
      </div>
    </article>
  )
}

function RatingBadge({ rating, label, stars, starColor }) {
  return (
    <div className="flex items-center gap-3.5 rounded-[18px] bg-white px-5 py-4 shadow-[0px_14px_15px_#0b1a4a66]">
      <span className="grid size-[34px] place-items-center rounded-full bg-[#f4f7ff] text-[17px] font-bold text-[#2457ff]">{rating === '5.0' ? 'G' : 'T'}</span>
      <div>
        <p className="flex items-center gap-2 text-[22px] font-bold text-[#06102e]">
          {rating}
          <span className={`text-[13px] tracking-[2px] ${starColor}`}>{stars}</span>
        </p>
        <p className="text-[13px] font-medium text-[#5a6378]">{label}</p>
      </div>
    </div>
  )
}

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="size-[22px]" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z" />
      <path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
    </svg>
  )
}

function Pricing() {
  return (
    <section className="bg-[#f4f6fb] py-[80px] lg:py-[96px]">
      <Container>
        <div data-page-reveal className="flex flex-col items-center text-center">
          <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-white px-[14px] text-[13px] font-semibold text-[#2457ff] shadow-[0_0_0_1px_rgba(36,87,255,0.16)]">
            <span className="size-[6px] rounded-full bg-[#2457ff]" /> Pricing
          </span>
          <h2 className="mt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-[#0b1430] sm:text-[40px] lg:text-[46px]">
            Simple pricing. <span className="text-[#2457ff]">No long contracts.</span>
          </h2>
          <p className="mt-4 max-w-[560px] text-[17px] leading-[28px] text-[#5a6378]">
            Pay once for your website and it is yours. Add the Growth Plan when you are ready.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1000px] gap-6 md:grid-cols-2">
          <div data-page-reveal className="relative flex flex-col rounded-[28px] bg-gradient-to-b from-[#16297a] to-[#0a1446] p-7 text-white shadow-[0_50px_70px_-40px_#06102e99] sm:p-9">
            <div className="flex items-center justify-between">
              <p className="text-[22px] font-semibold">Website</p>
              <span className="rounded-full bg-[#2457ff] px-3 py-1 text-[12px] font-bold">Most popular</span>
            </div>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="text-[14px] text-white/70">from</span>
              <span className="text-[56px] leading-none font-bold tracking-[-2px]">$599</span>
              <span className="text-[14px] text-white/70">one-time</span>
            </p>
            <p className="mt-5 text-[15px] leading-[24px] text-white/75">A custom website on your own domain. Domain and hosting free for the first year.</p>
            <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-[15px]">
              {['A page for every service and town', 'Custom, mobile-first design', 'All copywriting included', 'SEO set up from day one', 'Leads sent straight to your inbox'].map((item) => (
                <PriceItem key={item} text={item} />
              ))}
            </ul>
            <Button href="/#free-audit" variant="light" className="mt-8 w-full">Get my website</Button>
          </div>

          <div data-page-reveal className="relative flex flex-col rounded-[28px] bg-[#e8efff] p-7 text-[#0b1430] sm:p-9">
            <div className="flex items-center justify-between">
              <p className="text-[22px] font-semibold">Growth Plan</p>
              <span className="rounded-full bg-white px-3 py-1 text-[12px] font-bold text-[#5a6378]">Optional</span>
            </div>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="text-[56px] leading-none font-bold tracking-[-2px]">$199</span>
              <span className="text-[14px] text-[#5a6378]">/ month</span>
            </p>
            <p className="mt-5 text-[15px] leading-[24px] text-[#4a5268]">Everything that brings in more calls, once your site is live. First month free with a new website.</p>
            <ul className="mt-6 space-y-3 border-t border-[#0b1a4a1a] pt-6 text-[15px]">
              {['Google Business Profile and reviews', 'Local SEO in every town you serve', 'AI search optimization', 'Landing pages when you need them', 'Care, backups and a monthly report'].map((item) => (
                <PriceItem key={item} text={item} dark />
              ))}
            </ul>
            <Button href="/#free-audit" className="mt-8 w-full">Start growing</Button>
          </div>
        </div>

        <ul data-page-reveal className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-[#5a6378]">
          {['You own your website', 'No setup fees', 'Stop the monthly plan anytime'].map((item) => (
            <li key={item} className="flex items-center gap-2"><Icon name="check" className="size-[13px] text-[#22c55e]" />{item}</li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function PriceItem({ text, dark = false }) {
  return (
    <li className="flex items-center gap-3">
      <Icon name="check" className={`size-[14px] shrink-0 ${dark ? 'text-[#2457ff]' : 'text-[#7fe0ff]'}`} />
      {text}
    </li>
  )
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="bg-[#eef3ff] py-[80px] lg:py-[96px]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div data-page-reveal className="flex min-w-0 flex-col items-start">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-[38px] leading-[1.05] font-semibold tracking-[-1.4px] text-[#0b1430] sm:text-[46px]">
              Questions owners <span className="text-[#2457ff]">ask us.</span>
            </h2>
            <p className="mt-4 text-[17px] text-[#5a6378]">Straight answers, no jargon.</p>
            <div className="mt-8 w-full max-w-[400px] rounded-[20px] bg-white p-6 shadow-[0px_20px_40px_-20px_#0b1a4a59]">
              <p className="text-[18px] font-semibold text-[#0b1430]">Still have a question?</p>
              <p className="mt-1 text-[13.5px] text-[#5a6378]">Talk to the team, not a sales rep.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a href="https://wa.me/" className="flex h-[46px] items-center justify-center gap-2 rounded-[12px] bg-[#f4f7ff] text-[14px] font-semibold text-[#0b1430]">
                  <Icon name="whatsapp" className="size-[16px] text-[#25d366]" /> WhatsApp us
                </a>
                <a href="mailto:hello@pixelxero.com" className="flex h-[46px] items-center justify-center gap-2 rounded-[12px] bg-[#f4f7ff] text-[14px] font-semibold text-[#0b1430]">
                  <Icon name="mail" className="size-[16px]" /> Email us
                </a>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            {faqs.map((item, index) => {
              const open = openIndex === index
              return (
                <div key={item.q} data-page-reveal className="rounded-[20px] bg-white px-5 py-4 shadow-[0px_20px_30px_-18px_#0b1a4a80] sm:px-6">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 py-2 text-left text-[16px] font-semibold text-[#0b1430] sm:text-[17px]"
                  >
                    {item.q}
                    <span className={`grid size-[36px] shrink-0 place-items-center rounded-full bg-[#eef3ff] text-[#2457ff] transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
                      <Icon name="plus" className="size-[16px]" />
                    </span>
                  </button>
                  {open && <p className="pt-2 pb-2 pr-12 text-[15px] leading-[24px] text-[#5a6378]">{item.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

function Audit() {
  const [lead, setLead] = useState({ name: '', business: '', website: '', phone: '', email: '', need: '', details: '' })
  const [sent, setSent] = useState(false)
  const update = (field) => (event) => setLead((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    await submitLead({ ...lead, industry: 'real-estate' })
    setSent(true)
  }

  return (
    <section id="free-audit" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <img loading="lazy" decoding="async" src={heroAgent} alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-25" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#06102e] via-[rgba(6,16,46,0.85)] to-[rgba(6,16,46,0.6)]" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16">
          <div data-page-reveal className="min-w-0">
            <Eyebrow light>Free website &amp; SEO audit</Eyebrow>
            <h2 className="mt-4 text-[38px] leading-[1.06] font-semibold tracking-[-1.4px] text-white sm:text-[48px] lg:text-[52px]">
              Let us look at your website. <span className="text-[#8fb0ff]">It is free.</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-[17.5px] leading-[28.8px] text-white/80">
              Tell us about your real estate business. We check your website, your Google listing and your competitors. Then we show you what to fix.
            </p>
            <ul className="mt-8 space-y-3">
              <ContactRow icon="mail" label="Email us" value="hello@pixelxero.com" />
              <ContactRow icon="whatsapp" label="WhatsApp" value="(555) 123-4567" />
              <ContactRow icon="pin" label="Our office" value="1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA" />
              <li className="flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3">
                <img loading="lazy" decoding="async" src={founder} alt="Mubashir Hussain" className="size-[48px] shrink-0 rounded-[14px] object-cover" />
                <div>
                  <p className="text-[16.5px] font-semibold text-white">Mubashir reads every request</p>
                  <p className="text-[12.5px] text-white/60">Founder &amp; CEO, PixelXero</p>
                </div>
              </li>
            </ul>
          </div>

          <form data-page-reveal onSubmit={handleSubmit} className="min-w-0 rounded-[30px] bg-white p-6 shadow-[0px_0px_0px_8px_rgba(255,255,255,0.08),0px_60px_100px_-40px_#000000cc] sm:p-9">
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
                  <FormField label="Business name" name="business" value={lead.business} onChange={update('business')} placeholder="Bluebonnet Realty Team" />
                  <FormField label="Website" name="website" value={lead.website} onChange={update('website')} placeholder="bluebonnetrealty.com" inputMode="url" required />
                  <FormField label="Phone / WhatsApp" name="phone" type="tel" value={lead.phone} onChange={update('phone')} placeholder="(555) 123-4567" autoComplete="tel" inputMode="tel" />
                </div>
                <div className="mt-3 grid gap-3">
                  <FormField label="Email" name="email" type="email" value={lead.email} onChange={update('email')} placeholder="sarah@bluebonnetrealty.com" autoComplete="email" required />
                  <FormField label="What do you need?" name="need" value={lead.need} onChange={update('need')} placeholder="A new website and more leads" />
                  <FormField label="Anything else? (optional)" name="details" value={lead.details} onChange={update('details')} placeholder="Tell us about your services and the towns you cover" multiline />
                </div>
                <Button type="submit" className="mt-6 w-full">Send my free audit request</Button>
                <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-[#5a6378]">
                  <span className="flex items-center gap-2"><Icon name="check" className="size-[13px] text-[#22c55e]" />Reply in 1 business day</span>
                  <span className="flex items-center gap-2"><Icon name="check" className="size-[13px] text-[#22c55e]" />Your info stays private</span>
                </div>
              </>
            )}
          </form>
        </div>
      </Container>
    </section>
  )
}

function ContactRow({ icon, label, value }) {
  return (
    <li className="flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3">
      <span className="grid size-[48px] shrink-0 place-items-center rounded-[12px] bg-white text-[#2457ff]">
        <Icon name={icon} className="size-[22px]" />
      </span>
      <div className="min-w-0">
        <p className="text-[12.5px] text-white/60">{label}</p>
        <p className="text-[16.5px] font-semibold break-words text-white">{value}</p>
      </div>
    </li>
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

function Arrow() {
  return <Icon name="arrowRight" className="size-[13px]" />
}

// Simple line icons drawn to match the Figma set. Stroke colour follows `currentColor`.
function Icon({ name, className = '' }) {
  const paths = {
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    x: <path d="M6 6l12 12M18 6L6 18" />,
    plus: <path d="M12 5v14M5 12h14" />,
    arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
    arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
    chart: <path d="M5 19V9M12 19V5M19 19v-7" />,
    tag: <path d="M3 12V4h8l10 10-8 8L3 12zM7.5 8h.01" />,
    clock: <path d="M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    pin: <path d="M12 21s-7-6.2-7-11.5a7 7 0 1114 0C19 14.8 12 21 12 21zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
    mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
    calendar: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />,
    whatsapp: <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  )
}
