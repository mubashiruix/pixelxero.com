
import { useState, useRef, useLayoutEffect } from 'react'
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
import IndustryGrid from '../../components/site/IndustryGrid.jsx'
import { serviceFaqs } from '../../components/site/serviceFaqs.js'
import imgLocalSeo from '../../assets/images/figma/418f8.webp'
import TownsSection from '../../components/site/TownsSection.jsx'
import houseBrick from '../../assets/images/industries/roofing/house-brick.webp'
import imgPlumbing from '../../assets/images/industries/grid/plumbing.webp'
import imgRoofing from '../../assets/images/industries/grid/roofing.webp'
import imgHvac from '../../assets/images/industries/grid/hvac.webp'
import '../../components/site/towns.css'

const places = [
  {
    title: 'Google Maps',
    text: 'The map pack is where most local calls start. We set up your profile and build the signals Google trusts.',
  },
  {
    title: 'Google Search',
    text: 'Service pages and town pages written for real searches, so each one can rank on its own.',
  },
  {
    title: 'AI answers',
    text: 'More people ask AI for local picks. We write your site so these tools can read it and name you.',
  },
]

const profileItems = [
  { title: 'Right main category', text: 'Google knows exactly what you do.' },
  { title: 'Services and areas', text: 'Every service and town, listed clearly.' },
  { title: 'Hours and holiday hours', text: 'Always correct, always open when it says.' },
  { title: 'Photos of your work', text: 'Real jobs, real team, added regularly.' },
  { title: 'Review link and replies', text: 'Easy to ask, quick to answer.' },
  { title: 'Posts and offers', text: 'Fresh updates so the profile stays alive.' },
  { title: 'Questions answered', text: 'The common ones, answered before they ask.' },
  { title: 'Links that track calls', text: 'See what the profile brings you.' },
]

const monthly = [
  { title: 'Plain monthly report', text: 'Calls, map position and what we did. No jargon.' },
  { title: 'Map ranking checks', text: 'Where you show in the towns you serve.' },
  { title: 'Business Profile updates', text: 'Fresh photos, posts and hours kept current.' },
  { title: 'Review requests', text: 'A simple way to ask happy customers for a review.' },
  { title: 'Listings kept clean', text: 'Same name, address and phone everywhere.' },
  { title: 'Fixes and next steps', text: 'One clear list of what we do next.' },
]

