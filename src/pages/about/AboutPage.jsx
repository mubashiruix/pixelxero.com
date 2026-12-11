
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
import founder from '../../assets/images/industries/real-estate/founder.webp'

const stats = [
  { value: '~4 wks', text: 'from start to live site' },
  { value: '1 day', text: 'to get a real reply' },
  { value: '8', text: 'industries we focus on' },
]

const team = [
  { name: 'Mubashir Hussain', role: 'Founder & CEO', text: 'Leads PixelXero and the UI/UX and conversion work.', initials: 'MH' },
  { name: 'Rehan Bhatti', role: 'Art Director', text: 'Sets the look of every site: layout, type, colour and detail.', initials: 'RB' },
  { name: 'Mudassir Hussain', role: 'Web Developer & SEO', text: 'Builds your site and handles the technical SEO behind it.', initials: 'MH' },
  { name: 'Daniel Brooks', role: 'SEO & Content Lead', text: 'Writes your page copy and plans the local SEO for each town.', initials: 'DB' },
  { name: 'Jessica Miller', role: 'Client Success Manager', text: 'Your day-to-day contact. Keeps the project on time and on budget.', initials: 'JM' },
]

const promises = [
  { title: 'Fixed prices', text: 'One price, in writing, before we start.' },
  { title: 'One team', text: 'Design, writing and SEO under one roof.' },
  { title: 'You own it', text: 'Your site, your domain, your content.' },
  { title: 'Fast replies', text: 'A real answer within 1 business day.' },
  { title: 'No long contracts', text: 'Stop the monthly plan any month.' },
  { title: 'Plain words', text: 'We explain things simply. No jargon, no tricks.' },
]

const typicalAgency = ['You never meet the people', 'Work is passed to freelancers', 'Long contracts, hidden fees', 'Reports full of jargon', 'Replies take days', 'You do not own your site', 'Prices change after you sign']
const withUs = ['You know every name', 'Design and SEO in one team', 'Fixed price, short contract', 'Plain words, plain reports', 'A real answer in 1 business day', 'You own site and domain', 'One fair price in writing']

const aboutFaqs = [
  { question: 'Where is PixelXero based?', answer: 'Our office is in Sheridan, Wyoming, USA. We work with local businesses across the country.' },
  { question: 'Do you outsource the work?', answer: 'No. Design, writing and SEO are done by our in-house team.' },
  { question: 'Who will I talk to?', answer: 'You talk to the same people from start to finish. Jessica is your day-to-day contact and Mubashir reads every request.' },
  { question: 'How much does a website cost?', answer: 'A website starts at $599, paid once. The Growth Plan is $199 a month and is optional.' },
  { question: 'How long does it take?', answer: 'Most sites go live in about 4 weeks. Your part takes about 2 hours in total.' },
  { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for the website and you own it. The Growth Plan can be stopped at any time.' },
  { question: 'Do you really have a team, or just freelancers?', answer: 'A small in-house team. You can see every name on this page and talk to them directly.' },
]

const auditCopy = {
  title: 'Let us look at your website. It is free.',
  text: 'Tell us about your business and we will take a look at your site and Google listing. Then we show you what to fix.',
  checks: [
    'A list of what to fix on your site and Google listing',
    'How you compare with your top 3 competitors',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

export default function AboutPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={<span className="font-semibold text-white">About us</span>}
        title="A small team that"
        accent="Answers the Phone"
        text="PixelXero builds websites and local SEO for service businesses. A small in-house team, fixed prices and plain words."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'Meet the team', href: '#team' }}
        aside={
          <div data-stagger className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((item) => (
              <div key={item.text} className="flex items-center gap-5 rounded-[20px] bg-white/[0.07] px-6 py-5 ring-1 ring-inset ring-white/10">
                <span className="min-w-[110px] text-[34px] font-semibold tracking-[-0.5px] text-[#8fb0ff]">{item.value}</span>
                <span className="text-[15px] text-white/75">{item.text}</span>
              </div>
            ))}
          </div>
        }
      />

      <section data-page-reveal className="bg-white py-[80px] lg:py-[96px]">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="pt-4 text-[32px] leading-[1.15] font-semibold tracking-[-0.8px] text-[#0b1430] sm:text-[42px]">
              Local business owners deserve a website that <span className="text-[#2457ff]">works.</span>
            </h2>
            <p className="pt-6 text-[17px] leading-[28px] text-[#5a6378]">
              PixelXero started with a simple idea: small service businesses deserve the same quality of website as big companies, at a price they can understand.
            </p>
            <p className="pt-4 text-[17px] leading-[28px] text-[#5a6378]">
              We keep our prices fixed, our words plain and our promises short. You know who is working on your site, and what it costs, before you start.
            </p>
          </div>
          <figure className="overflow-hidden rounded-[26px] bg-[#f4f7ff] shadow-[0_24px_44px_-30px_rgba(11,26,74,0.4)]">
            <img src={founder} alt="Mubashir Hussain, founder and CEO of PixelXero" loading="lazy" decoding="async" className="h-[380px] w-full object-cover object-top" />
            <figcaption className="px-6 py-5">
              <p className="text-[17px] font-semibold">Mubashir Hussain</p>
              <p className="text-[14px] text-[#5a6378]">Founder & CEO, PixelXero</p>
            </figcaption>
          </figure>
        </Container>
      </section>

      <section data-page-reveal id="team" className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>The team</Eyebrow>
            <SectionTitle className="pt-4">
              The people <span className="text-[#2457ff]">behind your site.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">
              A small in-house team. You talk to the same people from start to finish.
            </p>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((member) => (
              <li key={member.name} className="flex flex-col rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_20px_40px_-30px_rgba(11,26,74,0.35)]">
                <span aria-hidden className="flex size-[56px] items-center justify-center rounded-[16px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[18px] font-bold text-white">
                  {member.initials}
                </span>
                <p className="pt-5 text-[18px] font-bold">{member.name}</p>
                <p className="pt-1 text-[13px] font-semibold text-[#2457ff]">{member.role}</p>
                <p className="pt-3 text-[14.5px] leading-[22px] text-[#5a6378]">{member.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-page-reveal className="bg-white py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>How we work</Eyebrow>
            <SectionTitle className="pt-4">
              Six promises <span className="text-[#2457ff]">we keep on every project.</span>
            </SectionTitle>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-[#f4f7ff] p-6">
                <p className="text-[19px] font-bold">{item.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <HowItWorks />

      <section data-page-reveal className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Compare your options</Eyebrow>
            <SectionTitle className="pt-4 max-w-[900px]">
              A faceless agency, or <span className="text-[#2457ff]">a team you can name?</span>
            </SectionTitle>
          </div>
          <div data-stagger className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-[26px] bg-gradient-to-br from-[#5b1d22] to-[#2a0d10] p-8 text-white">
              <p className="text-[24px] font-light">With a typical <span className="font-bold">agency</span></p>
              <ul className="mt-6 flex flex-col gap-3">
                {typicalAgency.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15.5px] text-white/85">
                    <span aria-hidden className="flex size-[20px] items-center justify-center rounded-full bg-[#dc2626] text-[11px]">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[26px] bg-gradient-to-br from-[#1f3fbf] to-[#0b1a4a] p-8 text-white">
              <p className="text-[24px] font-light">With PixelXero <span className="font-bold">a small team</span></p>
              <ul className="mt-6 flex flex-col gap-3">
                {withUs.map((item) => (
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
        <Faq items={aboutFaqs} />
      </div>
      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={auditCopy} />
      </div>

      <Footer />
    </div>
  )
}
