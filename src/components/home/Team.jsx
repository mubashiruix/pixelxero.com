import imgMubashir from '../../assets/images/figma/75395-cutout.webp'
import imgRehan from '../../assets/images/figma/1e987.webp'
import imgMudassir from '../../assets/images/figma/0d21d.webp'
import imgDaniel from '../../assets/images/figma/7e55b.webp'
import imgJessica from '../../assets/images/figma/3fdb4.webp'
import imgLinkedIn from '../../assets/images/figma/263bf.svg'
import Container from '../ui/Container.jsx'
import { Pill, SectionTitle } from '../ui/Typography.jsx'

const people = [
  { photo: imgMubashir, cutout: true, name: 'Mubashir Hussain', role: 'Founder & CEO', linkedin: 'https://www.linkedin.com/in/mubashiruix/' },
  { photo: imgRehan, name: 'Rehan Bhatti', role: 'Art Director', linkedin: 'https://www.linkedin.com/in/rehanchanofficial/' },
  { photo: imgMudassir, name: 'Mudassir Hussain', role: 'Web Developer & SEO', linkedin: 'https://www.linkedin.com/in/mudassarwebdeveloper/' },
  { photo: imgDaniel, name: 'Daniel Brooks', role: 'SEO & Content Lead' },
  { photo: imgJessica, name: 'Jessica Miller', role: 'Client Success Manager' },
]

export default function Team() {
  return (
    <section id="team" className="bg-white py-[80px] lg:py-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Our team</Pill>
          <SectionTitle className="pt-[18px]">
            Meet the people <span className="text-[#2457ff]">who build your website.</span>
          </SectionTitle>
        </div>

        {/* Two columns on phones (the fifth card spans both), three on tablets, five on desktop. */}
        <div className="mt-[44px] grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-[18px]">
          {people.map((person, index) => {
            // On phones the last card spans both columns and lays its photo beside the text.
            const isLast = index === people.length - 1
            return (
            <div
              key={person.name}
              data-reveal
              className={`group relative rounded-[24px] bg-white p-[10px] pb-5 drop-shadow-[0px_6px_15px_rgba(11,26,74,0.15)] transition duration-300 ease-out hover:-translate-y-1.5 hover:bg-[#0b1a4a] hover:drop-shadow-[0px_14px_26px_rgba(11,26,74,0.35)] ${
                isLast ? 'col-span-2 flex flex-row items-center md:col-span-1 md:flex-col md:items-stretch' : 'flex flex-col'
              }`}
            >
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
              <div className={`relative aspect-[228/262] shrink-0 overflow-hidden rounded-[16px] [transform:translateZ(0)] transition-colors duration-300 ${person.cutout ? 'bg-[#ebf1ff]' : 'bg-[#dce6ff]'} ${isLast ? 'w-[44%] md:w-full' : ''}`}>
                <img loading="lazy" decoding="async" alt="" src={person.photo} className="absolute inset-0 size-full object-cover" />
                {person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} on LinkedIn`}
                    className="absolute right-[10px] bottom-[10px] flex size-[34px] items-center justify-center rounded-[10px] bg-white shadow-[0px_4px_10px_rgba(11,26,74,0.25)] transition duration-300 ease-out hover:scale-110"
                  >
                    <img loading="lazy" decoding="async" alt="" src={imgLinkedIn} className="size-[28px]" />
                  </a>
                )}
              </div>
              <div className={`flex min-w-0 flex-col items-start ${isLast ? 'flex-1 pl-[16px] md:flex-none md:px-[6px] md:pt-[14px]' : 'px-[6px] pt-[14px]'}`}>
                <p className="text-[16px] leading-[21px] font-bold text-[#0b1430] transition duration-300 group-hover:text-white sm:text-[17px]">
                  {person.name}
                </p>
                <p className="pt-[4px] text-[13.5px] leading-[19px] text-[#5a6378] transition duration-300 group-hover:text-[rgba(255,255,255,0.75)]">
                  {person.role}
                </p>
              </div>
            </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
