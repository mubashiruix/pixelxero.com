import { lazy, Suspense } from 'react'
import HomePage from './pages/HomePage.jsx'
import { findIndustry } from './lib/industries.js'

// Only the page being visited is downloaded: the home page does not load industry code, and vice versa.
// Each page with its own folder (page file + CSS) is routed explicitly; the generic template handles the rest.
const IndustryPage = lazy(() => import('./pages/IndustryPage.jsx'))
const RoofingPage = lazy(() => import('./pages/roofing/RoofingPage.jsx'))
const RealEstatePage = lazy(() => import('./pages/real-estate/RealEstatePage.jsx'))
const ContactPage = lazy(() => import('./pages/contact/ContactPage.jsx'))

// Industry pages live at /industries/<slug>; everything else is the home page.
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  let page = <HomePage />
  if (path === '/industries/real-estate') page = <RealEstatePage />
  else if (path === '/contact') page = <ContactPage />
  else if (path === '/industries/roofing') page = <RoofingPage />
  else {
    const industry = findIndustry(window.location.pathname)
    if (industry) page = <IndustryPage industry={industry} />
  }
  return <Suspense fallback={null}>{page}</Suspense>
}
