import { CheckCircle2 } from 'lucide-react'
import { showcase } from '../../data/homeContent.js'
import { websiteShowcase } from '../../assets/images/index.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function WebsiteShowcase() {
  const { feature, thumbnails } = showcase

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} titleHighlight={showcase.titleHighlight} />

        <div className="showcase">
          <Reveal className="showcase__main card">
            <img src={websiteShowcase.main} alt="Example of a local business website" />
            <div className="showcase__info">
              <h3>{feature.title}</h3>
              <ul>
                {feature.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={18} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="chip-row">
                {feature.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="showcase__thumbs">
            {thumbnails.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.08} className="thumb card">
                <img src={websiteShowcase.thumbnails[index]} alt={item.label} />
                <span className="thumb__tag">{item.tag}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
