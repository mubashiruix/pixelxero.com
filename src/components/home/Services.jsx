import { ArrowRight } from 'lucide-react'
import { services } from '../../data/homeContent.js'
import { serviceMockups } from '../../assets/images/index.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow={services.eyebrow}
          title={services.title}
          titleHighlight={services.titleHighlight}
        />

        <div className="services__grid">
          {services.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1} className="card service-card">
              <img className="service-card__image" src={serviceMockups[item.image]} alt="" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="section__footer">
          <a className="text-link" href={services.cta.href}>
            {services.cta.label} <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
