import { ArrowRight } from 'lucide-react'
import { steps } from '../../data/homeContent.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Steps() {
  return (
    <section className="section section--tinted">
      <div className="container">
        <SectionHeading
          eyebrow={steps.eyebrow}
          title={steps.title}
          titleHighlight={steps.titleHighlight}
          subtitle={steps.subtitle}
        />

        <ol className="steps">
          {steps.items.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.1} className="card step">
                <span className="step__number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="section__footer">
          <p>Ready to start?</p>
          <Button href={steps.cta.href} variant="secondary">
            {steps.cta.label} <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  )
}
