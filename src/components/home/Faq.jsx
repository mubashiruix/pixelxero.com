import { MessageCircle, CalendarDays } from 'lucide-react'
import { faq } from '../../data/homeContent.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Accordion from '../ui/Accordion.jsx'
import Reveal from '../ui/Reveal.jsx'

const contactIcons = [MessageCircle, CalendarDays]

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container faq">
        <Reveal className="faq__aside">
          <SectionHeading
            align="left"
            eyebrow={faq.eyebrow}
            title={faq.title}
            titleHighlight={faq.titleHighlight}
            subtitle={faq.subtitle}
          />
          <div className="faq__contact card">
            <h3>{faq.contact.title}</h3>
            <p>{faq.contact.text}</p>
            <div className="faq__contact-actions">
              {faq.contact.actions.map((action, index) => {
                const Icon = contactIcons[index]
                return (
                  <a key={action.label} className="btn btn--secondary btn--md" href={action.href}>
                    <Icon size={18} />
                    {action.label}
                  </a>
                )
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion items={faq.items} />
        </Reveal>
      </div>
    </section>
  )
}
