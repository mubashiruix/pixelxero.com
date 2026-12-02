import imgMubashir from '../../assets/images/figma/75395.png'
import imgRehan from '../../assets/images/figma/1e987.png'
import imgMudassir from '../../assets/images/figma/0d21d.png'
import imgDaniel from '../../assets/images/figma/7e55b.png'
import imgJessica from '../../assets/images/figma/3fdb4.png'
import imgLinkedIn from '../../assets/images/figma/263bf.svg'

const people = [
  { photo: imgMubashir, name: 'Mubashir Hussain', role: 'Founder & CEO', left: 0, wide: '134.656px' },
  { photo: imgRehan, name: 'Rehan Bhatti', role: 'Art Director', left: 266, wide: '98.083px' },
  { photo: imgMudassir, name: 'Mudassir Hussain', role: 'Web Developer & SEO', left: 532, wide: '134.573px' },
  { photo: imgDaniel, name: 'Daniel Brooks', role: 'SEO & Content Lead', left: 798, wide: '124.823px' },
  { photo: imgJessica, name: 'Jessica Miller', role: 'Client Success Manager', left: 1064, wide: '145.479px' },
]

export default function Team() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-white h-[717.375px] left-[32px] overflow-clip top-0 w-[1440px]">
        <div className="absolute content-stretch flex flex-col items-start left-0 px-[64px] py-[112px] right-0 top-0">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
            <div className="content-stretch flex h-[30px] items-center px-[14px] relative rounded-[999px] shrink-0">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[999px]" />
              <div className="content-stretch flex items-start pr-[8px] relative shrink-0">
                <div className="bg-[#2457ff] relative rounded-[3px] shrink-0 size-[6px]" />
              </div>
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] text-center whitespace-nowrap">Our team</p>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.18)]" />
            </div>
            <div className="content-stretch flex flex-col h-[70px] items-center pt-[18px] relative shrink-0 w-[842px]">
              <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] text-center tracking-[-1.2px] whitespace-nowrap">
                <span className="leading-[51.84px]">{`Meet the people `}</span>
                <span className="leading-[51.84px] text-[#2457ff]">who build your website.</span>
              </p>
            </div>
          </div>
          <div className="h-[394px] relative shrink-0 w-full">
            {people.map((person, index) => (
              <div
                key={person.name}
                data-reveal
                className={`absolute drop-shadow-[0px_6px_15px_rgba(11,26,74,0.15)] content-stretch flex flex-col items-start pb-[16px] pt-[10px] px-[10px] rounded-[24px] top-[52px] w-[248px] transition duration-300 ease-out hover:-translate-y-1.5 hover:drop-shadow-[0px_14px_26px_rgba(11,26,74,0.22)] ${index === 0 ? 'h-[342px]' : ''}`}
                style={{ left: person.left }}
              >
                <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
                <div className="bg-[#dce6ff] content-stretch flex h-[262px] items-center overflow-clip relative rounded-[16px] shrink-0 w-full">
                  <div className="h-[262px] relative shrink-0 w-[228px]">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={person.photo} />
                  </div>
                </div>
                <div className="content-stretch flex h-[54px] items-center justify-between pt-[14px] px-[6px] relative shrink-0 w-[228px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" style={{ width: person.wide }}>
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[17px] tracking-[-0.17px] whitespace-nowrap">{person.name}</p>
                    <p className="leading-[17.55px] relative shrink-0 text-[#5a6378] text-[13.5px] whitespace-nowrap pt-[2px]">{person.role}</p>
                  </div>
                  <div className="content-stretch flex items-start pt-[3px] relative shrink-0">
                    <div className="h-[34px] relative shrink-0 w-[30px]">
                      <div className="absolute left-0 size-[30px] top-0">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLinkedIn} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
