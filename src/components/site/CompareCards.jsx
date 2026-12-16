import Container from '../ui/Container.jsx'
import { Eyebrow } from '../ui/Typography.jsx'
import compareSeparate from '../../assets/images/services/compare-separate.webp'
import compareOneTeam from '../../assets/images/services/compare-one-team.webp'
import './compare.css'

const compareSlots = {
  bad: [
    ['cmp-l1', 'cmp-rot-a'], ['cmp-l2', 'cmp-rot-b'], ['cmp-l3', 'cmp-rot-c'], ['cmp-l4', 'cmp-rot-b'],
    ['cmp-l5', 'cmp-rot-a'], ['cmp-l6', 'cmp-rot-c'], ['cmp-l7', 'cmp-rot-a'],
  ],
  good: [
    ['cmp-r1', 'cmp-rot-a'], ['cmp-r2', 'cmp-rot-b'], ['cmp-r3', 'cmp-rot-c'], ['cmp-r4', 'cmp-rot-b'],
    ['cmp-r5', 'cmp-rot-a'], ['cmp-r6', 'cmp-rot-c'], ['cmp-r7', 'cmp-rot-a'],
  ],
}

/**
 * Two comparison cards with chips, used by the service pages. The chips sit in
 * fixed spots on desktop, as in the Figma design. Pass the copy and chip lists.
 */
export default function CompareSection({ heading, badTitle, badBold, goodTitle, goodBold, bad, good, badPhoto = compareSeparate, goodPhoto = compareOneTeam }) {
  return (
    <section data-page-reveal className="bg-[#f4f7ff] py-[64px] md:py-[80px] lg:py-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>Compare your options</Eyebrow>
          <h2 className="pt-4 max-w-[900px] text-[32px] leading-[1.15] font-semibold tracking-[-0.8px] sm:text-[42px] sm:tracking-[-1.1px] lg:max-w-none lg:text-[46px] lg:tracking-[-1.3px]">
            {heading}
          </h2>
        </div>

        <div className="mt-[72px] grid gap-8 min-w-0 md:grid-cols-2 md:gap-6 lg:gap-[24px]">
          <CompareCard tone="bad" title={badTitle} bold={badBold} items={bad} photo={badPhoto} />
          <CompareCard tone="good" title={goodTitle} bold={goodBold} items={good} photo={goodPhoto} />
        </div>
      </Container>
    </section>
  )
}

function CompareCard({ tone, title, bold, items, photo }) {
  const isGood = tone === 'good'
  const background = isGood
    ? 'radial-gradient(ellipse at 50% 100%, rgba(36,87,255,0.6), rgba(36,87,255,0) 60%), linear-gradient(180deg, rgb(7,18,58) 0%, rgb(11,31,102) 100%)'
    : 'radial-gradient(ellipse at 50% 100%, rgba(229,72,77,0.5), rgba(229,72,77,0) 60%), linear-gradient(180deg, rgb(20,9,15) 0%, rgb(42,15,24) 100%)'
  return (
    <div data-page-reveal className={`cmp-card ${isGood ? 'cmp-card-good' : ''} relative h-auto pt-[72px] pb-2 text-white min-[1440px]:pt-0 min-[1440px]:pb-0`}>
      <div data-clip-reveal className="cmp-bg" aria-hidden style={{ background }}>
        <img src={photo} alt="" loading="lazy" decoding="async" className="cmp-photo" />
      </div>

      <span
        aria-hidden
        className={`absolute left-1/2 top-[-32px] z-10 flex size-[64px] -translate-x-1/2 items-center justify-center rounded-[32px] shadow-[0_0_0_8px_#f4f7ff,0_12px_20px_-10px_rgba(6,16,46,0.28)] min-[1440px]:left-[290px] min-[1440px]:translate-x-0 ${
          isGood ? 'bg-gradient-to-b from-[#22c55e] to-[#15803d]' : 'bg-gradient-to-b from-[#c0343a] to-[#7e1d26]'
        }`}
      >
        {isGood ? (
          <svg viewBox="0 0 24 24" className="size-[28px]" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-[24px]" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        )}
      </span>

      <div className="relative px-5 pt-[52px] text-center min-[1440px]:px-0 min-[1440px]:pt-[78px]">
        <h3 className="text-[28px] leading-[1.15] font-light sm:text-[34px] sm:leading-[38px]">
          {title} <span className="block font-bold sm:inline">{bold}</span>
        </h3>
        <p className="pt-5 font-serif text-[20px] italic text-white/75 min-[1440px]:pt-[18px] min-[1440px]:text-[22px]" style={{ fontFamily: 'Georgia, serif' }}>
          You’ll get this:
        </p>
      </div>

      <ul data-stagger className="cmp-chips relative min-[1440px]:absolute">
        {items.map((item, index) => {
          const [place, rotate] = compareSlots[tone][index]
          return (
            <li key={item} className={`cmp-slot ${place}`}>
              <span className={`cmp-chip ${rotate} ${isGood ? 'cmp-chip-good' : 'cmp-chip-bad'}`}>
                <span aria-hidden className={`cmp-icon ${isGood ? 'bg-[#22c55e]' : 'bg-[#e5484d]/30'}`}>
                  {isGood ? (
                    <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="size-[11px]" fill="none" stroke="#ffb3b6" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  )}
                </span>
                {item}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