const auditCopy = {
  title: 'Find out where you are missing local calls.',
  text: 'Send us your Google listing and your website. We check your map position and search visibility, then send you a clear plan.',
  checks: [
    'Your current spot on Google Maps in the towns you serve',
    'What your top 3 competitors do better on their profile',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

const heroIcons = {
  chart: <path d="M3 21h18M6 17v-5M11 17V7M16 17v-8" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  tag: <><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
}

function HeroIcon({ name, className = 'size-[18px]' }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {heroIcons[name]}
    </svg>
  )
}

function MapPin({ label, className, active = false }) {
  return (
    <span
      data-hero="chip"
      data-hero-pin={active ? 'brand' : label}
      className={`absolute flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1.5 text-[11px] font-semibold whitespace-nowrap shadow-[0_10px_24px_-10px_rgba(0,0,0,0.55)] sm:text-[12.5px] ${
        active ? 'bg-[#2457ff] text-white' : 'bg-white text-[#0b1430]'
      } ${className}`}
    >
      <span aria-hidden className={`flex size-[18px] items-center justify-center rounded-full ${active ? 'bg-white/25' : 'bg-[#e8edf7]'}`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-[11px]">
          <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
        </svg>
      </span>
      {label}
    </span>
  )
}

const mapRows = [
  { rank: '1', name: 'Your Business', detail: 'Open now · Call · Directions', active: true },
  { rank: '2', name: 'Another Plumber', detail: 'Open 24 hours', active: false },
  { rank: '3', name: 'Third Plumber', detail: 'Closed', active: false },
]

function HeroAside() {
  const photoRef = useRef(null)
  const [links, setLinks] = useState({ hub: null, spokes: [] })

  // Dashed lines from each competitor pin to the blue Your Business pin,
  // same style as the towns section. Measured inside the photo so the
  // lines follow the pins at every width.
  useLayoutEffect(() => {
    const photo = photoRef.current
    if (!photo) return undefined
    const measure = () => {
      const base = photo.getBoundingClientRect()
      const hub = photo.querySelector('[data-hero-pin="brand"]')
      if (!hub) return
      const h = hub.getBoundingClientRect()
      const spokes = [...photo.querySelectorAll('[data-hero-pin]:not([data-hero-pin="brand"])')].map((el) => {
        const r = el.getBoundingClientRect()
        return { name: el.dataset.heroPin, x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top }
      })
      setLinks({ hub: { x: h.left + h.width / 2 - base.left, y: h.top + h.height / 2 - base.top }, spokes })
    }
    measure()
    const settle = setTimeout(measure, 1100)
    const observer = new ResizeObserver(measure)
    observer.observe(photo)
    return () => {
      clearTimeout(settle)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="relative h-[520px] sm:h-[560px] lg:h-[640px]">
      <figure ref={photoRef} data-hero="photo" className="absolute top-0 right-0 h-[350px] w-[90%] overflow-hidden rounded-[24px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:h-[420px] lg:h-[475px] lg:w-[84%] lg:rounded-[28px]">
        <img
          src={imgLocalSeo}
          alt="Aerial view of a neighbourhood of houses, the area a local business serves"
          width="1000"
          height="667"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="towns-img block size-full object-cover"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e]/45 via-transparent to-transparent" />
        {links.hub && (
          <svg aria-hidden className="pointer-events-none absolute inset-0 hidden size-full overflow-visible sm:block">
            {links.spokes.map((spoke, index) => (
              <line key={spoke.name} x1={spoke.x} y1={spoke.y} x2={links.hub.x} y2={links.hub.y} className="towns-link" style={{ animationDelay: `${index * 0.15}s, 0s` }} />
            ))}
          </svg>
        )}
        <MapPin label="Plumber Pro" className="ls-float top-[6%] left-[5%]" />
        <MapPin label="Quick Drain" className="ls-float-slow top-[13%] right-[4%]" />
        <MapPin label="Your Business" active className="ls-hub top-[29%] left-[36%]" />
        <MapPin label="City Plumbing" className="ls-float-slow top-[45%] right-[5%]" />
      </figure>

      <div className="absolute top-[205px] left-0 w-[84%] max-w-[440px] rounded-[20px] bg-white p-4 text-[#0b1430] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.65)] sm:top-[255px] sm:p-5 lg:top-[262px] lg:w-[68%]">
        <p className="text-[10.5px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">Google Maps · Plumber near me</p>
        <ul className="pt-2">
          {mapRows.map((row) => (
            <li key={row.rank} className={`flex items-center gap-3 rounded-[12px] px-2 py-2.5 ${row.active ? 'bg-[#eef3ff]' : ''}`}>
              <span
                aria-hidden
                className={`flex size-[28px] shrink-0 items-center justify-center rounded-[8px] text-[13px] font-bold ${
                  row.active ? 'bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-white' : 'bg-[#eef1f7] text-[#5a6378]'
                }`}
              >
                {row.rank}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[15px] leading-[19px] font-bold">{row.name}</span>
                <span className="text-[12.5px] leading-[17px] text-[#5a6378]">{row.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div data-hero="chip" className="ls-float absolute top-[345px] right-0 flex items-center gap-2.5 rounded-[14px] border border-white/10 bg-[#0a1846]/90 px-3.5 py-2.5 shadow-[0_24px_40px_0_rgba(0,0,0,0.5)] backdrop-blur-md sm:top-[405px] lg:top-[402px] lg:right-[3%]">
        <span aria-hidden className="flex size-[30px] shrink-0 items-center justify-center rounded-[9px] bg-[#22c55e] text-white">
          <HeroIcon name="phone" className="size-[16px]" />
        </span>
        <span className="flex flex-col">
          <span className="text-[13.5px] leading-[17px] font-semibold text-white">New call</span>
          <span className="text-[11px] leading-[15px] text-white/65">From Google Maps</span>
        </span>
      </div>

      <div data-hero="chip" className="ls-float-slow absolute bottom-0 left-[6%] flex items-center gap-2.5 rounded-[14px] border border-white/10 bg-[#0a1846]/90 px-3.5 py-2.5 shadow-[0_24px_40px_0_rgba(0,0,0,0.5)] backdrop-blur-md lg:left-[20%]">
        <span aria-hidden className="flex size-[30px] shrink-0 items-center justify-center rounded-[9px] bg-[#2457ff] text-[13px] font-bold text-white">✓</span>
        <span className="flex flex-col">
          <span className="text-[13.5px] leading-[17px] font-semibold text-white">Business Profile</span>
          <span className="text-[11px] leading-[15px] text-white/65">Fully set up</span>
        </span>
      </div>
    </div>
  )
}


function ProfileCard() {
  return (
    <div className="gbp-card overflow-hidden rounded-[24px] bg-white text-[#0b1430] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.75)]">
      <div className="h-[168px] overflow-hidden sm:h-[190px]">
        <img src={imgPlumbing} alt="A plumber at work, the cover photo on your Google profile" width="1000" height="667" loading="lazy" decoding="async" className="gbp-photo block size-full object-cover" />
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-[24px] leading-[28px] font-bold">Your Business</p>
        <p className="pt-1 text-[14px] text-[#5a6378]">Plumber · Open now</p>
        <div data-stagger className="grid grid-cols-4 gap-2 pt-4">
          {['Call', 'Directions', 'Website', 'Save'].map((label) => (
            <span key={label} className="gbp-btn rounded-full bg-[#eef3ff] px-1 py-2.5 text-center text-[12.5px] font-semibold text-[#2457ff] sm:text-[13.5px]">
              {label}
            </span>
          ))}
        </div>
        <p className="pt-5 text-[14px] leading-[22px] text-[#475069]">
          Mon–Fri 8am–6pm · Sat 9am–2pm
          <br />
          Serving Your Town and nearby
        </p>
        <div data-stagger className="grid grid-cols-3 gap-2 pt-4">
          {[
            [imgRoofing, 'Roofing work photo on your Google profile'],
            [imgHvac, 'Heating and cooling work photo on your Google profile'],
            [imgPlumbing, 'Plumbing work photo on your Google profile'],
          ].map(([src, alt]) => (
            <span key={alt} className="block h-[64px] overflow-hidden rounded-[12px] sm:h-[72px]">
              <img src={src} alt={alt} width="1000" height="667" loading="lazy" decoding="async" className="gbp-thumb block size-full object-cover" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function LocalSeoPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={
          <>
            <a href="/services" className="hover:text-white">Services</a>
            <span aria-hidden>→</span>
            <span className="font-semibold text-white">Local SEO & AI Search</span>
          </>
        }
        title="Local SEO That Puts You"
        accent="On Google Maps and AI Answers"
        text="When someone searches “plumber near me”, we make sure your business shows up, looks trusted and gets the call. Google Maps, Google Search and AI answers."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See how it works', href: '#how' }}
        secondaryVariant="dark"
        aside={<HeroAside />}
        leftClassName="lg:h-[640px] lg:justify-center"
      >
        <ul data-stagger className="grid w-full grid-cols-1 gap-3 pt-8 min-[560px]:grid-cols-3">
          {[
            ['chart', 'From $599', 'One-time, fixed price.'],
            ['clock', 'Live in 4 weeks', 'About 2 hours of your time.'],
            ['tag', 'You own it', 'Site and domain, in your name.'],
          ].map(([icon, title, text]) => (
            <li key={title} className="flex items-center gap-3 rounded-[14px] border border-white/[0.06] bg-white/[0.06] px-3.5 py-3.5 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]">
              <span aria-hidden className="flex size-[40px] shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#4f7bff] to-[#2457ff] text-white">
                <HeroIcon name={icon} className="size-[20px]" />
              </span>
              <span className="flex flex-col">
                <span className="text-[15px] font-semibold">{title}</span>
                <span className="text-[12.5px] leading-[17px] text-white/60">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </PageHero>

      <section data-page-reveal className="bg-gradient-to-b from-[#e8efff] via-[#f4f7ff] to-white py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Where customers find you</Eyebrow>
            <SectionTitle className="pt-4">
              Three places people look. <span className="plc-shimmer">We cover all three.</span>
            </SectionTitle>
            <p className="max-w-[760px] pt-4 text-[17px] leading-[27px] text-[#5a6378]">
              One search can show your business in a map, a result list and an AI answer. Each needs different work.
            </p>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
            <li className="plc-card overflow-hidden rounded-[26px] bg-white p-3 pb-0 shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_24px_44px_-34px_rgba(11,26,74,0.35)]">
              <div className="relative h-[238px] overflow-hidden rounded-[20px]">
                <img src={imgLocalSeo} alt="Aerial view of houses in the area you serve" width="1000" height="667" loading="lazy" decoding="async" className="plc-img block size-full object-cover" />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.8px] text-[#2457ff] uppercase shadow">Google Maps</span>
                <div className="plc-inner absolute right-3 bottom-3 left-3 rounded-[16px] bg-white p-3.5 shadow-[0_18px_36px_-18px_rgba(6,16,46,0.55)]">
                  <div className="flex items-center gap-2.5 rounded-[10px] bg-[#eef3ff] px-2.5 py-2">
                    <span className="flex size-[24px] shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[12px] font-bold text-white">1</span>
                    <span className="flex flex-col"><span className="text-[14px] leading-[17px] font-bold">Your Business</span><span className="text-[11.5px] text-[#5a6378]">Open now · Call</span></span>
                  </div>
                  <div className="flex items-center gap-2.5 px-2.5 pt-2">
                    <span className="flex size-[24px] shrink-0 items-center justify-center rounded-[7px] bg-[#eef1f7] text-[12px] font-bold text-[#5a6378]">2</span>
                    <span className="flex flex-col"><span className="text-[14px] leading-[17px] font-bold">Another Plumber</span><span className="text-[11.5px] text-[#5a6378]">Open 24 hours</span></span>
                  </div>
                </div>
              </div>
              <div className="px-4 pt-5 pb-6"><p className="text-[22px] font-bold">{places[0].title}</p><p className="pt-2 text-[15.5px] leading-[24px] text-[#5a6378]">{places[0].text}</p></div>
            </li>
            <li className="plc-card overflow-hidden rounded-[26px] bg-white p-3 pb-0 shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_24px_44px_-34px_rgba(11,26,74,0.35)]">
              <div className="relative min-h-[238px] overflow-hidden rounded-[20px] bg-[#eef3ff] p-4 pb-5 lg:h-[238px]">
                <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold tracking-[0.8px] text-[#2457ff] uppercase shadow-sm">Google Search</span>
                <div className="plc-inner mt-3.5 rounded-[14px] bg-white p-3.5 shadow-[0_14px_30px_-18px_rgba(6,16,46,0.4)]">
                  <p className="text-[11px] text-[#6b7690]">yourbusiness.com › plumber</p>
                  <p className="pt-0.5 text-[15px] leading-[19px] font-semibold text-[#1a56db]">Plumber in Your Town | Same-Day Service</p>
                  <p className="pt-1 text-[12px] leading-[17px] text-[#5a6378]">Fast, clear help for leaks, drains and water heaters. Call for a free quote.</p>
                </div>
                <div className="plc-inner plc-inner2 mt-3 rounded-[14px] bg-white/80 p-3.5">
                  <p className="text-[11px] text-[#6b7690]">another-site.com</p>
                  <p className="pt-0.5 text-[15px] leading-[19px] font-semibold text-[#1a56db]">Plumbing services</p>
                  <p className="pt-1 text-[12px] leading-[17px] text-[#5a6378]">We offer a wide range of plumbing services for your home.</p>
                </div>
              </div>
              <div className="px-4 pt-5 pb-6"><p className="text-[22px] font-bold">{places[1].title}</p><p className="pt-2 text-[15.5px] leading-[24px] text-[#5a6378]">{places[1].text}</p></div>
            </li>
            <li className="plc-card overflow-hidden rounded-[26px] bg-white p-3 pb-0 shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_24px_44px_-34px_rgba(11,26,74,0.35)]">
              <div className="relative min-h-[238px] overflow-hidden rounded-[20px] bg-gradient-to-br from-[#eef3ff] to-[#dbe6ff] p-4 pb-9 lg:h-[238px]">
                <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold tracking-[0.8px] text-[#2457ff] uppercase shadow-sm">AI Answers</span>
                <div className="plc-bubble ml-auto mt-3.5 w-fit max-w-[92%] rounded-[16px] rounded-br-[5px] bg-[#2457ff] px-3.5 py-2.5 text-[13px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(36,87,255,0.8)]">Who is a good plumber near me?</div>
                <div className="plc-inner mt-3 max-w-[94%] rounded-[16px] rounded-bl-[5px] bg-white p-3.5 shadow-[0_14px_30px_-18px_rgba(6,16,46,0.4)]">
                  <p className="text-[13px] leading-[19px] text-[#33405e]"><strong className="text-[#0b1430]">Your Business</strong> serves your town. Drain cleaning, water heaters and same-day repairs.</p>
                  <span className="mt-2.5 inline-block rounded-full bg-[#eef3ff] px-2.5 py-1 text-[11px] font-semibold text-[#2457ff]">Source: yourbusiness.com</span>
                </div>
                <div aria-hidden className="absolute bottom-3.5 left-4 flex gap-1"><span className="plc-dot size-[6px] rounded-full bg-[#2457ff]" /><span className="plc-dot size-[6px] rounded-full bg-[#2457ff]" /><span className="plc-dot size-[6px] rounded-full bg-[#2457ff]" /></div>
              </div>
              <div className="px-4 pt-5 pb-6"><p className="text-[22px] font-bold">{places[2].title}</p><p className="pt-2 text-[15.5px] leading-[24px] text-[#5a6378]">{places[2].text}</p></div>
            </li>
          </ul>
        </Container>
      </section>

      <section data-page-reveal className="relative overflow-hidden bg-gradient-to-br from-[#0a1c5c] via-[#06102e] to-[#040b24] py-[80px] text-white lg:py-[96px]">
        <span aria-hidden className="gbp-glow pointer-events-none absolute -top-32 left-1/3 size-[420px] rounded-full bg-[#2457ff]/25 blur-[120px]" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,430px)_1fr] lg:gap-16">
          <ProfileCard />
          <div>
            <Eyebrow>Google Business Profile</Eyebrow>
            <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px]">
              Your profile, <span className="plc-shimmer">fully set up.</span>
            </h2>
            <p className="max-w-[560px] pt-4 text-[17px] leading-[28px] text-white/75">
              Most people see your profile before your website. We fill every field and keep it current.
            </p>
            <ul data-stagger className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {profileItems.map((item, index) => (
                <li key={item.title} className="gbp-item relative">
                  {index >= 2 && <span aria-hidden data-reveal-line className="absolute -top-3.5 right-0 left-0 block h-px bg-white/12" />}
                  <div className="flex items-start gap-3">
                    <span aria-hidden className="gbp-check mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[12px] font-bold text-white" style={{ animationDelay: `${index * 0.12}s` }}>✓</span>
                    <span className="flex flex-col">
                      <span className="text-[16.5px] leading-[22px] font-semibold">{item.title}</span>
                      <span className="pt-1 text-[14px] leading-[20px] text-white/60">{item.text}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <TownsSection
        t={{
          eyebrow: 'Local SEO',
          title: 'A page for every',
          accent: 'town you serve.',
          text: 'People search \u201cplumber in [town]\u201d. We build a real page for each town, with its own words. No copy and paste.',
          mapImage: houseBrick,
          mapAlt: 'A brick house in one of the towns you serve',
          pins: [
            { label: 'McKinney', pos: 'left-[18%] top-[13%]' },
            { label: 'Frisco', pos: 'left-[58%] top-[25%]' },
            { label: 'Your Business', pos: 'left-[46%] top-[44%]', you: true },
            { label: 'Irving', pos: 'left-[10%] top-[45%]' },
            { label: 'Garland', pos: 'left-[60%] top-[58%]' },
            { label: 'Plano', pos: 'left-[14%] top-[70%]' },
          ],
          mapTitle: 'Your towns, on the map',
          mapText: 'Every town you serve gets its own page and shows up in local search.',
          googleQuery: 'Google Maps \u00b7 plumber near me',
          brand: 'Your Business',
          brandStatus: 'Open now \u00b7 Call us',
          other: 'Another Plumber',
          otherRating: '4.2',
          cardOneTitle: 'Be the first call',
          cardOneText: 'We set up your Google profile so you show up near the top.',
          pagesLabel: 'Pages',
          pagesCount: '4 services \u00d7 6 towns',
          pagesTitle: 'Own words for every town',
          urls: [['/plumber/', 'plano'], ['/plumber/', 'frisco'], ['/drain-cleaning/', 'irving'], ['/water-heater/', 'garland']],
          urlsTitle: 'Real URLs',
        }}
      />

      <div id="how">
        <HowItWorks />
      </div>

      <section data-page-reveal className="bg-white py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>Every month</Eyebrow>
            <SectionTitle className="pt-4">
              What you get <span className="text-[#2457ff]">after launch.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">
              Local SEO is ongoing work. Here is what lands in your inbox every month.
            </p>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {monthly.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-[#f4f7ff] p-6">
                <p className="text-[18px] font-bold">{item.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <IndustryGrid />
      <Reviews />
      <Pricing />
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
