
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
import imgHeroTour from '../../assets/images/services/svc-hero-tour.webp'

const anatomy = [
  { title: 'Simple menu', text: 'Four or five links. No maze.' },
  { title: 'Proof near the top', text: 'A trust line where people look first.' },
  { title: 'A clear headline', text: 'Says what you do and who it is for.' },
  { title: 'Short form', text: 'Name, phone, one question. Nothing more.' },
  { title: 'One main button', text: 'One clear next step, always easy to see.' },
  { title: 'Real photos', text: 'Your work and your team. Not stock.' },
]

const pageTypes = [
  { title: 'Home', text: 'Tells visitors who you are and sends them to the right service.' },
  { title: 'Service page', text: 'Ranks for one service and asks for the call.' },
  { title: 'Location page', text: 'One real page for each town you serve.' },
  { title: 'About', text: 'Shows the people behind the business.' },
  { title: 'Reviews', text: 'Real customer reviews, placed where people decide.' },
  { title: 'Contact', text: 'Makes it easy to call, text or send a request.' },
]

const underTheHood = [
  { title: 'Fast loading', text: 'Light images, clean code. Pages open quickly on a phone.' },
  { title: 'Clean structure', text: 'One main heading per page and clear sections.' },
  { title: 'Schema markup', text: 'Tells Google who you are and where.' },
  { title: 'Forms that reach you', text: 'Email and WhatsApp, at once.' },
  { title: 'Secure by default', text: 'HTTPS on every page.' },
  { title: 'Easy to update', text: 'Change hours, prices and photos yourself.' },
]

const auditCopy = {
  title: 'Let us look at your website. It is free.',
  text: 'Tell us about your business and what you need first. We check your site and your Google listing, then show you what to fix.',
  checks: [
    'A list of what to fix on your site and Google listing',
    'How you compare with your top 3 competitors',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

export default function WebsiteDesignPage() {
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
            <span className="font-semibold text-white">Website design</span>
          </>
        }
        title={
          <>
            Website design for local businesses that
          </>
        }
        accent="Turns Visitors Into Calls"
        text="Custom design, clear pages and your own domain. We design and build fast, clear websites for local service businesses, and make them easy to update."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See our work', href: '/our-work' }}
        aside={
          <figure className="overflow-hidden rounded-[18px] bg-white shadow-[0_24px_44px_-30px_rgba(0,0,0,0.55)]">
            <figcaption className="flex h-[32px] items-center bg-[#edf1fa] px-3 text-[11px] text-[#6b7690]">arviatours.com</figcaption>
            <img data-clip-reveal src={imgHeroTour} alt="Example website designed by PixelXero for a tour business" width="1200" height="750" loading="eager" decoding="async" className="aspect-[1200/750] w-full object-cover" />
          </figure>
        }
      >
        <ul data-stagger className="grid w-full grid-cols-1 gap-3 pt-8 sm:grid-cols-3">
          {[
            ['From $599', 'One-time, fixed price.'],
            ['Live in 4 weeks', 'About 2 hours of your time.'],
            ['You own it', 'Site and domain, in your name.'],
          ].map(([title, text]) => (
            <li key={title} className="flex flex-col rounded-[16px] bg-white/[0.08] px-4 py-3">
              <span className="text-[15px] font-semibold">{title}</span>
              <span className="text-[12.5px] text-white/65">{text}</span>
            </li>
          ))}
        </ul>
      </PageHero>

      <section data-page-reveal className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>Websites we have built</Eyebrow>
            <SectionTitle className="pt-4">
              Anatomy of a website. <span className="text-[#2457ff]">Six things every page needs.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">
              This is how we build the top of every page. Each part has one job, and each one turns a visit into a call.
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

      <section data-page-reveal className="bg-white py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Pages we design</Eyebrow>
            <SectionTitle className="pt-4">
              Every page has <span className="text-[#2457ff]">one clear job.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">
              A website is not one page. We plan each type of page so that every visitor knows what to do next.
            </p>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageTypes.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-[#f4f7ff] p-6">
                <p className="text-[19px] font-bold">{item.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <HowItWorks />

      <section data-page-reveal className="bg-[#06102e] py-[80px] text-white lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Under the hood</Eyebrow>
            <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px]">
              Built right, <span className="text-[#8fb0ff]">not just built pretty.</span>
            </h2>
            <p className="pt-4 max-w-[640px] text-[17px] leading-[28px] text-white/75">
              The parts you cannot see matter just as much to Google and to your visitors.
            </p>
          </div>
          <ul data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {underTheHood.map((item) => (
              <li key={item.title} className="rounded-[20px] bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10">
                <p className="text-[18px] font-semibold">{item.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-white/70">{item.text}</p>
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
