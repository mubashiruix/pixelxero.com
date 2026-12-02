import { CheckCircle2 } from 'lucide-react'
import { pricing } from '../../data/homeContent.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Pricing() {
  return (
    <section className="section section--tinted" id="pricing">
      <div className="container">
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          titleHighlight={pricing.titleHighlight}
          subtitle={pricing.subtitle}
        />

        <div className="pricing__grid">
          {pricing.plans.map((plan, index) => (
            <Reveal
              key={plan.name}
              delay={index * 0.1}
              className={`card price-card ${plan.highlighted ? 'price-card--highlighted' : ''}`}
            >
              <div className="price-card__header">
                <h3>{plan.name}</h3>
                {plan.badge && <span className="badge">{plan.badge}</span>}
              </div>
              <p className="price-card__description">{plan.description}</p>
              <p className="price-card__price">
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button href={plan.cta.href} variant={plan.highlighted ? 'primary' : 'secondary'} fullWidth>
                {plan.cta.label}
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
