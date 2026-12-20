
import { useState, useRef } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'

const overview = [
  ['Client', 'Up Estimating'],
  ['Industry', 'Construction estimating'],
  ['Our role', 'UI/UX and web design'],
  ['Main goal', 'More quote requests'],
]

const palette = [
  { name: 'Forest green', hex: '#1D5A3B' },
  { name: 'Amber', hex: '#F2A31B' },
  { name: 'Ink', hex: '#1F1A15' },
  { name: 'Cream', hex: '#F3EDE3' },
]

const goals = [
  { title: 'Get plans uploaded', text: 'Make “Upload Plan” the one obvious next step, on desktop and phone.' },
  { title: 'Build trust fast', text: 'Show certifications, years of experience and coverage before the visitor scrolls.' },
  { title: 'Explain a technical service', text: 'Turn trade divisions, takeoffs and schedules into clear, short lines.' },
]

const delivered = [
  'Quote form beside the headline',
  'Turnaround and pricing method in view',
  'Trust strip with experience, turnaround and coverage',
  'Four-step process from drawings to a finished quote',
  'Service explorer by trade, so every service is easy to find',
  'Same single action on a phone, with tap-friendly buttons',
]

const competitors = [
  { name: 'USA Estimators', notes: ['Quote form and phone number above the fold', '“Get Free Quote” and “Upload Plans” buttons', 'Headline names the state, not the benefit'] },
  { name: 'ConstructConnect', notes: ['No form above the fold', 'Benefit-led headline about saving time', 'Main action is “Contact Us”'] },
  { name: 'NY Estimating Services', notes: ['Plain page with a form near the top', 'No phone number in the first screen', 'Headline is a general claim, with no proof'] },
]

const process = [
  { title: 'Competitor research', text: 'Review how other estimators sell and where they lose the visitor.' },
  { title: 'User flow', text: 'Map the shortest path from first visit to a sent quote request.' },
  { title: 'Wireframe', text: 'Place the form, the promise and the proof before any colour is chosen.' },
  { title: 'Style guide', text: 'Lock colours, type and button styles from the client’s own identity.' },
  { title: 'Web design', text: 'Design and build the page, then check it on desktop and mobile.' },
]

