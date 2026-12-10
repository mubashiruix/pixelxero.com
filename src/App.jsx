import { lazy, Suspense } from 'react'
import HomePage from './pages/HomePage.jsx'
import { findIndustry } from './lib/industries.js'

// Only the page being visited is downloaded: the home page does not load industry code, and vice versa.
const IndustryPage = lazy(() => import('./pages/IndustryPage.jsx'))
const RealEstatePage = lazy(() => import('./pages/RealEstatePage.jsx'))

// Industry pages live at /industries/<slug>; everything else is the home page.
// Real estate has its own fully designed page, so it is routed before the generic template.
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  let page = <HomePage />
  if (path === '/industries/real-estate') page = <RealEstatePage />
  else {
    const industry = findIndustry(window.location.pathname)
    if (industry) page = <IndustryPage industry={industry} />
  }
  return <Suspense fallback={null}>{page}</Suspense>
}
