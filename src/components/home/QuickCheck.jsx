import { quickCheck } from '../../data/homeContent.js'
import Reveal from '../ui/Reveal.jsx'
import LeadForm from '../ui/LeadForm.jsx'

export default function QuickCheck() {
  return (
    <section className="quick-check">
      <Reveal className="container quick-check__card">
        <div className="quick-check__intro">
          <h2>{quickCheck.title}</h2>
          <p>{quickCheck.description}</p>
        </div>
        <LeadForm className="quick-check__form" fields={quickCheck.fields} submitLabel={quickCheck.submitLabel} />
      </Reveal>
    </section>
  )
}
