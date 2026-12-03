import { useLayoutEffect, useRef, useState } from 'react'
import { attachButtonMotion, gsap, prefersReducedMotion } from '../lib/motion.js'
import Hero from '../components/home/Hero.jsx'
import QuickCheck from '../components/home/QuickCheck.jsx'
import ClientLogos from '../components/home/ClientLogos.jsx'
import Services from '../components/home/Services.jsx'
import Industries from '../components/home/Industries.jsx'
import WebsiteShowcase from '../components/home/WebsiteShowcase.jsx'
import Steps from '../components/home/Steps.jsx'
import AuditCta from '../components/home/AuditCta.jsx'
import Reviews from '../components/home/Reviews.jsx'
import Team from '../components/home/Team.jsx'
import Pricing from '../components/home/Pricing.jsx'
import Faq from '../components/home/Faq.jsx'
import FreeReview from '../components/home/FreeReview.jsx'
import Footer from '../components/home/Footer.jsx'

// The sections stack top to bottom. Each one lays itself out for phone, tablet and desktop.
const sections = [
  Hero,
  QuickCheck,
  ClientLogos,
  Services,
  Industries,
  WebsiteShowcase,
  Steps,
  AuditCta,
  Reviews,
  Team,
  Pricing,
  Faq,
  FreeReview,
  Footer,
]

const emptyLead = {
  name: '',
  business: '',
  website: '',
  email: '',
  phone: '',
  service: 'A new website',
  notes: '',
}

export default function HomePage() {
  // Shared by every form on the page, so details typed in one form carry over to the next.
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (field, value) => setLead((current) => ({ ...current, [field]: value }))

  const pageRef = useRef(null)

  // Scroll animations: each section rises into view, headings and cards stagger in, and large photos drift slowly.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      const sectionEls = gsap.utils.toArray('[data-section]')

      sectionEls.slice(1).forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 70 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 88%', once: true },
          },
        )

        const headings = section.querySelectorAll('[data-heading]')
        if (headings.length) {
          gsap.from(headings, {
            autoAlpha: 0,
            y: 30,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: section, start: 'top 85%', once: true },
          })
        }

        const items = section.querySelectorAll('[data-reveal]')
        if (items.length) {
          gsap.from(items, {
            autoAlpha: 0,
            y: 50,
            scale: 0.96,
            duration: 0.9,
            stagger: 0.12,
            ease: 'back.out(1.2)',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: section, start: 'top 75%', once: true },
          })
        }

        const photos = [...section.querySelectorAll('img')].filter((img) => img.width > 200)
        if (photos.length) {
          gsap.fromTo(
            photos,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        }
      })
    }, pageRef)

    const removeButtonMotion = attachButtonMotion(pageRef.current)

    return () => {
      removeButtonMotion()
      ctx.revert()
    }
  }, [])

  return (
    <main ref={pageRef} className="relative w-full overflow-x-clip">
      {sections.map((Section) => (
        <div key={Section.name} data-section>
          <Section lead={lead} updateLead={updateLead} />
        </div>
      ))}
    </main>
  )
}
