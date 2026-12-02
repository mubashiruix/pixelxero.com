import { useState } from 'react'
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

  return (
    <main className="relative mx-auto w-[1440px] h-[10836px] overflow-x-clip">
      {sections.map(({ Component, left, top, width, height }) => (
        <div key={Component.name} className="absolute overflow-hidden" style={{ left, top, width, height }}>
          <Component lead={lead} updateLead={updateLead} />
        </div>
      ))}
    </main>
  )
}
