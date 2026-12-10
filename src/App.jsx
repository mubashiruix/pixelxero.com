import HomePage from './pages/HomePage.jsx'
import IndustryPage from './pages/IndustryPage.jsx'
import { findIndustry } from './lib/industries.js'

// Industry pages live at /industries/<slug>; everything else is the home page.
export default function App() {
  const industry = findIndustry(window.location.pathname)
  return industry ? <IndustryPage industry={industry} /> : <HomePage />
}
