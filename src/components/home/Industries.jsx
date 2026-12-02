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

const pillIconClass = 'bg-[#eaf0ff] content-stretch flex items-center justify-center relative rounded-[18px] shrink-0 size-[36px]'
const pillShadow = 'absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-3px_0px_0px_rgba(11,20,48,0.03)]'

function IndustryPill({ className, icon, label, labelClass, active = false }) {
  return (
    <div data-reveal className={`absolute content-stretch flex gap-[10px] h-[52px] items-center pl-[8px] pr-[20px] rounded-[999px] ${className}`}>
      <div aria-hidden className={`absolute inset-0 pointer-events-none rounded-[999px] ${active ? 'bg-[#2457ff]' : 'bg-[#ecf0fc]'}`} />
      <div className={active ? 'bg-[rgba(255,255,255,0.2)] content-stretch flex items-center justify-center relative rounded-[18px] shrink-0 size-[36px]' : pillIconClass}>
        <div className="relative shrink-0 size-[20px]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center relative shrink-0">
        <p className={`font-semibold leading-[normal] relative shrink-0 text-[16px] text-center whitespace-nowrap ${labelClass}`}>{label}</p>
      </div>
      {!active && <div className={pillShadow} />}
    </div>
  )
}

export default function Industries() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute content-stretch flex flex-col items-center left-[64px] right-[64px] top-[64.69px]">
        <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
          <div className="bg-gradient-to-r from-[#2457ff] h-[2px] relative rounded-[2px] shrink-0 to-[#25c4ff] w-[18px]" />
          <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] text-center tracking-[1.04px] uppercase whitespace-nowrap">
            Who we help
          </p>
        </div>
        <div className="content-stretch flex flex-col h-[70px] items-center pt-[18px] relative shrink-0 w-[846px]">
          <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] text-center tracking-[-1.2px] whitespace-nowrap">
            <span className="leading-[51.84px]">{`Websites for `}</span>
            <span className="leading-[51.84px] text-[#2457ff]">every kind of local business.</span>
          </p>
        </div>
        <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0">
          <p className="leading-[28.8px] relative shrink-0 text-[#5a6378] text-[18px] text-center whitespace-nowrap">
            Pick your industry to see how we help.
          </p>
        </div>
      </div>

      <IndustryPill active className="left-[166.17px] top-[237.69px]" icon={imgIcon} label="Roofing" labelClass="text-white" />
      <IndustryPill className="left-[307.66px] top-[237.69px]" icon={imgIcon1} label="HVAC & heating" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[509.51px] top-[237.69px]" icon={imgIcon2} label="Plumbing" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[661.68px] top-[237.69px]" icon={imgIcon3} label="Dentists" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[806.13px] top-[237.69px]" icon={imgIcon4} label="Med spas" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[958.76px] top-[237.69px]" icon={imgIcon5} label="Law firms" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[1113.57px] top-[237.69px]" icon={imgIcon6} label="Remodelers" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[192.7px] top-[299.69px]" icon={imgIcon7} label="Senior & home care" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[418px] top-[299.69px]" icon={imgIcon8} label="Construction" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[597.78px] top-[299.69px]" icon={imgIcon9} label="Truck dispatch" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[788.72px] top-[299.69px]" icon={imgIcon10} label="Real estate" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[953.59px] top-[299.69px]" icon={imgIcon11} label="Health care" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[1121.47px] top-[299.69px]" icon={imgIcon12} label="Fitness" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[528.67px] top-[361.69px]" icon={imgIcon13} label="Food & restaurants" labelClass="text-[#3b4460]" />
      <IndustryPill className="left-[750.08px] top-[361.69px]" icon={imgIcon14} label="Ecommerce" labelClass="text-[#3b4460]" />

      <div className="absolute bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[520px] items-start left-[64px] overflow-clip rounded-[32px] shadow-[0px_40px_70px_-40px_rgba(11,26,74,0.7)] top-[449.69px]">
        <div className="h-[520px] relative shrink-0 w-[1312px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageRoofing} />
        </div>
        <div className="absolute bg-gradient-to-b from-[20%] from-[rgba(6,16,46,0.05)] h-[520px] left-0 to-[82%] to-[rgba(6,16,46,0.9)] top-0 w-[1312px]" />
        <div className="absolute content-stretch flex flex-col items-start left-[44px] top-[168px] w-[1224px]">
          <div className="h-[30px] relative shrink-0 w-full">
            <div className="absolute content-stretch flex h-[30px] items-center left-0 px-[14px] rounded-[999px] top-0">
              <div aria-hidden className="absolute bg-[rgba(255,255,255,0.18)] inset-0 pointer-events-none rounded-[999px]" />
              <p className="font-semibold leading-[normal] relative shrink-0 text-[13px] text-white whitespace-nowrap">Roofing</p>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(255,255,255,0.3)]" />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start max-w-[560px] pt-[16px] relative shrink-0 w-[560px]">
            <p className="font-semibold leading-[44px] relative shrink-0 text-[40px] text-white tracking-[-1px] w-[560px]">
              More roof jobs, from your own town.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] h-[124px] items-start pb-[26px] pt-[18px] relative shrink-0 w-[1224px]">
            {['Free inspection button on every page', 'Pages for each town you serve', 'Photos of your finished roofs'].map((item) => (
              <div key={item} className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
                <div className="relative shrink-0 size-[15px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon15} />
                </div>
                <p className="leading-[normal] relative shrink-0 text-[17px] text-white whitespace-nowrap">{item}</p>
              </div>
            ))}
          </div>
          <div className="h-[54px] relative shrink-0 w-full">
            <div data-btn className="absolute bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center left-0 px-[28px] rounded-[14px] top-0">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">Get a plan for roofing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
