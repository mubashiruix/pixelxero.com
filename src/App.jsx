import HomePage from './pages/HomePage.jsx'
import IndustryPage from './pages/IndustryPage.jsx'
import RealEstatePage from './pages/RealEstatePage.jsx'
import { findIndustry } from './lib/industries.js'

// Industry pages live at /industries/<slug>; everything else is the home page.
// Real estate has its own fully designed page, so it is routed before the generic template.
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/industries/real-estate') return <RealEstatePage />
  const industry = findIndustry(window.location.pathname)
  return industry ? <IndustryPage industry={industry} /> : <HomePage />
}
