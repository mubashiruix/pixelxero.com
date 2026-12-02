import { CheckCircle2 } from 'lucide-react'
import { auditCta } from '../../data/homeContent.js'
import Reveal from '../ui/Reveal.jsx'
import LeadForm from '../ui/LeadForm.jsx'

export default function AuditCta() {
  return (
    <section className="section" id="audit">
      <div className="container">
        <Reveal className="audit">
          <div className="audit__content">
            <h2>{auditCta.title}</h2>
            <p>{auditCta.description}</p>
            <ul>
              {auditCta.points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="audit__form card">
            <h3>Get your free audit</h3>
            <LeadForm fields={auditCta.fields} submitLabel={auditCta.submitLabel} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
