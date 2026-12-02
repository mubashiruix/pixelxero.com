import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { hero } from '../../data/homeContent.js'
import { heroShots } from '../../assets/images/index.js'
import Button from '../ui/Button.jsx'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__content">
        <motion.span className="hero__badge" variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <CheckCircle2 size={16} />
          {hero.badge}
        </motion.span>

        <motion.h1 className="hero__title" variants={fadeUp} initial="hidden" animate="show" custom={0.1}>
          {hero.titleLine1}
          <span className="hero__title-highlight">{hero.titleHighlight}</span>
        </motion.h1>

        <motion.p className="hero__description" variants={fadeUp} initial="hidden" animate="show" custom={0.2}>
          {hero.description}
        </motion.p>

        <motion.div className="hero__actions" variants={fadeUp} initial="hidden" animate="show" custom={0.3}>
          <Button href={hero.primaryCta.href} size="lg">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} size="lg" variant="light">
            {hero.secondaryCta.label}
          </Button>
        </motion.div>

        <motion.ul className="hero__highlights" variants={fadeUp} initial="hidden" animate="show" custom={0.4}>
          {hero.highlights.map((item) => (
            <li key={item.title} className="hero__highlight">
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      <div className="hero__strip" aria-hidden="true">
        {heroShots.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            alt=""
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.08 }}
          />
        ))}
      </div>
    </section>
  )
}
