
import { useState, useRef } from 'react'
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

const places = [
  {
    title: 'Google Maps',
    text: 'The map pack is where most local calls start. We set up and keep your profile correct so you show up there.',
  },
  {
    title: 'Google Search',
    text: 'Service pages and town pages written for real searches, so you rank for the work you actually want.',
  },
  {
    title: 'AI answers',
    text: 'More people ask AI for local picks. We write your pages and profile so AI tools can recommend your business.',
  },
]

const profileItems = [
  'Right main category',
  'Services and areas',
  'Hours and holiday hours',
  'Photos of your work',
  'Review link and replies',
  'Posts and offers',
  'Questions answered',
  'Links that track calls',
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

function MapCard() {
  return (
    <div className="rounded-[22px] bg-white p-5 text-[#0b1430] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <p className="text-[11px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">Google Maps · plumber near me</p>
      <div className="flex items-center gap-3 pt-3">
        <span className="flex size-[38px] items-center justify-center rounded-[12px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[16px] font-bold text-white">1</span>
        <div>
          <p className="text-[17px] font-bold">Your Business</p>
          <p className="text-[13px] text-[#475069]">Plumber · Open now</p>
        </div>
      </div>
      <div data-stagger className="mt-4 grid grid-cols-3 gap-2">
        {['Call', 'Directions', 'Website'].map((label) => (
          <span key={label} className="rounded-[10px] bg-[#eef3ff] py-2 text-center text-[13px] font-semibold text-[#1a56db]">
            {label}
          </span>
        ))}
      </div>
      <p className="pt-4 text-[13px] text-[#475069]">Mon–Fri 8am–6pm · Sat 9am–2pm · Serving your town and nearby areas</p>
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
            <span className="font-semibold text-white">Local SEO & AI search</span>
          </>
        }
        title="Local SEO that puts you"
        accent="On Google Maps and AI Answers"
        text="When someone searches “plumber near me”, we make sure your business is the one they find. Google Maps, Google Search and AI answers, handled by one team."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See how it works', href: '#how' }}
        aside={<MapCard />}
      />

      <section data-page-reveal className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Where customers find you</Eyebrow>
            <SectionTitle className="pt-4">
              Three places people look. <span className="text-[#2457ff]">We cover all three.</span>
            </SectionTitle>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {places.map((item) => (
              <li key={item.title} className="rounded-[26px] bg-white p-7 shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_24px_44px_-34px_rgba(11,26,74,0.35)]">
                <p className="text-[22px] font-bold">{item.title}</p>
                <p className="pt-3 text-[15.5px] leading-[24px] text-[#5a6378]">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-page-reveal className="bg-[#06102e] py-[80px] text-white lg:py-[96px]">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Google Business Profile</Eyebrow>
            <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px]">
              Your profile, <span className="text-[#8fb0ff]">fully set up.</span>
            </h2>
            <p className="pt-4 text-[17px] leading-[28px] text-white/75">
              Most people see your profile before your website. We make sure it is complete, accurate and kept up to date.
            </p>
            <ul data-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {profileItems.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-[14px] bg-white/[0.07] px-4 py-3 text-[15px] font-medium">
                  <span aria-hidden className="flex size-[20px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[11px] text-white">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <MapCard />
        </Container>
      </section>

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