const auditCopy = {
  title: 'Want a quote page like this? Let us look at yours.',
  text: 'Tell us about your business and what you need first. We check your site and send you a clear plan with one fixed price.',
  checks: [
    'A list of what to fix on your site and Google listing',
    'How you compare with your top 3 competitors',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

export default function UpEstimatingPage() {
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
            <a href="/our-work" className="hover:text-white">Work</a>
            <span aria-hidden>→</span>
            <span className="font-semibold text-white">Up Estimating</span>
          </>
        }
        title="Up Estimating:"
        accent="A Site Built Around the Quote"
        text="A construction estimating company needed visitors to upload plans and ask for a quote. We built a page that makes that the obvious next step."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See what we built', href: 'https://upestimating.com' }}
        aside={
          <div className="rounded-[26px] bg-gradient-to-br from-[#1D5A3B] to-[#0f2e1f] p-8 text-[#F3EDE3] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
            <p className="text-[12px] font-bold tracking-[1px] uppercase text-[#F2A31B]">upestimating.com · live site</p>
            <p className="pt-4 text-[30px] leading-[36px] font-bold">Construction Estimating That Wins Bids</p>
            <span className="mt-6 flex h-[50px] w-fit items-center rounded-[12px] bg-[#F2A31B] px-6 text-[15px] font-bold text-[#1F1A15]">Upload Plans</span>
          </div>
        }
      />

      <section data-page-reveal className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <dl className="grid grid-cols-2 gap-4 self-start">
            {overview.map(([label, value]) => (
              <div key={label} className="rounded-[20px] bg-[#f4f7ff] p-5">
                <dt className="text-[12px] font-bold tracking-[0.8px] text-[#6b7690] uppercase">{label}</dt>
                <dd className="pt-2 text-[17px] font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="pt-4 text-[32px] leading-[1.15] font-semibold tracking-[-0.8px] sm:text-[40px]">
              A technical service that <span className="text-[#2457ff]">has to feel simple.</span>
            </h2>
            <p className="pt-5 text-[17px] leading-[28px] text-[#5a6378]">
              Contractors are on a job site. They want a price today, and they compare fast and trust slowly. The service is easy to sell on the phone and hard to explain on a page.
            </p>
            <p className="pt-4 text-[17px] leading-[28px] text-[#5a6378]">
              So we put the quote form next to the headline, stated the turnaround and the pricing method, and made the upload the one next step.
            </p>
          </div>
        </Container>
      </section>

      <section data-page-reveal className="bg-[#06102e] py-[48px] text-white md:py-[56px] lg:py-[64px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>Branding</Eyebrow>
            <h2 className="pt-4 text-[34px] leading-[1.12] font-semibold tracking-[-0.9px] sm:text-[44px]">
              Colours and type <span className="text-[#8fb0ff]">that feel like the trade.</span>
            </h2>
            <p className="pt-4 max-w-[640px] text-[17px] leading-[28px] text-white/75">
              We kept the client’s own identity and built the page on it. Typeface: Hanken Grotesk, bold for headlines, regular for text.
            </p>
          </div>
          <ul data-stagger className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {palette.map((colour) => (
              <li key={colour.hex} className="overflow-hidden rounded-[20px] bg-white/[0.06] ring-1 ring-inset ring-white/10">
                <span aria-hidden className="block h-[110px]" style={{ backgroundColor: colour.hex }} />
                <p className="px-5 pt-4 text-[16px] font-semibold">{colour.name}</p>
                <p className="px-5 pb-5 pt-1 font-mono text-[13px] text-white/65">{colour.hex}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-page-reveal className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>Goals</Eyebrow>
            <SectionTitle className="pt-4">
              What the page <span className="text-[#2457ff]">had to do.</span>
            </SectionTitle>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {goals.map((goal, index) => (
              <li key={goal.title} className="rounded-[24px] bg-[#f4f7ff] p-7">
                <p className="font-mono text-[13px] font-bold text-[#2457ff]">0{index + 1}</p>
                <p className="pt-3 text-[20px] font-bold">{goal.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{goal.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="rounded-[24px] bg-white p-7 shadow-[0_0_0_1px_rgba(11,26,74,0.06)]">
              <p className="text-[20px] font-bold">What we delivered</p>
              <ul className="mt-5 flex flex-col gap-3">
                {delivered.map((item) => (
                  <li key={item} className="flex gap-3 text-[15.5px] text-[#5a6378]">
                    <span aria-hidden className="mt-1 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[10px] text-white">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-[24px] bg-[#2457ff] p-7 text-white">
                <p className="text-[40px] font-semibold">393 px</p>
                <p className="pt-2 text-[15px] text-white/85">Mobile width tested, with no sideways scroll.</p>
              </div>
              <div className="rounded-[24px] bg-[#0b1a4a] p-7 text-white">
                <p className="text-[40px] font-semibold">1.3 s</p>
                <p className="pt-2 text-[15px] text-white/85">Desktop load in our lab test.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section data-page-reveal className="bg-[#f4f7ff] py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>Research</Eyebrow>
            <SectionTitle className="pt-4">
              What other estimators <span className="text-[#2457ff]">put on the page.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">We looked at three estimating sites before designing anything.</p>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {competitors.map((item) => (
              <li key={item.name} className="rounded-[24px] bg-white p-7 shadow-[0_0_0_1px_rgba(11,26,74,0.06)]">
                <p className="text-[19px] font-bold">{item.name}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {item.notes.map((note) => (
                    <li key={note} className="text-[15px] leading-[22px] text-[#5a6378]">• {note}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-page-reveal className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Process</Eyebrow>
            <SectionTitle className="pt-4">
              From research to <span className="text-[#2457ff]">a live page.</span>
            </SectionTitle>
          </div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((step, index) => (
              <li key={step.title} className="rounded-[22px] bg-[#f4f7ff] p-6">
                <span className="flex size-[38px] items-center justify-center rounded-[12px] bg-[#2457ff] font-mono text-[14px] font-bold text-white">{index + 1}</span>
                <p className="pt-4 text-[17px] font-bold">{step.title}</p>
                <p className="pt-2 text-[14.5px] leading-[22px] text-[#5a6378]">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={auditCopy} />
      </div>

      <Footer />
    </div>
  )
}
