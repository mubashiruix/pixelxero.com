import { useState, useRef } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'
import IndustryGrid from '../../components/site/IndustryGrid.jsx'
import Faq from '../../components/home/Faq.jsx'
import { industriesHubFaqs } from '../../components/site/industriesHubFaqs.js'
import imgRoofing from '../../assets/images/industries/roofing/hero.webp'

const also = [
  { name: 'Electricians', href: '/industries/electricians' },
  { name: 'Med spas', href: '/industries/med-spas' },
  { name: 'Landscapers', href: '/industries/landscapers' },
  { name: 'Senior and home care', href: '/contact#free-audit' },
  { name: 'Truck dispatch', href: '/contact#free-audit' },
  { name: 'Health care', href: '/contact#free-audit' },
  { name: 'Fitness', href: '/contact#free-audit' },
  { name: 'Food and restaurants', href: '/contact#free-audit' },
  { name: 'Ecommerce', href: '/contact#free-audit' },
]

const points = [
  {
    title: 'A page for every service',
    text: 'Each service you sell gets its own page, so Google can match it to what people near you search.',
  },
  {
    title: 'Found on Google Maps',
    text: 'Your Google Business Profile, reviews and local SEO set up so nearby customers find you first.',
  },
  {
    title: 'Calls, not just clicks',
    text: 'Click to call on every page and a short quote form, so a visit turns into a real job.',
  },
]

const emptyLead = { name: '', phone: '', website: '', email: '' }

export default function IndustriesHubPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={<span className="font-semibold text-white">Industries</span>}
        title="Websites for Local"
        accent="Service Businesses."
        text="We build websites and local SEO for trades and local services. Pick your industry to see what we would build for you, or ask us about yours."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See your industry', href: '#industries' }}
        aside={
          <img data-clip-reveal fetchPriority="high" decoding="async"
            src={imgRoofing}
            alt="Roofing crew at work, one of the local trades PixelXero builds websites for"
            className="aspect-[4/3] w-full rounded-[28px] object-cover"
          />
        }
      />

      <div className="bg-[#06102e]">
        <IndustryGrid />
      </div>

      <section data-page-reveal className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <Eyebrow>How it works for your trade</Eyebrow>
          <SectionTitle className="pt-4 max-w-[720px]">
            The same simple plan, <span className="text-[#2457ff]">built around your work.</span>
          </SectionTitle>
          <div data-stagger className="mt-10 grid gap-4 md:grid-cols-3">
            {points.map((point) => (
              <div key={point.title} className="rounded-[24px] bg-[#eff2ff] p-6 lg:p-7">
                <p className="text-[20px] font-semibold">{point.title}</p>
                <p className="pt-2 text-[15.5px] leading-[24px] text-[#5a6378]">{point.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[24px] bg-[#06102e] p-6 text-white lg:p-8">
            <p className="text-[22px] font-semibold">Do not see your industry?</p>
            <p className="pt-2 max-w-[720px] text-[15.5px] leading-[24px] text-white/75">
              We also work with these businesses. If customers search for you on Google, the same plan works for you.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {also.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="inline-flex rounded-full bg-white/10 px-4 py-2 text-[14px] font-medium text-white transition hover:bg-white/15"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <div id="faq">
        <Faq items={industriesHubFaqs} />
      </div>

      <AuditCta lead={lead} updateLead={updateLead} />
      <Footer />
    </div>
  )
}
