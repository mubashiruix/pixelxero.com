import { useRef, useState } from 'react'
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
import useScrollReveal from '../../lib/useScrollReveal.js'
import imgAnatomy from '../../assets/images/services/svc-landing.webp'
const cmpBad = 'https://images.pexels.com/photos/5076525/pexels-photo-5076525.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpGood = 'https://images.pexels.com/photos/7243193/pexels-photo-7243193.jpeg?auto=compress&cs=tinysrgb&w=1600'

const clientNames = ['Custom Filters Direct', 'Ella Mason', 'Pack and Packaging', 'Palmer Estimating', 'Arvia Tours', 'Up Estimating']

// Numbered points on the browser mockup. x and y are percentages of the mockup.
const anatomy = [
  { no: '01', title: 'Offer bar', text: 'Today’s offer, seen before anything else.', x: 66, y: 12, side: 'right' },
  { no: '02', title: 'One clear headline', text: 'Says what you sell and who it is for.', x: 24, y: 36, side: 'left' },
  { no: '03', title: 'A strong picture', text: 'Shows the real thing, not a stock smile.', x: 72, y: 52, side: 'right' },
  { no: '04', title: 'One main button', text: 'One next step. No competing links.', x: 24, y: 58, side: 'left' },
  { no: '05', title: 'Reasons to choose you', text: 'Three short points, near the button.', x: 64, y: 70, side: 'right' },
  { no: '06', title: 'Trust marks', text: 'Logos, reviews and guarantees where doubt starts.', x: 24, y: 84, side: 'left' },
]

const funnel = [
  { no: '01', title: 'They search', text: 'A search or an ad brings a person who needs help right now.' },
  { no: '02', title: 'They land', text: 'One page, one offer, one button. Nothing else to click.' },
  { no: '03', title: 'They act', text: 'A tap to call or a short form. Both reach you at once.' },
  { no: '04', title: 'You win the job', text: 'You see which page and which button brought it.' },
]

const tests = [
  { title: 'Headline', text: 'Does the first line say what you do?' },
  { title: 'Button words', text: '“Call now” or “Get a free quote”?' },
  { title: 'Form length', text: 'Three fields or six?' },
  { title: 'Main photo', text: 'Your real work or a bigger offer?' },
  { title: 'Offer', text: 'Free quote, or a seasonal deal?' },
  { title: 'Page speed', text: 'Does it open before they give up?' },
]

const typical = [
  'Sends clicks to the home page',
  'Five different buttons',
  'A long form with ten fields',
  'Slow to load on a phone',
  'No call or form tracking',
  'Never tested, never improved',
  'Written about you, not them',
]

const ours = [
  'A page built for one offer',
  'One main button, one goal',
  'Short form: name, phone, need',
  'Fast, mobile-first build',
  'Calls and forms tracked',
  'Tested and improved over time',
  'Written for the customer',
]

