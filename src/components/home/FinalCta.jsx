import { ArrowRight } from 'lucide-react'
import { finalCta } from '../../data/homeContent.js'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'

export default function FinalCta() {
  return (
    <section className="final-cta">
      <Reveal className="container final-cta__inner">
        <h2>{finalCta.title}</h2>
        <Button href={finalCta.cta.href} size="lg" variant="light">
          {finalCta.cta.label} <ArrowRight size={18} />
        </Button>
      </Reveal>
    </section>
  )
}
