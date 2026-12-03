import imgImageRoofing from '../../assets/images/figma/ffe23.png'
import imgIcon from '../../assets/images/figma/033ae.svg'
import imgIcon1 from '../../assets/images/figma/f73be.svg'
import imgIcon2 from '../../assets/images/figma/c6117.svg'
import imgIcon3 from '../../assets/images/figma/49dcf.svg'
import imgIcon4 from '../../assets/images/figma/7e073.svg'
import imgIcon5 from '../../assets/images/figma/978be.svg'
import imgIcon6 from '../../assets/images/figma/18b84.svg'
import imgIcon7 from '../../assets/images/figma/22b46.svg'
import imgIcon8 from '../../assets/images/figma/27e2f.svg'
import imgIcon9 from '../../assets/images/figma/6808e.svg'
import imgIcon10 from '../../assets/images/figma/d84b4.svg'
import imgIcon11 from '../../assets/images/figma/35a5a.svg'
import imgIcon12 from '../../assets/images/figma/c6422.svg'
import imgIcon13 from '../../assets/images/figma/70836.svg'
import imgIcon14 from '../../assets/images/figma/2a8ab.svg'
import imgIcon15 from '../../assets/images/figma/43566.svg'
import Container from '../ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../ui/Typography.jsx'

const pills = [
  { icon: imgIcon, label: 'Roofing', active: true },
  { icon: imgIcon1, label: 'HVAC & heating' },
  { icon: imgIcon2, label: 'Plumbing' },
  { icon: imgIcon3, label: 'Dentists' },
  { icon: imgIcon4, label: 'Med spas' },
  { icon: imgIcon5, label: 'Law firms' },
  { icon: imgIcon6, label: 'Remodelers' },
  { icon: imgIcon7, label: 'Senior & home care' },
  { icon: imgIcon8, label: 'Construction' },
  { icon: imgIcon9, label: 'Truck dispatch' },
  { icon: imgIcon10, label: 'Real estate' },
  { icon: imgIcon11, label: 'Health care' },
  { icon: imgIcon12, label: 'Fitness' },
  { icon: imgIcon13, label: 'Food & restaurants' },
  { icon: imgIcon14, label: 'Ecommerce' },
]

const roofingPoints = ['Free inspection button on every page', 'Pages for each town you serve', 'Photos of your finished roofs']

export default function Industries() {
  return (
    <section id="industries" className="relative bg-white pt-16 pb-[86px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>Who we help</Eyebrow>
          <SectionTitle className="max-w-[846px] pt-[18px]">
            Websites for <span className="text-[#2457ff]">every kind of local business.</span>
          </SectionTitle>
          <p className="pt-[14px] text-[18px] leading-[28.8px] text-[#5a6378]">Pick your industry to see how we help.</p>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-x-3 gap-y-[10px]">
          {pills.map((pill) => (
            <IndustryPill key={pill.label} {...pill} />
          ))}
        </div>

        <div
          className="relative mt-9 flex min-h-[520px] overflow-clip rounded-[32px] shadow-[0px_40px_70px_-40px_rgba(11,26,74,0.7)]"
        >
          <img alt="" src={imgImageRoofing} className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[20%] from-[rgba(6,16,46,0.05)] to-[82%] to-[rgba(6,16,46,0.9)]" />

          <div className="relative flex w-full flex-col items-start justify-end px-6 pt-[140px] pb-10 sm:px-11">
            <span className="flex h-[30px] items-center rounded-full bg-[rgba(255,255,255,0.18)] px-[14px] text-[13px] font-semibold text-white">
              Roofing
            </span>
            <h3 className="max-w-[560px] pt-4 text-[32px] leading-[40px] font-semibold tracking-[-1px] text-white sm:text-[40px] sm:leading-[44px]">
              More roof jobs, from your own town.
            </h3>
            <ul className="flex flex-col gap-[10px] pt-[18px] pb-[26px]">
              {roofingPoints.map((item) => (
                <li key={item} className="flex items-center gap-[10px] text-[17px] text-white">
                  <img alt="" src={imgIcon15} className="size-[15px] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              data-btn
              href="#free-audit"
              className="flex h-[54px] items-center justify-center rounded-[14px] bg-[#2457ff] px-[28px] text-[16px] font-semibold whitespace-nowrap text-white"
            >
              Get a plan for roofing
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}

function IndustryPill({ icon, label, active = false }) {
  return (
    <div
      data-reveal
      className={`relative flex h-[52px] items-center gap-[10px] rounded-full pr-[20px] pl-[8px] ${
        active ? 'bg-[#2457ff]' : 'bg-[#ecf0fc]'
      }`}
    >
      {!active && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0px_-3px_0px_0px_rgba(11,20,48,0.03),inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]"
        />
      )}
      <div
        className={`flex size-[36px] shrink-0 items-center justify-center rounded-[18px] ${
          active ? 'bg-[rgba(255,255,255,0.2)]' : 'bg-[#eaf0ff]'
        }`}
      >
        <img alt="" src={icon} className="size-[20px]" />
      </div>
      <p className={`text-[16px] font-semibold whitespace-nowrap ${active ? 'text-white' : 'text-[#3b4460]'}`}>{label}</p>
    </div>
  )
}
