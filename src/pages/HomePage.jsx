import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js'
import Header from '../components/home/Header.jsx'
import Hero from '../components/home/Hero.jsx'
import QuickCheck from '../components/home/QuickCheck.jsx'
import ClientLogos from '../components/home/ClientLogos.jsx'

// Sections below the first screen load as their own chunks, so the first paint needs less JavaScript.
const Services = lazy(() => import('../components/home/Services.jsx'))
const Industries = lazy(() => import('../components/home/Industries.jsx'))
const WebsiteShowcase = lazy(() => import('../components/home/WebsiteShowcase.jsx'))
const Steps = lazy(() => import('../components/home/Steps.jsx'))
const AuditCta = lazy(() => import('../components/home/AuditCta.jsx'))
const Reviews = lazy(() => import('../components/home/Reviews.jsx'))
const Team = lazy(() => import('../components/home/Team.jsx'))
const Pricing = lazy(() => import('../components/home/Pricing.jsx'))
const Faq = lazy(() => import('../components/home/Faq.jsx'))
const FreeReview = lazy(() => import('../components/home/FreeReview.jsx'))
const Footer = lazy(() => import('../components/home/Footer.jsx'))

// The sections stack top to bottom. Each one lays itself out for phone, tablet and desktop.
const sections = [Hero, QuickCheck, ClientLogos, Services, Industries, WebsiteShowcase, Steps, AuditCta, Reviews, Team, Pricing, Faq, FreeReview, Footer]

const emptyLead = {
  name: '',
  business: '',
  website: '',
  email: '',
  phone: '',
  service: 'A new website',
  notes: '',
}

// Scroll animations for one section: it rises into view, headings and cards stagger in, and large photos drift slowly.
function revealSection(section) {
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
      y: 42,
      duration: 1,
      stagger: 0.12,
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
}

// Runs after its section has rendered (including a lazily loaded one), so the animations find their elements.
function RevealOnMount({ targetRef }) {
  useLayoutEffect(() => {
    const section = targetRef.current
    if (!section || prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => revealSection(section), section)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [targetRef])

  return null
}

function PageSection({ Section, first, lead, updateLead }) {
  const ref = useRef(null)
  return (
    <div ref={ref} data-section>
      <Suspense fallback={null}>
        <Section lead={lead} updateLead={updateLead} />
        {!first && <RevealOnMount targetRef={ref} />}
      </Suspense>
    </div>
  )
}

export default function HomePage() {
  // Shared by every form on the page, so details typed in one form carry over to the next.
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (field, value) => setLead((current) => ({ ...current, [field]: value }))

  return (
    <main className="relative w-full overflow-x-clip">
      <Header />
      {sections.map((Section, index) => (
        <PageSection key={index} Section={Section} first={index === 0} lead={lead} updateLead={updateLead} />
      ))}
    </main>
  )
}
