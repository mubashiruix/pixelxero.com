import Reveal from './Reveal.jsx'

/*
 * Eyebrow label, title with a highlighted part, and optional subtitle.
 * Used at the top of almost every home page section.
 */
export default function SectionHeading({ eyebrow, title, titleHighlight, subtitle, align = 'center' }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-heading__title">
        {title} {titleHighlight && <span className="text-accent">{titleHighlight}</span>}
      </h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </Reveal>
  )
}
