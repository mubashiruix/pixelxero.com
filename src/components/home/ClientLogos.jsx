import { clientLogos } from '../../data/homeContent.js'
import Reveal from '../ui/Reveal.jsx'

export default function ClientLogos() {
  return (
    <section className="client-logos" aria-label="Businesses we work with">
      <Reveal className="container">
        <ul className="client-logos__list">
          {clientLogos.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
