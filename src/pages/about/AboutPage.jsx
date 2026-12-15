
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
import founder from '../../assets/images/figma/75395-navy.webp'
import imgMubashir from '../../assets/images/figma/75395-cutout.webp'
import imgRehan from '../../assets/images/figma/1e987.webp'
import imgMudassir from '../../assets/images/figma/0d21d.webp'
import imgDaniel from '../../assets/images/figma/7e55b.webp'
import imgJessica from '../../assets/images/figma/3fdb4.webp'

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

      <style>{`
        .about-hero-card{animation:about-hero-in .9s cubic-bezier(.22,1,.36,1) both}
        .about-hero-float{animation:about-hero-float 6s ease-in-out infinite}
        .about-hero-float-slow{animation:about-hero-float 7.5s ease-in-out -2s infinite}
        .about-hero-float-fast{animation:about-hero-float 5.2s ease-in-out -1s infinite}
        @keyframes about-hero-in{from{opacity:0;transform:translateY(46px) scale(.94)}to{opacity:1;transform:none}}
        @keyframes about-hero-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        .about-hero-photo{transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .45s ease}
        .about-hero-card:hover{z-index:30}
        .about-hero-card:hover .about-hero-photo{transform:rotate(0deg) translateY(-8px) scale(1.04);box-shadow:0 34px 64px -22px rgba(37,196,255,.55),0 0 0 1px rgba(143,176,255,.5)}
        .about-hero-card:hover .about-hero-img{transform:scale(1.07)}
        .about-hero-img{transition:transform .6s cubic-bezier(.22,1,.36,1)}
        .about-hero-team{animation:about-hero-in .9s .55s cubic-bezier(.22,1,.36,1) both;transition:transform .4s ease,box-shadow .4s ease}
        .about-hero-team:hover{transform:translateY(-6px);box-shadow:0 30px 54px -20px rgba(37,196,255,.5)}
        .about-hero-glow{animation:about-hero-drift 11s ease-in-out infinite alternate}
        @keyframes about-hero-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-46px,30px,0) scale(1.16)}}
        @media (prefers-reduced-motion: reduce){.about-hero-card,.about-hero-float,.about-hero-float-slow,.about-hero-float-fast,.about-hero-team,.about-hero-glow{animation:none!important}.about-hero-photo,.about-hero-img,.about-hero-team{transition:none!important}}
      `}</style>
      <PageHero
        eyebrow={<><span>Home</span><span aria-hidden className="text-[#5cd3ff]">→</span><span className="font-semibold text-white">About us</span></>}
        title="A Small Team That"
        accent="Answers the Phone"
        text="PixelXero builds websites and local SEO for service businesses. One in-house team, one plan and one fair price."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'Meet the team', href: '#team' }}
        aside={
          <div className="relative mx-auto h-[540px] w-full max-w-[580px] sm:h-[600px] lg:ml-auto lg:h-[640px]">
            <div aria-hidden className="about-hero-glow pointer-events-none absolute right-[8%] top-[16%] size-[380px] rounded-full bg-[radial-gradient(closest-side,rgba(37,196,255,0.35),rgba(37,196,255,0))]" />
            {[
              { photo: imgMubashir, name: 'Mubashir Hussain', role: 'Founder & CEO', wrap: 'left-[4%] top-0 w-[47%] z-10', tilt: '-rotate-[3deg]', float: 'about-hero-float', delay: '0s', cutout: true },
              { photo: imgRehan, name: 'Rehan Bhatti', role: 'Art Director', wrap: 'right-0 top-[9%] w-[44%]', tilt: 'rotate-[3deg]', float: 'about-hero-float-slow', delay: '.15s' },
              { photo: imgMudassir, name: 'Mudassir Hussain', role: 'Web Developer & SEO', wrap: 'bottom-0 left-[16%] w-[47%] z-20', tilt: '-rotate-[2deg]', float: 'about-hero-float-fast', delay: '.3s' },
            ].map((person) => (
              <div key={person.name} className={`about-hero-card absolute ${person.wrap}`} style={{ animationDelay: person.delay }}>
                <div className={person.float}>
                  <figure className={`about-hero-photo relative aspect-[3/3.9] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#5cd3ff] via-[#2457ff] to-[#12257a] shadow-[0_28px_54px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/20 ${person.tilt}`}>
                    <img src={person.photo} alt={`${person.name}, ${person.role} at PixelXero`} fetchPriority="high" className={`about-hero-img absolute inset-0 h-full w-full ${person.cutout ? 'object-cover object-top' : 'object-cover object-top'}`} />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06102e]/85 via-[#06102e]/35 to-transparent px-5 pb-4 pt-12">
                      <p className="text-[16px] font-semibold leading-tight text-white">{person.name}</p>
                      <p className="pt-0.5 text-[12.5px] text-white/75">{person.role}</p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            ))}
            <div className="about-hero-team absolute bottom-[6%] right-0 z-30 w-[min(230px,46%)] rounded-[20px] bg-white p-4 text-[#0b1430] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)]">
              <p className="text-[10.5px] font-bold tracking-[1.6px] text-[#5a6378]">THE WHOLE TEAM</p>
              <div className="flex pt-2.5">
                {[imgMubashir, imgRehan, imgMudassir, imgDaniel, imgJessica].map((photo, index) => (
                  <img key={index} src={photo} alt="" loading="lazy" className={`size-[38px] rounded-full object-cover object-top ring-2 ring-white ${index > 0 ? '-ml-2.5' : ''}`} />
                ))}
              </div>
              <p className="pt-2.5 text-[14.5px] font-semibold">5 people, all in-house</p>
            </div>
          </div>
        }
      >
        <div className="grid w-full grid-cols-1 gap-3 pt-8 sm:grid-cols-3">
          {[
            ['From $599', 'One-time, fixed price.', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
            ['Live in 4 weeks', 'About 2 hours of your time.', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2'],
            ['You own it', 'Site and domain, in your name.', 'M20.6 13.4 11 3H4v7l9.6 10.4a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8ZM7.5 7.5h.01'],
          ].map(([title, text, path]) => (
            <div key={title} data-hero="chip" className="flex items-center gap-3 rounded-[16px] bg-white/[0.07] px-4 py-3.5 ring-1 ring-inset ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.12]">
              <span aria-hidden className="flex size-[38px] shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#3c6cff] to-[#2457ff]">
                <svg viewBox="0 0 24 24" className="size-[19px]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[14.5px] font-semibold leading-tight">{title}</span>
                <span className="pt-0.5 text-[12px] leading-[15px] text-white/65">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </PageHero>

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
