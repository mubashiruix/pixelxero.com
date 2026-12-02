import { Play, ArrowRight } from 'lucide-react'
import { testimonials } from '../../data/homeContent.js'
import { testimonialVideoPoster } from '../../assets/images/index.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Stars from '../ui/Stars.jsx'

export default function Testimonials() {
  const { featured, items, ratings } = testimonials

  return (
    <section className="section section--tinted">
      <div className="container">
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          titleHighlight={testimonials.titleHighlight}
          subtitle={testimonials.subtitle}
        />

        <div className="ratings">
          {ratings.map((rating) => (
            <div key={rating.source} className="rating">
              <strong>{rating.score}</strong>
              <Stars />
              <span>{rating.source}</span>
            </div>
          ))}
        </div>

        <div className="testimonials">
          <div className="testimonials__side">
            {items.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.1} className="card quote">
                <Stars />
                <p>“{item.quote}”</p>
                <div className="person">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="video-card">
            <img src={testimonialVideoPoster} alt="Customer video testimonial" />
            <button className="video-card__play" aria-label="Play testimonial video">
              <Play size={24} fill="currentColor" />
            </button>
            <div className="video-card__quote">
              <p>“{featured.quote}”</p>
              <strong>{featured.name}</strong>
              <span>{featured.role}</span>
            </div>
          </Reveal>
        </div>

        <div className="section__footer">
          <Button href={testimonials.cta.href}>
            {testimonials.cta.label} <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  )
}
