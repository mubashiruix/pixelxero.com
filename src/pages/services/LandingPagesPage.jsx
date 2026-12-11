import { useState } from 'react'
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

const anatomy = [
  { title: 'Offer bar', text: 'Today’s offer, seen before anything else.' },
  { title: 'One clear headline', text: 'Says what you sell and who it is for.' },
  { title: 'A strong picture', text: 'Shows the real thing, not a stock smile.' },
  { title: 'One main button', text: 'One next step. No competing links.' },
  { title: 'Reasons to choose you', text: 'Three short points, near the button.' },
  { title: 'Trust marks', text: 'Logos, reviews and guarantees where doubt starts.' },
]

const funnel = [
  { title: 'They search', text: 'A search or an ad brings a person who needs help right now.' },
  { title: 'They land', text: 'One page, one offer, one button. Nothing else to click.' },
  { title: 'They act', text: 'A tap to call or a short form. Both reach you at once.' },
  { title: 'You win the job', text: 'You see which page and which button brought it.' },
]

const tests = [
  { title: 'Headline', text: 'Does the first line say what you do?' },
  { title: 'Button words', text: '“Call now” or “Get a free quote”?' },
  { title: 'Form length', text: 'Three fields or six?' },
  { title: 'Main photo', text: 'Your real work or a bigger offer?' },
  { title: 'Offer', text: 'Free quote, or a seasonal deal?' },
  { title: 'Page speed', text: 'Does it open before they give up?' },
]

const typical = ['Sends clicks to the home page', 'Five different buttons', 'A long form with ten fields', 'Slow to load on a phone']
const ours = ['One page, one offer', 'One main button', 'A short form that reaches you fast', 'Loads quickly on a phone']

const auditCopy = {
  title: 'Let us look at your offer. It is free.',
  text: 'Tell us about your offer and where your visitors come from. We check the page you send them to and show you what to change.',
  checks: [
    'What to change on your offer page to get more calls',
    'How your page compares with what your competitors send people to',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

export default function LandingPagesPage() {
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div className="min-h-screen bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={
          <>
            <a href="/services" className="hover:text-white">Services</a>
            <span aria-hidden>→</span>
            <span className="font-semibold text-white">Landing pages & CRO</span>
          </>
        }
        title="Landing pages that"
        accent="Turn Clicks Into Booked Jobs"
        text="You pay for every click and every visit. We build focused landing pages that turn that traffic into calls and requests."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See how a page works', href: '#funnel' }}
        aside={
          <div className="rounded-[22px] bg-white p-6 text-[#0b1430] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
            <p className="text-[11px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">yourbusiness.com/offer</p>
            <p className="pt-3 text-[26px] leading-[30px] font-bold">Emergency Plumber Near You</p>
            <p className="pt-2 text-[15px] text-[#475069]">Call now. Fast, fair price.</p>
            <span className="mt-5 flex h-[50px] items-center justify-center rounded-[14px] bg-[#2457ff] text-[16px] font-semibold text-white">Call now</span>
            <p className="pt-4 text-[13px] text-[#475069]">Reasons to choose you: same-day visits · upfront pricing · licensed team</p>
          </div>
        }
      />

      <section className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>Websites we have built</Eyebrow>
            <SectionTitle className="pt-4">
              Anatomy of a landing page. <span className="text-[#2457ff]">Six parts.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">
              Six parts that decide if a visitor calls or leaves. Each part has one job. Take one away and the page gets weaker.
            </p>
          </div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {anatomy.map((item, index) => (
              <li key={item.title} className="flex gap-4 rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_20px_40px_-30px_rgba(11,26,74,0.35)]">
                <span className="font-mono text-[14px] font-bold text-[#2457ff]">{String(index + 1).padStart(2, '0')}</span>
                <span className="flex flex-col">
                  <span className="text-[18px] font-bold">{item.title}</span>
                  <span className="pt-1 text-[15px] leading-[23px] text-[#5a6378]">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="funnel" className="bg-white py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>From click to booked job</Eyebrow>
            <SectionTitle className="pt-4">
              Every step should <span className="text-[#2457ff]">lead to the next.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">
              A good landing page is one step in a short path. Each step should lead the visitor to the next one.
            </p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {funnel.map((item, index) => (
              <li key={item.title} className="rounded-[24px] bg-[#f4f7ff] p-6">
                <p className="font-mono text-[13px] font-bold text-[#2457ff]">0{index + 1}</p>
                <p className="pt-3 text-[20px] font-bold">{item.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{item.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <HowItWorks />

      <section className="bg-[#06102e] py-[80px] text-white lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>What we test</Eyebrow>
            <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px]">
              One change at a time. <span className="text-[#8fb0ff]">Keep what works.</span>
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tests.map((item, index) => (
              <li key={item.title} className="rounded-[20px] bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10">
                <p className="font-mono text-[13px] font-bold text-[#7fe0ff]">0{index + 1}</p>
                <p className="pt-2 text-[18px] font-semibold">{item.title}</p>
                <p className="pt-1.5 text-[15px] leading-[23px] text-white/70">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Compare your options</Eyebrow>
            <SectionTitle className="pt-4">
              Most pages get traffic. <span className="text-[#2457ff]">Few get the call.</span>
            </SectionTitle>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-[26px] bg-gradient-to-br from-[#5b1d22] to-[#2a0d10] p-8 text-white">
              <p className="text-[24px] font-light">With a typical <span className="font-bold">landing page</span></p>
              <ul className="mt-6 flex flex-col gap-3">
                {typical.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15.5px] text-white/85">
                    <span aria-hidden className="flex size-[20px] items-center justify-center rounded-full bg-[#dc2626] text-[11px]">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[26px] bg-gradient-to-br from-[#1f3fbf] to-[#0b1a4a] p-8 text-white">
              <p className="text-[24px] font-light">With <span className="font-bold">PixelXero</span></p>
              <ul className="mt-6 flex flex-col gap-3">
                {ours.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15.5px] text-white/90">
                    <span aria-hidden className="flex size-[20px] items-center justify-center rounded-full bg-[#22c55e] text-[11px]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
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
