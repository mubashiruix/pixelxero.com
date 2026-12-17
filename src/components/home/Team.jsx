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
import './team.css'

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
  const tilt = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`)
    e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`)
  }
  const untilt = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  // Phones show one card, so it takes the first (photo-above) layout.
  const renderCard = (person, index) => {
    const layout = layoutFor(isPhone ? 0 : index)
    return (
      <div
        key={person.name}
        onMouseMove={tilt}
        onMouseLeave={untilt}
        className={`team-card group relative flex h-full rounded-[24px] bg-white p-[10px] pb-5 drop-shadow-[0px_6px_15px_rgba(11,26,74,0.15)] hover:bg-[#0b1a4a] ${index === 0 ? 'team-founder' : ''} ${layout.span}`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
        <div
          className={`team-photo relative aspect-[228/262] shrink-0 overflow-hidden rounded-[16px] [transform:translateZ(0)] transition-colors duration-300 ${
            person.cutout ? 'bg-[#ebf1ff]' : 'bg-[#dce6ff]'
          } ${layout.photo}`}
        >
          <img loading="lazy" decoding="async" alt={person.name} src={person.photo} className="absolute inset-0 size-full object-cover" />
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[rgba(11,26,74,0.45)] to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
          {index === 0 && (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-[#2457ff] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-[0_6px_16px_rgba(36,87,255,0.5)]">FOUNDER</span>
          )}
        </div>

        <div className={`flex min-w-0 items-start justify-between gap-2 ${layout.text}`}>
          <div className="flex min-w-0 flex-col items-start">
            <p className="text-[16px] leading-[21px] font-bold text-[#0b1430] transition duration-300 group-hover:text-white sm:text-[17px]">
              {person.name}
            </p>
            <p className="mt-[7px] inline-flex rounded-full bg-[#eef3ff] px-2.5 py-1 text-[12px] font-semibold leading-[16px] text-[#2457ff] transition duration-300 group-hover:bg-[rgba(255,255,255,0.14)] group-hover:text-[#9fd8ff]">
              {person.role}
            </p>
          </div>
          {person.linkedin ? (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} on LinkedIn`}
              className="team-linkedin shrink-0 rounded-[8px] group-hover:shadow-[0_0_0_2px_rgba(255,255,255,0.9)]"
            >
              <img loading="lazy" decoding="async" alt="" src={imgLinkedIn} className="size-[30px]" />
            </a>
          ) : null}
        </div>
      </div>
    )
  }

  return (
    <section id="team" className="team-section py-[64px] md:py-[80px] lg:py-[96px]">
      <span aria-hidden className="team-glow team-glow-a" /><span aria-hidden className="team-glow team-glow-b" />
      {['12%|18%','86%|14%','8%|78%','92%|72%','50%|8%'].map((pos,i)=>{const [l,t]=pos.split('|');return <span key={i} aria-hidden className="team-dot" style={{left:l,top:t,animationDelay:`${i*0.6}s`}} />})}
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Our team</Pill>
          <SectionTitle className="pt-[18px]">
            Meet the people <span className="team-shimmer">who build your website.</span>
          </SectionTitle>
          <p data-reveal className="max-w-[560px] pt-4 text-[16px] leading-[26px] text-[#5a6378]">A small in-house team. You talk to the same people from start to finish.</p>
        </div>

        {isPhone ? (
          <div className="mt-[44px] flex flex-col items-center gap-5">
            <div key={active} className="team-phone-card w-full max-w-[320px]">{renderCard(people[active], active)}</div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous person"
                className={`relative flex size-[50px] items-center justify-center rounded-[14px] border-2 border-solid border-[rgba(0,0,0,0.92)] bg-white ${liftClass}`}
              >
                <img alt="" src={imgPrev} className="size-[18px]" />
              </button>
              <div className="flex items-center gap-2 px-1">
                {people.map((person, i) => (
                  <button key={person.name} type="button" onClick={() => setActive(i)} aria-label={`Show ${person.name}`} aria-current={i === active}
                    className={`team-dot-btn h-[9px] rounded-full ${i === active ? 'w-[26px] bg-[#2457ff]' : 'w-[9px] bg-[#c7d4f5]'}`} />
                ))}
              </div>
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
          <div data-stagger className="mt-[44px] grid grid-cols-2 items-stretch gap-3 sm:gap-4 md:grid-cols-6 xl:grid-cols-5 xl:gap-[18px]">
            {people.map((person, index) => renderCard(person, index))}
          </div>
        )}
      </Container>
    </section>
  )
}
