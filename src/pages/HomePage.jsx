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

/*
 * Every section is placed at the exact position and size it has in the
 * Figma frame "final" (node 10:3, 1440px wide). Positions are in px from
 * the top-left of the frame.
 */
const sections = [
  { Component: Hero, left: -32, top: 0, width: 1504, height: 970 },
  { Component: QuickCheck, left: 64, top: 1010, width: 1312, height: 137 },
  { Component: ClientLogos, left: 64, top: 1192, width: 1312, height: 104 },
  { Component: Services, left: 0, top: 1356, width: 1440, height: 900 },
  { Component: Industries, left: 0, top: 2256, width: 1440, height: 1056 },
  { Component: WebsiteShowcase, left: 0, top: 3312, width: 1440, height: 1103 },
  { Component: Steps, left: -32, top: 4415, width: 1504, height: 712 },
  { Component: AuditCta, left: -32, top: 5127, width: 1504, height: 564 },
  { Component: Reviews, left: -32, top: 5691, width: 1504, height: 1077 },
  { Component: Team, left: -32, top: 6754, width: 1504, height: 717.375 },
  { Component: Pricing, left: -29, top: 7472, width: 1504, height: 923 },
  { Component: Faq, left: -32, top: 8395, width: 1504, height: 806.792 },
  { Component: FreeReview, left: -32, top: 9202, width: 1504, height: 883.667 },
  { Component: Footer, left: -32, top: 10085.667, width: 1504, height: 750.292 },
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

  // Scroll animations: each section rises into view, and large photos drift slowly as you scroll.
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

        const headings = section.querySelectorAll('.text-\\[48px\\]')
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
    <main ref={pageRef} className="relative mx-auto w-[1440px] h-[10836px] overflow-x-clip">
      {sections.map(({ Component, left, top, width, height }) => (
        <div
          key={Component.name}
          data-section
          className="absolute overflow-hidden"
          style={{ left, top, width, height }}
        >
          <Component lead={lead} updateLead={updateLead} />
        </div>
      ))}
    </main>
  )
}
