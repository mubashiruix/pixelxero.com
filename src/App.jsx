import { lazy, Suspense } from 'react'
import HomePage from './pages/HomePage.jsx'
import { findIndustry } from './lib/industries.js'

// Only the page being visited is downloaded: the home page does not load industry code, and vice versa.
// Each page with its own folder (page file + CSS) is routed explicitly; the generic template handles the rest.
const IndustryPage = lazy(() => import('./pages/IndustryPage.jsx'))
const RoofingPage = lazy(() => import('./pages/roofing/RoofingPage.jsx'))
const RealEstatePage = lazy(() => import('./pages/real-estate/RealEstatePage.jsx'))
const ContactPage = lazy(() => import('./pages/contact/ContactPage.jsx'))
const ConstructionPage = lazy(() => import('./pages/industries/construction/ConstructionPage.jsx'))
const DentistsPage = lazy(() => import('./pages/industries/dentists/DentistsPage.jsx'))
const LawFirmPage = lazy(() => import('./pages/industries/law-firm/LawFirmPage.jsx'))
const PlumbingPage = lazy(() => import('./pages/industries/plumbing/PlumbingPage.jsx'))
const RemodelersPage = lazy(() => import('./pages/industries/remodelers/RemodelersPage.jsx'))
const HvacHeatingPage = lazy(() => import('./pages/industries/hvac-heating/HvacHeatingPage.jsx'))

// Industry pages live at /industries/<slug>; everything else is the home page.
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  let page = <HomePage />
  if (path === '/industries/real-estate') page = <RealEstatePage />
  else if (path === '/contact') page = <ContactPage />
  else if (path === '/industries/roofing') page = <RoofingPage />
  else if (path === '/industries/construction') page = <ConstructionPage />
  else if (path === '/industries/dentists') page = <DentistsPage />
  else if (path === '/industries/law-firm') page = <LawFirmPage />
  else if (path === '/industries/plumbing') page = <PlumbingPage />
  else if (path === '/industries/remodelers') page = <RemodelersPage />
  else if (path === '/industries/hvac-heating') page = <HvacHeatingPage />
  else {
    const industry = findIndustry(window.location.pathname)
    if (industry) page = <IndustryPage industry={industry} />
  }
  return <Suspense fallback={null}>{page}</Suspense>
}
