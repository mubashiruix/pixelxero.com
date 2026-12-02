import { CheckCircle2 } from 'lucide-react'
import { industries } from '../../data/homeContent.js'
import { industryBanner } from '../../assets/images/index.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Industries() {
  const { banner } = industries

  return (
    <section className="section section--tinted" id="industries">
      <div className="container">
        <SectionHeading
          eyebrow={industries.eyebrow}
          title={industries.title}
          titleHighlight={industries.titleHighlight}
        />

        <Reveal className="tag-list">
          {industries.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </Reveal>

        <Reveal className="banner">
          <img className="banner__image" src={industryBanner} alt="" />
          <div className="banner__overlay" />
          <div className="banner__content">
            <h3>{banner.title}</h3>
            <ul>
              {banner.points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} />
                  {point}
                </li>
              ))}
            </ul>
            <Button href={banner.cta.href} size="lg" variant="light">
              {banner.cta.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
