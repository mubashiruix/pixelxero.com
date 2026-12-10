import './roofing.css'
import IndustryPage from '../IndustryPage.jsx'
import { industries } from '../../lib/industries.js'

// Roofing page: its content (copy, images, steps, pricing, FAQ) comes from the Roofing entry in lib/industries.js,
// and its page styles come from roofing.css next to this file.
const roofing = industries.find((industry) => industry.slug === 'roofing')

export default function RoofingPage() {
  return (
    <div className="roofing-page">
      <IndustryPage industry={roofing} />
    </div>
  )
}
