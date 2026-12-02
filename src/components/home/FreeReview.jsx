import { Mail, Phone, MapPin } from 'lucide-react'
import { freeReview } from '../../data/homeContent.js'
import Reveal from '../ui/Reveal.jsx'
import LeadForm from '../ui/LeadForm.jsx'

const contactIcons = { Email: Mail, Phone: Phone, Address: MapPin }

export default function FreeReview() {
  return (
    <section className="section">
      <div className="container free-review">
        <Reveal className="free-review__info">
          <p className="eyebrow">{freeReview.eyebrow}</p>
          <h2>
            {freeReview.title} <span className="text-accent">{freeReview.titleHighlight}</span>
          </h2>
          <p>{freeReview.description}</p>

          <ul className="contact-list">
            {freeReview.contact.map((item) => {
              const Icon = contactIcons[item.label]
              return (
                <li key={item.label}>
                  <span className="contact-list__icon">
                    <Icon size={18} />
                  </span>
                  <span>{item.value}</span>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="card free-review__form">
          <h3>Get your free review</h3>
          <LeadForm fields={freeReview.fields} submitLabel={freeReview.submitLabel} />
        </Reveal>
      </div>
    </section>
  )
}
