import imgMubashir from '../../assets/images/figma/75395.png'
import imgRehan from '../../assets/images/figma/1e987.png'
import imgMudassir from '../../assets/images/figma/0d21d.png'
import imgDaniel from '../../assets/images/figma/7e55b.png'
import imgJessica from '../../assets/images/figma/3fdb4.png'
import imgLinkedIn from '../../assets/images/figma/263bf.svg'
import Container from '../ui/Container.jsx'
import { Pill, SectionTitle } from '../ui/Typography.jsx'

const people = [
  { photo: imgMubashir, name: 'Mubashir Hussain', role: 'Founder & CEO' },
  { photo: imgRehan, name: 'Rehan Bhatti', role: 'Art Director' },
  { photo: imgMudassir, name: 'Mudassir Hussain', role: 'Web Developer & SEO' },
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

        <div className="mt-[52px] grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-[18px]">
          {people.map((person) => (
            <div
              key={person.name}
              data-reveal
              className="relative flex flex-col rounded-[24px] bg-white p-[10px] pb-4 drop-shadow-[0px_6px_15px_rgba(11,26,74,0.15)] transition duration-300 ease-out hover:-translate-y-1.5 hover:drop-shadow-[0px_14px_26px_rgba(11,26,74,0.22)]"
            >
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
              <div className="relative aspect-[228/262] overflow-hidden rounded-[16px] bg-[#dce6ff]">
                <img alt="" src={person.photo} className="absolute inset-0 size-full object-cover" />
              </div>
              <div className="flex items-start justify-between px-[6px] pt-[14px]">
                <div className="flex min-w-0 flex-col items-start">
                  <p className="text-[16px] font-bold text-[#0b1430] sm:text-[17px]">{person.name}</p>
                  <p className="pt-[2px] text-[13.5px] text-[#5a6378]">{person.role}</p>
                </div>
                <img alt="" src={imgLinkedIn} className="size-[30px] shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
