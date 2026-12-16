import { useState } from 'react'
import imgMubashir from '../../assets/images/team/mubashir-hussain.svg'
import imgRehan from '../../assets/images/team/rehan-bhatti.svg'
import imgMudassir from '../../assets/images/team/mudassir-hussain.svg'
import imgDaniel from '../../assets/images/team/daniel-brooks.svg'
import imgJessica from '../../assets/images/team/jessica-miller.svg'
import imgLinkedIn from '../../assets/images/figma/263bf.svg'
import imgPrev from '../../assets/images/figma/40c76.svg'
import imgNext from '../../assets/images/figma/1b7c5.svg'
import { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { Pill, SectionTitle } from '../ui/Typography.jsx'
import useIsPhone from '../../lib/useIsPhone.js'

const people = [
  { photo: imgMubashir, cutout: true, name: 'Mubashir Hussain', role: 'Founder & CEO', linkedin: 'https://www.linkedin.com/in/mubashiruix/' },
  { photo: imgRehan, name: 'Rehan Bhatti', role: 'Art Director', linkedin: 'https://www.linkedin.com/in/rehanchanofficial/' },
  { photo: imgMudassir, name: 'Mudassir Hussain', role: 'Web Developer & SEO', linkedin: 'https://www.linkedin.com/in/mudassarwebdeveloper/' },
  { photo: imgDaniel, name: 'Daniel Brooks', role: 'SEO & Content Lead' },
  { photo: imgJessica, name: 'Jessica Miller', role: 'Client Success Manager' },
]

// Card layout per position. Phones: one person at a time, photo above text (see the carousel below).
// Tablets (6 columns): three cards on top, then two wider cards side by side, photo-beside-text.
// Desktops (5 columns): every card stacked, photo above text.
function layoutFor(index) {
  if (index < 3) return { span: 'flex-col md:col-span-2 xl:col-span-1', photo: '', text: 'px-[6px] pt-[14px]' }
  if (index === 3) {
    return {
      span: 'flex-col md:col-span-3 md:flex-row md:items-center xl:col-span-1 xl:flex-col xl:items-stretch',
      photo: 'md:w-[44%] xl:w-full',
      text: 'px-[6px] pt-[14px] md:flex-1 md:px-0 md:pt-0 md:pl-[16px] xl:flex-none xl:px-[6px] xl:pt-[14px]',
    }
  }
  return {
    span: 'col-span-2 flex-row items-center md:col-span-3 md:flex-row xl:col-span-1 xl:flex-col xl:items-stretch',
    photo: 'w-[44%] md:w-[44%] xl:w-full',
    text: 'flex-1 pl-[16px] md:pl-[16px] md:pt-0 xl:flex-none xl:px-[6px] xl:pt-[14px]',
  }
}

export default function Team() {
  const [active, setActive] = useState(0)
  const isPhone = useIsPhone()
  const count = people.length
  const go = (next) => setActive(((next % count) + count) % count)

  // Phones show one card, so it takes the first (photo-above) layout.
  const renderCard = (person, index) => {
    const layout = layoutFor(isPhone ? 0 : index)
    return (
      <div
        key={person.name}
        data-reveal
        className={`group relative flex rounded-[24px] bg-white p-[10px] pb-5 drop-shadow-[0px_6px_15px_rgba(11,26,74,0.15)] transition duration-300 ease-out hover:-translate-y-1.5 hover:bg-[#0b1a4a] hover:drop-shadow-[0px_14px_26px_rgba(11,26,74,0.35)] ${layout.span}`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
        <div
          className={`relative aspect-[228/262] shrink-0 overflow-hidden rounded-[16px] [transform:translateZ(0)] transition-colors duration-300 ${
            person.cutout ? 'bg-[#ebf1ff]' : 'bg-[#dce6ff]'
          } ${layout.photo}`}
        >
          <img loading="lazy" decoding="async" alt="" src={person.photo} className="absolute inset-0 size-full object-cover" />
        </div>

        <div className={`flex min-w-0 items-start justify-between gap-2 ${layout.text}`}>
          <div className="flex min-w-0 flex-col items-start">
            <p className="text-[16px] leading-[21px] font-bold text-[#0b1430] transition duration-300 group-hover:text-white sm:text-[17px]">
              {person.name}
            </p>
            <p className="pt-[4px] text-[13.5px] leading-[19px] text-[#5a6378] transition duration-300 group-hover:text-[rgba(255,255,255,0.75)]">
              {person.role}
            </p>
          </div>
          {person.linkedin ? (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} on LinkedIn`}
              className="shrink-0 rounded-[8px] transition duration-300 ease-out hover:scale-110 group-hover:shadow-[0_0_0_2px_rgba(255,255,255,0.9)]"
            >
              <img loading="lazy" decoding="async" alt="" src={imgLinkedIn} className="size-[30px]" />
            </a>
          ) : (
            <img loading="lazy" decoding="async" alt="" src={imgLinkedIn} className="size-[30px] shrink-0" />
          )}
        </div>
      </div>
    )
  }

  return (
    <section id="team" className="bg-white py-[64px] md:py-[80px] lg:py-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Our team</Pill>
          <SectionTitle className="pt-[18px]">
            Meet the people <span className="text-[#2457ff]">who build your website.</span>
          </SectionTitle>
        </div>

        {isPhone ? (
          <div className="mt-[44px] flex flex-col items-center gap-5">
            <div className="w-full max-w-[320px]">{renderCard(people[active], active)}</div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous person"
                className={`relative flex size-[50px] items-center justify-center rounded-[14px] border-2 border-solid border-[rgba(0,0,0,0.92)] bg-white ${liftClass}`}
              >
                <img alt="" src={imgPrev} className="size-[18px]" />
              </button>
              <p className="min-w-[64px] text-center text-[13px] font-semibold tabular-nums tracking-[0.5px] text-[#5a6378]">
                {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </p>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next person"
                className={`flex size-[50px] items-center justify-center rounded-[14px] bg-[#2457ff] ${liftClass} hover:bg-[#1c46d6]`}
              >
                <img alt="" src={imgNext} className="size-[18px]" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-[44px] grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-6 xl:grid-cols-5 xl:gap-[18px]">
            {people.map((person, index) => renderCard(person, index))}
          </div>
        )}
      </Container>
    </section>
  )
}