const faqs = [
  { question: 'What is a landing page?', answer: 'A landing page is a focused page built for one offer and one action, such as a call or a quote request.' },
  { question: 'What is CRO?', answer: 'CRO means conversion rate optimization. We change the page one step at a time, so more visitors call or send a request.' },
  { question: 'Do you build the ad campaigns too?', answer: 'We focus on the page and the tracking. If you run ads, we make sure every click lands on the right page.' },
  { question: 'How do you know a change worked?', answer: 'We track calls and form requests for each page, and test one change at a time against the old version.' },
  { question: 'How much does a landing page cost?', answer: 'Landing pages are part of the website plan. We give you a fixed price after the free audit.' },
  { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for the website and you own it. If you add the Growth Plan, you can stop it at any time.' },
]

const auditCopy = {
  title: 'Let us look at your website. It is free.',
  text: 'Tell us about your offer and where your visitors come from. We check the page you send them to and show you what to change.',
  checks: [
    'What to change on your offer page to get more calls',
    'How your page compares with what your competitors send people to',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

function Callout({ item, className = '' }) {
  return (
    <div className={`flex flex-col ${item.side === 'right' ? 'items-start text-left' : 'items-end text-right'} ${className}`}>
      <span className="font-mono text-[13px] font-bold text-[#2457ff]">{item.no}</span>
      <p className="pt-1 text-[18px] font-bold text-[#0b1430]">{item.title}</p>
      <p className="pt-1 max-w-[240px] text-[14px] leading-[21px] text-[#5a6378]">{item.text}</p>
    </div>
  )
}

export default function LandingPagesPage() {
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))
  const rootRef = useRef(null)
  useScrollReveal(rootRef)

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={
          <>
            <a href="/services" className="hover:text-white">Services</a>
            <span aria-hidden>→</span>
            <span className="font-semibold text-white">Landing pages & CRO</span>
          </>
        }
        title="Landing Pages That"
        accent="Turn Clicks Into Booked Jobs"
        text="You pay for every click and every visit. We build focused landing pages that turn that traffic into calls and requests."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See how a page works', href: '#funnel' }}
        aside={
          <div data-reveal className="relative">
            <div className="rounded-[22px] bg-white p-6 text-[#0b1430] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <p className="text-[11px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">yourbusiness.com/offer</p>
              <p className="pt-3 text-[26px] leading-[30px] font-bold">Emergency Plumber Near You</p>
              <p className="pt-2 text-[15px] text-[#475069]">Call now. Fast, fair price.</p>
              <span className="mt-5 flex h-[50px] items-center justify-center rounded-[14px] bg-[#2457ff] text-[16px] font-semibold text-white">Call now</span>
              <p className="pt-4 text-[13px] text-[#475069]">Same-day visits · upfront pricing · licensed team</p>
            </div>
            <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-[16px] bg-white px-4 py-3 text-[#0b1430] shadow-[0_24px_40px_-20px_rgba(0,0,0,0.6)]">
              <span className="flex size-[30px] items-center justify-center rounded-[10px] bg-[#22c55e] text-[13px] font-bold text-white">✓</span>
              <span className="flex flex-col">
                <span className="text-[11px] font-semibold text-[#6b7690] uppercase">New call</span>
                <span className="text-[14px] font-bold">From the call button</span>
              </span>
            </div>
          </div>
        }
      />

      <section className="bg-[#f4f7ff] py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div data-reveal className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-[20px] bg-white px-6 py-5 shadow-[0_0_0_1px_rgba(11,26,74,0.06)]">
            <span className="text-[12px] font-bold tracking-[1px] text-[#6b7690] uppercase">Websites we have built</span>
            {clientNames.map((name) => (
              <span key={name} className="text-[16px] font-semibold text-[#3a4560]">{name}</span>
            ))}
          </div>

          <div className="flex flex-col items-center pt-20 text-center">
            <Eyebrow centered>Anatomy of a landing page</Eyebrow>
            <SectionTitle className="pt-4">
              Six parts that decide <span className="text-[#2457ff]">if a visitor calls or leaves.</span>
            </SectionTitle>
            <p className="pt-4 text-[18px] leading-[28.8px] text-[#5a6378]">Each part has one job. Take one away and the page gets weaker.</p>
          </div>

          <div className="relative mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)] lg:items-center">
            <div data-reveal-group className="hidden flex-col gap-16 lg:flex">
              {anatomy.filter((item) => item.side === 'left').map((item) => (
                <Callout key={item.no} item={item} />
              ))}
            </div>

            <div data-reveal className="relative overflow-hidden rounded-[22px] bg-white p-3 shadow-[0_0_0_1px_rgba(11,26,74,0.08),0_30px_60px_-34px_rgba(11,26,74,0.45)]">
              <div className="flex items-center gap-1.5 px-2 pb-3">
                <span className="size-[8px] rounded-full bg-[#c9d2e6]" />
                <span className="size-[8px] rounded-full bg-[#c9d2e6]" />
                <span className="size-[8px] rounded-full bg-[#c9d2e6]" />
                <span className="ml-3 flex-1 truncate rounded-full bg-[#eef3ff] px-3 py-1 text-[11px] text-[#6b7690]">yourbusiness.com/offer</span>
              </div>
              <div className="relative overflow-hidden rounded-[14px]">
                <img src={imgAnatomy} alt="Example landing page with an offer bar, headline, product photo and trust marks" width="1300" height="812" loading="lazy" decoding="async" className="block h-auto w-full" />
                {anatomy.map((item) => (
                  <span
                    key={item.no}
                    aria-hidden
                    className="absolute flex size-[26px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2457ff] text-[11px] font-bold text-white shadow-[0_0_0_5px_rgba(36,87,255,0.25)]"
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  >
                    {item.no.slice(1)}
                  </span>
                ))}
              </div>
            </div>

            <div data-reveal-group className="grid gap-8 sm:grid-cols-2 lg:hidden">
              {anatomy.map((item) => (
                <Callout key={item.no} item={{ ...item, side: 'right' }} />
              ))}
            </div>

            <div data-reveal-group className="hidden flex-col gap-16 lg:flex">
              {anatomy.filter((item) => item.side === 'right').map((item) => (
                <Callout key={item.no} item={item} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="funnel" className="relative overflow-hidden bg-gradient-to-b from-[#0b1f6b] via-[#06102e] to-[#06102e] py-[48px] text-white md:py-[56px] lg:py-[64px]">
        <Container>
          <div data-reveal className="flex flex-col items-center text-center">
            <Eyebrow centered>From click to booked job</Eyebrow>
            <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px]">
              Every step should <span className="bg-gradient-to-r from-[#8fb0ff] to-[#5cd3ff] bg-clip-text text-transparent">lead to the next.</span>
            </h2>
            <p className="pt-4 max-w-[680px] text-[18px] leading-[28.8px] text-white/75">
              A good landing page is one step in a short path. We design the whole path, not only the page.
            </p>
          </div>

          <div data-reveal-group className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {funnel.map((step, index) => (
              <div key={step.no} className="relative">
                <div className="flex h-[230px] flex-col gap-3 rounded-[24px] bg-white/[0.06] p-5 ring-1 ring-inset ring-white/15">
                  <FunnelVisual index={index} />
                </div>
                {index < funnel.length - 1 && (
                  <span data-reveal-line aria-hidden className="absolute -right-[18px] top-[115px] hidden h-[2px] w-[24px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff] lg:block" />
                )}
                <p className="pt-5 font-mono text-[13px] font-bold text-[#7fe0ff]">{step.no}</p>
                <p className="pt-1 text-[20px] font-bold">{step.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-white/70">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <HowItWorks />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef3ff] via-[#f4f7ff] to-[#e0f4ff] py-[48px] md:py-[56px] lg:py-[64px]">
        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div data-reveal-group className="flex justify-center gap-5 sm:gap-7">
            {['Version A', 'Version B'].map((label, index) => (
              <div key={label} className="w-[190px] rounded-[22px] bg-white p-4 shadow-[0_0_0_1px_rgba(11,26,74,0.08),0_24px_44px_-30px_rgba(11,26,74,0.45)] sm:w-[220px]">
                <p className="font-mono text-[12px] font-bold tracking-[0.8px] text-[#2457ff] uppercase">{label}</p>
                <div className="mt-3 flex h-[300px] flex-col gap-2 rounded-[14px] bg-[#f4f7ff] p-3">
                  {index === 0 ? (
                    <>
                      <span className="h-[16px] w-[45%] rounded-[6px] bg-[#2457ff]" />
                      <span className="h-[7px] w-[90%] rounded-[4px] bg-[#d6def2]" />
                      <span className="h-[7px] w-[70%] rounded-[4px] bg-[#d6def2]" />
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <span className="h-[46px] rounded-[8px] bg-[#d6def2]" />
                        <span className="h-[46px] rounded-[8px] bg-[#d6def2]" />
                      </div>
                      <span className="h-[52px] rounded-[8px] bg-[#d6def2]" />
                      <span className="mt-auto h-[30px] rounded-[8px] bg-[#22c55e]" />
                    </>
                  ) : (
                    <>
                      <span className="h-[46px] w-full rounded-[8px] bg-[#2457ff]" />
                      <span className="h-[26px] w-[60%] rounded-[8px] bg-[#f59e0b]" />
                      <span className="h-[7px] w-[85%] rounded-[4px] bg-[#d6def2]" />
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <span className="h-[46px] rounded-[8px] bg-[#d6def2]" />
                        <span className="h-[46px] rounded-[8px] bg-[#d6def2]" />
                        <span className="h-[46px] rounded-[8px] bg-[#d6def2]" />
                      </div>
                      <span className="mt-auto h-[7px] w-[55%] rounded-[4px] bg-[#d6def2]" />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div data-reveal>
            <Eyebrow>What we test</Eyebrow>
            <h2 className="pt-4 text-[34px] leading-[1.12] font-semibold tracking-[-0.9px] text-[#0b1430] sm:text-[44px]">
              One change at a time. <span className="text-[#2457ff]">Keep what works.</span>
            </h2>
            <ol data-reveal-group className="mt-8 divide-y divide-[#d6def2] border-y border-[#d6def2]">
              {tests.map((item, index) => (
                <li key={item.title} className="flex gap-5 py-5">
                  <span className="pt-1 font-mono text-[13px] font-bold text-[#2457ff]">0{index + 1}</span>
                  <span className="flex flex-col">
                    <span className="text-[18px] font-bold">{item.title}</span>
                    <span className="pt-1 text-[15px] text-[#5a6378]">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f7ff] py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div data-reveal className="flex flex-col items-center text-center">
            <Eyebrow centered>Compare your options</Eyebrow>
            <SectionTitle className="pt-4">
              Most pages get traffic. <span className="text-[#2457ff]">Few get the call.</span>
            </SectionTitle>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-6">
            <CompareCard tone="bad" title="With a typical" bold="landing page" items={typical} photo={cmpBad} />
            <CompareCard tone="good" title="With a PixelXero" bold="landing page" items={ours} photo={cmpGood} />
          </div>
        </Container>
      </section>

      <IndustryGrid />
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

function CompareCard({ tone, title, bold, items, photo }) {
  const isGood = tone === 'good'
  return (
    <div
      data-page-reveal
      className={`relative overflow-hidden rounded-[28px] px-6 pt-16 pb-14 text-white shadow-[0_40px_60px_-40px_rgba(11,26,74,0.6)] sm:px-10 ${
        isGood ? 'bg-gradient-to-br from-[#1f3fbf] to-[#0b1a4a]' : 'bg-gradient-to-br from-[#5b1d22] to-[#2a0d10]'
      }`}
    >
      <img src={photo} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-[0.28]" />
      <span
        aria-hidden
        className={`absolute left-1/2 top-[-30px] flex size-[62px] -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#f4f7ff] text-[24px] font-bold text-white ${
          isGood ? 'bg-[#22c55e]' : 'bg-[#dc2626]'
        }`}
      >
        {isGood ? '✓' : '✕'}
      </span>
      <h3 className="relative text-center text-[28px] leading-[1.15] font-light">
        {title} <span className="font-bold">{bold}</span>
      </h3>
      <p className="relative pt-5 text-center font-serif text-[18px] italic text-white/70">You’ll get this:</p>
      <ul data-stagger className="relative mt-7 flex flex-wrap justify-center gap-2.5">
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

function FunnelVisual({ index }) {
  if (index === 0) {
    return (
      <div className="rounded-[14px] bg-white p-3 text-[#0b1430]">
        <div className="flex items-center gap-2 text-[11px] text-[#475069]">
          <span className="rounded-[4px] border border-[#0b1430] px-1.5 text-[10px] font-bold">Ad</span>
          yourbusiness.com
        </div>
        <p className="pt-1 text-[14px] font-bold text-[#1a56db]">Emergency Plumber Near You</p>
        <p className="text-[12px] text-[#475069]">Call now. Fast, fair price.</p>
      </div>
    )
  }
  if (index === 1) {
    return (
      <div className="flex flex-col gap-2.5 pt-1">
        <span className="h-[8px] w-[45%] rounded-[4px] bg-white/25" />
        <span className="h-[36px] w-full rounded-[8px] bg-[#2457ff]" />
        <span className="h-[7px] w-[80%] rounded-[4px] bg-white/25" />
        <span className="h-[7px] w-[60%] rounded-[4px] bg-white/25" />
        <div className="grid grid-cols-3 gap-2">
          <span className="h-[32px] rounded-[6px] bg-white/20" />
          <span className="h-[32px] rounded-[6px] bg-white/20" />
          <span className="h-[32px] rounded-[6px] bg-white/20" />
        </div>
        <span className="h-[30px] w-full rounded-[8px] bg-[#22c55e]" />
      </div>
    )
  }
  if (index === 2) {
    return (
      <div className="flex flex-col gap-2.5 pt-2">
        <div className="flex items-center gap-2.5 rounded-[14px] bg-white px-3 py-2.5 text-[#0b1430]">
          <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-[#22c55e] text-white">✆</span>
          <span className="flex flex-col">
            <span className="text-[10px] font-semibold tracking-[0.4px] text-[#6b7690] uppercase">New call</span>
            <span className="text-[13px] font-bold">From the call button</span>
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-[14px] bg-white px-3 py-2.5 text-[#0b1430]">
          <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-[#2457ff] text-white">✉</span>
          <span className="flex flex-col">
            <span className="text-[10px] font-semibold tracking-[0.4px] text-[#6b7690] uppercase">New request</span>
            <span className="text-[13px] font-bold">Sent to your WhatsApp</span>
          </span>
        </div>
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-2.5 pt-2">
      <div className="flex items-center gap-2.5 rounded-[14px] bg-white px-3 py-2.5 text-[#0b1430]">
        <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-[#f59e0b] text-white">▦</span>
        <span className="flex flex-col">
          <span className="text-[10px] font-semibold tracking-[0.4px] text-[#6b7690] uppercase">Booked</span>
          <span className="text-[13px] font-bold">Tomorrow, 10:00 am</span>
        </span>
      </div>
      <div className="flex items-center gap-2.5 rounded-[14px] bg-white px-3 py-2.5 text-[#0b1430]">
        <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-[#22c55e] text-white">✓</span>
        <span className="flex flex-col">
          <span className="text-[10px] font-semibold tracking-[0.4px] text-[#6b7690] uppercase">Tracked</span>
          <span className="text-[13px] font-bold">Source: landing page</span>
        </span>
      </div>
    </div>
  )
}
