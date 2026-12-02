import { useState } from 'react'
import imgImageWebsiteDesignedByPixelXero from '../../assets/images/figma/a6b1e.png'
import imgImageLandingPageDesignedByPixelXero from '../../assets/images/figma/8ca4f.png'
import imgImageWebsiteDesignedAndBuiltByPixelXero from '../../assets/images/figma/d070c.png'
import imgContainer from '../../assets/images/figma/17bbb.png'
import imgIcon from '../../assets/images/figma/40c76.svg'
import imgIcon1 from '../../assets/images/figma/1b7c5.svg'
import imgIcon2 from '../../assets/images/figma/50f98.svg'
import imgIcon3 from '../../assets/images/figma/6e91a.svg'
import imgIcon4 from '../../assets/images/figma/a7aab.svg'
import imgIcon5 from '../../assets/images/figma/cc327.svg'
import imgIcon6 from '../../assets/images/figma/ae446.svg'
import imgIcon7 from '../../assets/images/figma/41e44.svg'
import imgIcon8 from '../../assets/images/figma/daf5a.svg'
import imgIcon9 from '../../assets/images/figma/d5cfe.svg'
import imgIcon10 from '../../assets/images/figma/11c79.svg'
import imgIcon11 from '../../assets/images/figma/3b425.svg'
import imgIcon12 from '../../assets/images/figma/a14d1.svg'
import imgIcon13 from '../../assets/images/figma/0f2c7.svg'
import imgIcon14 from '../../assets/images/figma/78e23.svg'
import imgIcon15 from '../../assets/images/figma/474e2.svg'
import imgIcon16 from '../../assets/images/figma/c7f51.svg'

const CARD_STEP = 444
const MAX_OFFSET = 7

export default function ServicesSection() {
  const [offset, setOffset] = useState(0)
  const go = (next) => setOffset(Math.max(0, Math.min(MAX_OFFSET, next)))

  return (
    <div className="bg-[#f6f8fc] relative size-full">
      <div className="absolute h-[947.521px] left-0 right-0 top-[0.33px]">
        <div className="absolute content-stretch flex h-[90.333px] items-end justify-between left-[64px] right-[64px] top-[112px]">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[974.042px]">
            <div className="h-[22.333px] relative shrink-0 w-full">
              <div className="absolute content-stretch flex gap-[10px] items-center left-0 top-[6.33px]">
                <div className="bg-gradient-to-r from-[#2457ff] h-[2px] relative rounded-[2px] shrink-0 to-[#25c4ff] w-[18px]" />
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] tracking-[1.04px] uppercase whitespace-nowrap">
                  What we do
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[68px] items-start pt-[16px] relative shrink-0 w-[974.042px]">
              <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] tracking-[-1.2px] whitespace-nowrap">
                <span className="leading-[51.84px]">{`Everything you need to `}</span>
                <span className="leading-[51.84px] text-[#2457ff]">get found and get calls.</span>
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0">
            <button type="button" onClick={() => go(offset - 1)} disabled={offset === 0} aria-label="Previous services" className="border-2 border-[rgba(0,0,0,0.92)] border-solid content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[50px] transition duration-200 hover:scale-105 disabled:opacity-40 disabled:hover:scale-100">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[14px]" />
              <div className="relative shrink-0 size-[18px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
            </button>
            <button type="button" onClick={() => go(offset + 1)} disabled={offset === MAX_OFFSET} aria-label="Next services" className="bg-[#2457ff] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[50px] transition duration-200 hover:scale-105 hover:bg-[#1c46d6] disabled:opacity-40 disabled:hover:scale-100">
              <div className="relative shrink-0 size-[18px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
            </button>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out" style={{ transform: `translateX(${-offset * CARD_STEP}px)` }}>
        <div className="absolute content-stretch drop-shadow-[0px_6px_10px_rgba(11,26,74,0.2)] flex flex-col items-start left-[64px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="h-[260px] overflow-clip relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="absolute bg-white content-stretch flex flex-col h-[278px] items-start left-0 overflow-clip rounded-[14px] shadow-[0px_40px_70px_-24px_rgba(0,0,0,0.6)] top-0 w-[400px]">
              <div className="bg-[#f1f3f8] content-stretch flex gap-[6px] h-[30px] items-center px-[12px] relative shrink-0 w-full">
                <div className="bg-[#ff5f57] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="bg-[#febc2e] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="bg-[#28c840] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="content-stretch flex items-start pl-[12px] relative shrink-0">
                  <div className="bg-white content-stretch flex flex-col items-start px-[10px] py-[3px] relative rounded-[6px] shrink-0">
                    <p className="font-normal leading-[normal] relative shrink-0 text-[#6b7280] text-[11px] whitespace-nowrap">
                      palmerestimating.com
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-[248px] relative shrink-0 w-full">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWebsiteDesignedByPixelXero} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Website design
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                A fast website that works on phones. It shows what you do and makes it easy to call you.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute drop-shadow-[0px_6px_10px_rgba(11,26,74,0.2)] h-[492px] left-[508px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="absolute h-[260px] left-[12px] overflow-clip right-[12px] rounded-[18px] top-[12px]" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="absolute bg-[#eae7df] h-[260px] left-0 overflow-clip top-0 w-[400px]">
              <div className="absolute bg-[#cfe6c8] h-[80px] left-[18px] rounded-[8px] top-[120px] w-[110px]" />
              <div className="absolute bg-[#cfe6c8] h-[70px] left-[300px] rounded-[8px] top-[20px] w-[90px]" />
              <div className="absolute bg-[#a9d3f5] h-[120px] left-[230px] rounded-[77.46px] top-[180px] w-[200px]" />
              <div className="absolute bg-white h-[14px] left-0 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)] top-[78px] w-[400px]" />
              <div className="absolute bg-[#fbe9a6] h-[14px] left-0 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)] top-[158px] w-[400px]" />
              <div className="absolute bg-white h-[260px] left-[150px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)] top-0 w-[14px]" />
              <div className="absolute bg-white h-[260px] left-[290px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)] top-0 w-[14px]" />
              <div className="absolute flex h-[137.443px] items-center justify-center left-[-21.45px] top-[84.38px] w-[507.457px]">
                <div className="-rotate-14 flex-none">
                  <div className="bg-white h-[12px] relative shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)] w-[520px]" />
                </div>
              </div>
              <p className="absolute font-medium leading-[normal] left-[19.86px] text-[#6b7280] text-[10px] top-[62px] whitespace-nowrap">
                Oak Ave
              </p>
              <p className="absolute font-medium leading-[normal] left-[180.03px] text-[#6b7280] text-[10px] top-[142px] whitespace-nowrap">
                Main St
              </p>
              <div className="absolute flex h-[28px] items-center justify-center left-[307.81px] top-[92px] w-[12px]">
                <div className="flex-none rotate-90">
                  <div className="content-stretch flex flex-col items-start relative">
                    <p className="font-medium leading-[normal] relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
                      5th St
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute flex items-center justify-center left-[91.79px] size-[42.426px] top-[89.79px]">
                <div className="-rotate-45 flex-none">
                  <div className="bg-[#ea4335] drop-shadow-[0px_8px_7px_rgba(0,0,0,0.5)] relative rounded-br-[15px] rounded-tl-[15px] rounded-tr-[15px] size-[30px]">
                    <div className="absolute bg-[#b31412] left-[10px] rounded-[5px] size-[10px] top-[10px]" />
                  </div>
                </div>
              </div>
              <div className="absolute flex items-center justify-center left-[225.44px] size-[31.113px] top-[35.44px]">
                <div className="-rotate-45 flex-none">
                  <div className="bg-[#ea4335] drop-shadow-[0px_8px_7px_rgba(0,0,0,0.5)] opacity-90 relative rounded-br-[11px] rounded-tl-[11px] rounded-tr-[11px] size-[22px]">
                    <div className="absolute bg-[#b31412] left-[7px] rounded-[4px] size-[8px] top-[7px]" />
                  </div>
                </div>
              </div>
              <div className="absolute flex items-center justify-center left-[313.44px] size-[31.113px] top-[123.44px]">
                <div className="-rotate-45 flex-none">
                  <div className="bg-[#ea4335] drop-shadow-[0px_8px_7px_rgba(0,0,0,0.5)] opacity-90 relative rounded-br-[11px] rounded-tl-[11px] rounded-tr-[11px] size-[22px]">
                    <div className="absolute bg-[#b31412] left-[7px] rounded-[4px] size-[8px] top-[7px]" />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white content-stretch flex flex-col items-start left-[18.09px] px-[14px] py-[10px] rounded-[10px] top-[190.83px] w-[166px]">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                    Your Business
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center pt-[2px] relative shrink-0 w-full">
                  <div className="content-stretch flex gap-px items-center relative shrink-0 w-full">
                    <div className="relative shrink-0 size-[11px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                    </div>
                    <div className="relative shrink-0 size-[11px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                    </div>
                    <div className="relative shrink-0 size-[11px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                    </div>
                    <div className="relative shrink-0 size-[11px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                    </div>
                    <div className="relative shrink-0 size-[11px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                    </div>
                    <p className="font-normal leading-[normal] relative shrink-0 text-[#5f6368] text-[11.5px] whitespace-nowrap">
                      5.0 · Open now
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col items-start left-[12px] pt-[26px] px-[22px] right-[12px] top-[272px]">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Local SEO
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                Show up on Google Maps in every town you serve, so people near you find you first.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_6px_10px_rgba(11,26,74,0.2)] flex flex-col items-start left-[952px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="content-stretch flex h-[260px] items-center justify-center overflow-clip px-[22px] relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[14px] relative rounded-[14px] shrink-0 w-[356px]">
              <div className="content-stretch flex gap-[8px] h-[34px] items-center px-[12px] relative rounded-[999px] shrink-0 w-full">
                <div aria-hidden className="absolute bg-[rgba(255,255,255,0)] inset-0 pointer-events-none rounded-[999px]" />
                <div className="relative shrink-0 size-[16px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#0b1430] text-[12.5px] whitespace-nowrap">
                    roof repair dallas
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_#e1e6f0]" />
              </div>
              <div className="content-stretch flex flex-col h-[70px] items-start pb-[8px] pr-[40px] pt-[18px] relative shrink-0 w-[324px]">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11px] whitespace-nowrap">
                    carterroofing.com
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#1a5fd0] text-[14px] whitespace-nowrap">
                    Roof Repair Dallas | Carter Roofing
                  </p>
                </div>
                <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                  Free quotes. Same-day callbacks. 127 reviews.
                </p>
                <div className="absolute bg-[#e3ecff] content-stretch flex flex-col items-start left-[296.21px] px-[8px] py-[2px] rounded-[999px] top-[22.17px]">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[#2457ff] text-[11px] whitespace-nowrap">
                    #1
                  </p>
                </div>
              </div>
              <div className="border-[#eef1f7] border-solid border-t-[0.667px] content-stretch flex flex-col items-start opacity-70 pr-[40px] py-[8px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11px] whitespace-nowrap">
                    otherroofing.com
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#1a5fd0] text-[14px] whitespace-nowrap">
                    Roofing Services
                  </p>
                </div>
                <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                  We offer roofing in Texas…
                </p>
                <div className="absolute bg-[#eef1f7] content-stretch flex flex-col items-start left-[294.97px] px-[8px] py-[2px] rounded-[999px] top-[12.33px]">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[#5a6482] text-[11px] whitespace-nowrap">
                    #7
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                SEO services
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                We help you rank higher on Google for the words your customers type.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_6px_10px_rgba(11,26,74,0.2)] flex flex-col items-start left-[1396px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="h-[260px] overflow-clip relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="absolute bg-white content-stretch flex flex-col h-[240px] items-start left-[24px] overflow-clip rounded-[12px] shadow-[0px_24px_40px_-18px_rgba(11,26,74,0.5)] top-[28px] w-[376px]">
              <div className="bg-[#f1f3f8] content-stretch flex gap-[6px] h-[30px] items-center px-[12px] relative shrink-0 w-full">
                <div className="bg-[#ff5f57] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="bg-[#febc2e] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="bg-[#28c840] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="content-stretch flex items-start pl-[12px] relative shrink-0">
                  <div className="bg-white content-stretch flex flex-col items-start px-[10px] py-[3px] relative rounded-[6px] shrink-0">
                    <p className="font-normal leading-[normal] relative shrink-0 text-[#6b7280] text-[11px] whitespace-nowrap">
                      uphomepage.com/quote
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-[210px] relative shrink-0 w-full">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageLandingPageDesignedByPixelXero} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Landing page design
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                One focused page for one offer. Built to turn a click into a call or a quote request.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_24px_25px_rgba(11,26,74,0.35)] flex flex-col items-start left-[1840px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="content-stretch flex h-[260px] items-center justify-center overflow-clip px-[22px] relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="bg-white content-stretch drop-shadow-[0px_20px_20px_rgba(11,26,74,0.4)] flex flex-col items-start px-[16px] py-[14px] relative rounded-[14px] shrink-0 w-[356px]">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[127px]">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                    Visitors who call
                  </p>
                  <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                    <div className="font-bold h-[26px] relative shrink-0 text-[22px] tracking-[-0.44px] w-full whitespace-nowrap">
                      <p className="absolute leading-[normal] left-[0.21px] text-[#0b1430] top-[-0.5px]">{`2.1% `}</p>
                      <p className="absolute leading-[normal] left-[50.62px] text-[#9db3e8] top-[-0.5px]">
                        →
                      </p>
                      <p className="absolute leading-[0] left-[74.18px] text-[#0b1430] top-[-0.5px]">
                        <span className="leading-[normal]">{` `}</span>
                        <span className="leading-[normal] text-[#2457ff]">6.8%</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#e6f4ea] content-stretch flex flex-col items-start px-[9px] py-[3px] relative rounded-[999px] shrink-0">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[#2e7d46] text-[11.5px] whitespace-nowrap">
                    +224%
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[8px] h-[96px] items-end pt-[12px] relative shrink-0 w-[324px]">
                <div className="bg-[#d5e1ff] flex-[39_0_0] h-[18px] min-w-px relative rounded-bl-[3px] rounded-br-[3px] rounded-tl-[6px] rounded-tr-[6px]" />
                <div className="bg-[#d5e1ff] flex-[39_0_0] h-[24px] min-w-px relative rounded-bl-[3px] rounded-br-[3px] rounded-tl-[6px] rounded-tr-[6px]" />
                <div className="bg-[#d5e1ff] flex-[39_0_0] h-[29px] min-w-px relative rounded-bl-[3px] rounded-br-[3px] rounded-tl-[6px] rounded-tr-[6px]" />
                <div className="bg-[#d5e1ff] flex-[39_0_0] h-[39px] min-w-px relative rounded-bl-[3px] rounded-br-[3px] rounded-tl-[6px] rounded-tr-[6px]" />
                <div className="bg-[#8faeff] flex-[39_0_0] h-[49px] min-w-px relative rounded-bl-[3px] rounded-br-[3px] rounded-tl-[6px] rounded-tr-[6px]" />
                <div className="bg-[#8faeff] flex-[39_0_0] h-[60px] min-w-px relative rounded-bl-[3px] rounded-br-[3px] rounded-tl-[6px] rounded-tr-[6px]" />
                <div className="bg-[#4f7bff] flex-[39_0_0] h-[76px] min-w-px relative rounded-bl-[3px] rounded-br-[3px] rounded-tl-[6px] rounded-tr-[6px]" />
              </div>
              <div className="content-stretch flex h-[19px] items-start justify-between pt-[6px] relative shrink-0 w-[324px]">
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#8a93ad] text-[11px] whitespace-nowrap">
                    Before
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#8a93ad] text-[11px] whitespace-nowrap">
                    After our changes
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Conversion rate optimization
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                We fix what stops visitors from calling, so more of them become customers.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_24px_25px_rgba(11,26,74,0.35)] flex flex-col items-start left-[2284px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="content-stretch flex h-[260px] items-center justify-center overflow-clip px-[22px] relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="bg-white content-stretch drop-shadow-[0px_20px_20px_rgba(11,26,74,0.4)] flex flex-col items-start px-[16px] py-[14px] relative rounded-[14px] shrink-0 w-[356px]">
              <div className="bg-[#f2f5fb] content-stretch flex gap-[8px] h-[34px] items-center px-[12px] relative rounded-[999px] shrink-0 w-full">
                <div className="bg-[#9db3e8] relative rounded-[4px] shrink-0 size-[8px]" />
                <p className="font-normal leading-[normal] relative shrink-0 text-[#3b4460] text-[12.5px] whitespace-nowrap">
                  Best roofer near me in Dallas?
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[140px] items-start pt-[12px] relative shrink-0 w-[324px]">
                <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[26px]" style={{ backgroundImage:"linear-gradient(135deg, rgb(79, 123, 255) 0%, rgb(37, 196, 255) 100%)" }}>
                  <p className="font-bold leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap">
                    AI
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[206px]">
                  <div className="content-stretch flex flex-col h-[16px] items-start pt-[2px] relative shrink-0 w-[206px]">
                    <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[12px] whitespace-nowrap">
                      Here are the top-rated options:
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full">
                    <div className="bg-[#eef3ff] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[10px] shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                          1. Carter Roofing
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[3px] items-center relative shrink-0 w-full">
                        <div className="relative shrink-0 size-[11px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
                        </div>
                        <div className="relative shrink-0 size-[11px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
                        </div>
                        <div className="relative shrink-0 size-[11px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
                        </div>
                        <div className="relative shrink-0 size-[11px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
                        </div>
                        <div className="relative shrink-0 size-[11px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
                        </div>
                        <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                          4.9 · Same-day quotes
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start py-[6px] relative shrink-0 w-full">
                    <div className="bg-[#f6f7fa] content-stretch flex flex-col items-start opacity-70 px-[10px] py-[8px] relative rounded-[10px] shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                          2. Another Roofing Co.
                        </p>
                      </div>
                      <div className="content-stretch flex items-center relative shrink-0 w-full">
                        <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                          4.5 rating
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                AI search optimization
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                People now ask AI who to call. We help your business get named in those answers.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_24px_25px_rgba(11,26,74,0.35)] flex flex-col items-start left-[2728px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="content-stretch flex h-[260px] items-center justify-center overflow-clip px-[22px] relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="bg-white content-stretch drop-shadow-[0px_20px_20px_rgba(11,26,74,0.4)] flex flex-col items-start px-[16px] py-[14px] relative rounded-[14px] shrink-0 w-[356px]">
              <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full">
                <div className="bg-[#e3ecff] content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[999px] shrink-0">
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[11.5px] whitespace-nowrap">
                    All
                  </p>
                </div>
                <div className="bg-[#f2f5fb] content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[999px] shrink-0">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                    Google Ads
                  </p>
                </div>
                <div className="bg-[#f2f5fb] content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[999px] shrink-0">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                    Facebook
                  </p>
                </div>
                <div className="bg-[#f2f5fb] content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[999px] shrink-0">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[11.5px] whitespace-nowrap">
                    Email
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[10px] h-[37px] items-center pb-[6px] pt-[16px] relative shrink-0 w-[324px]">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[66px]">
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[12.5px] whitespace-nowrap">
                    Google Ads
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[47px]">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[12.5px] whitespace-nowrap">
                    38 leads
                  </p>
                </div>
                <div className="bg-gradient-to-r from-[#8faeff] h-[8px] relative rounded-[99px] shrink-0 to-[#4f7bff] w-[253px]" />
              </div>
              <div className="content-stretch flex gap-[10px] items-center py-[6px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[90px]">
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[12.5px] whitespace-nowrap">
                    Facebook
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[52px]">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[12.5px] whitespace-nowrap">
                    21 leads
                  </p>
                </div>
                <div className="bg-gradient-to-r from-[#8faeff] h-[8px] relative rounded-[99px] shrink-0 to-[#4f7bff] w-[149px]" />
              </div>
              <div className="content-stretch flex gap-[10px] items-center py-[6px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[90px]">
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[12.5px] whitespace-nowrap">
                    Email
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[52px]">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[12.5px] whitespace-nowrap">
                    12 leads
                  </p>
                </div>
                <div className="bg-gradient-to-r from-[#8faeff] h-[8px] relative rounded-[99px] shrink-0 to-[#4f7bff] w-[91px]" />
              </div>
              <div className="content-stretch flex flex-col items-center pt-[6px] relative shrink-0 w-full">
                <div className="border-[#dce3f1] border-dashed border-t-[0.667px] content-stretch flex items-center justify-between pt-[10px] relative shrink-0 w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <p className="font-normal leading-[normal] relative shrink-0 text-[#5a6482] text-[12px] whitespace-nowrap">
                      This month
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[15px] whitespace-nowrap">
                      71 new leads
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon11} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Digital marketing
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                Ads, social media and email that bring you new leads every month.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_24px_25px_rgba(11,26,74,0.35)] flex flex-col items-start left-[3172px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="h-[260px] overflow-clip relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="absolute bg-white content-stretch drop-shadow-[0px_20px_20px_rgba(11,26,74,0.5)] flex flex-col items-start left-[20px] pb-[8px] pt-[14px] px-[16px] rounded-[14px] top-[25.83px] w-[360px]">
              <div className="border-[#eef0f4] border-b-[0.667px] border-solid content-stretch flex items-center justify-between pb-[8px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[14.5px] whitespace-nowrap">
                    Website health
                  </p>
                </div>
                <div className="bg-[#e6f4ea] content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[999px] shrink-0">
                  <div className="bg-[#188038] relative rounded-[3.5px] shrink-0 size-[7px]" />
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#188038] text-[12px] whitespace-nowrap">
                    All good
                  </p>
                </div>
              </div>
              <div className="border-[#f1f3f6] border-b-[0.667px] border-solid content-stretch flex gap-[12px] items-center py-[9px] relative shrink-0 w-full">
                <div className="bg-[#e6f4ea] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[24px]">
                  <div className="relative shrink-0 size-[12px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[141px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                      Website is online
                    </p>
                  </div>
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5f6368] text-[12px] whitespace-nowrap">
                    99.98% uptime this month
                  </p>
                </div>
              </div>
              <div className="border-[#f1f3f6] border-b-[0.667px] border-solid content-stretch flex gap-[12px] items-center py-[9px] relative shrink-0 w-full">
                <div className="bg-[#e6f4ea] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[24px]">
                  <div className="relative shrink-0 size-[12px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[80px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                      Backup done
                    </p>
                  </div>
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5f6368] text-[12px] whitespace-nowrap">
                    Today, 3:12 AM
                  </p>
                </div>
              </div>
              <div className="border-[#f1f3f6] border-b-[0.667px] border-solid content-stretch flex gap-[12px] items-center py-[9px] relative shrink-0 w-full">
                <div className="bg-[#e6f4ea] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[24px]">
                  <div className="relative shrink-0 size-[12px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[104px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                      Security scan
                    </p>
                  </div>
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5f6368] text-[12px] whitespace-nowrap">
                    No problems found
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-center py-[9px] relative shrink-0 w-full">
                <div className="bg-[#e6f4ea] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[24px]">
                  <div className="relative shrink-0 size-[12px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[128px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                      Updates
                    </p>
                  </div>
                  <p className="font-normal leading-[normal] relative shrink-0 text-[#5f6368] text-[12px] whitespace-nowrap">
                    Everything is up to date
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Website care
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                We host your site, keep it safe and updated, and fix problems fast.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_24px_25px_rgba(11,26,74,0.35)] flex flex-col items-start left-[3616px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="h-[260px] overflow-clip relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="absolute bg-white content-stretch flex flex-col h-[240px] items-start left-[24px] overflow-clip rounded-[12px] shadow-[0px_24px_40px_-18px_rgba(11,26,74,0.5)] top-[28px] w-[376px]">
              <div className="bg-[#f1f3f8] content-stretch flex gap-[6px] h-[30px] items-center px-[12px] relative shrink-0 w-full">
                <div className="bg-[#ff5f57] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="bg-[#febc2e] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="bg-[#28c840] relative rounded-[4.5px] shrink-0 size-[9px]" />
                <div className="content-stretch flex items-start pl-[12px] relative shrink-0">
                  <div className="bg-white content-stretch flex flex-col items-start px-[10px] py-[3px] relative rounded-[6px] shrink-0">
                    <p className="font-normal leading-[normal] relative shrink-0 text-[#6b7280] text-[11px] whitespace-nowrap">
                      packandpackaging.com
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-[210px] relative shrink-0 w-full">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWebsiteDesignedAndBuiltByPixelXero} />
              </div>
            </div>
            <div className="absolute bg-[#0f1a3d] content-stretch drop-shadow-[0px_14px_13px_rgba(6,16,46,0.7)] flex gap-[10px] h-[40px] items-center left-[224.97px] px-[14px] rounded-[12px] top-[202px]">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0">
                <div className="bg-[#2457ff] relative rounded-[5px] shrink-0 size-[14px]" />
                <div className="bg-[#25c4ff] relative rounded-[5px] shrink-0 size-[14px]" />
                <div className="bg-[#bcd0ff] relative rounded-[5px] shrink-0 size-[14px]" />
                <div className="bg-[#0b1430] relative rounded-[5px] shrink-0 size-[14px]" />
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <p className="font-bold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                  Aa
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#7fa3ff] text-[13px] whitespace-nowrap">{`</>`}</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Design and development
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                Custom design and clean code, built around your brand and your customers.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_24px_25px_rgba(11,26,74,0.35)] flex flex-col items-start left-[4060px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="h-[260px] overflow-clip relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="absolute h-[260px] left-0 top-0 w-[400px]">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgContainer} />
                <div className="absolute bg-gradient-to-t from-[rgba(11,20,48,0.7)] inset-0 to-[rgba(11,20,48,0.3)]" />
              </div>
              <div className="absolute bg-[rgba(79,123,255,0.9)] content-stretch flex items-center justify-center left-[170px] overflow-clip rounded-[30px] shadow-[0px_0px_0px_8px_rgba(255,255,255,0.22)] size-[60px] top-[100px]">
                <div className="content-stretch flex items-start pl-[3px] relative shrink-0">
                  <div className="relative shrink-0 size-[22px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon14} />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex gap-[10px] items-center left-[20px] top-[228.83px] w-[360px]">
                <div className="bg-gradient-to-r flex-[326_0_0] from-[38%] from-white h-[4px] min-w-px relative rounded-[99px] to-[38%] to-[rgba(255,255,255,0.35)]" />
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <p className="font-normal leading-[normal] relative shrink-0 text-[11.5px] text-white whitespace-nowrap">
                    0:24
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon15} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Video
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                Short videos of your work and your team. They build trust before the first call.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        <div className="absolute content-stretch drop-shadow-[0px_24px_25px_rgba(11,26,74,0.35)] flex flex-col items-start left-[4504px] pb-[28px] pt-[12px] px-[12px] rounded-[24px] top-[246.33px] w-[424px] transition duration-300 ease-out hover:-translate-y-1.5 pointer-events-auto">
          <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
          <div className="content-stretch flex gap-[14px] h-[260px] items-end justify-center overflow-clip pt-[24px] px-[22px] relative rounded-[18px] shrink-0 w-full" style={{ backgroundImage:"linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)" }}>
            <div className="bg-[#0b1430] content-stretch flex flex-col h-[226px] items-start pt-[7px] px-[7px] relative rounded-tl-[24px] rounded-tr-[24px] shrink-0 w-[150px]">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div className="bg-[#26325e] h-[5px] relative rounded-[9px] shrink-0 w-[44px]" />
              </div>
              <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                <div className="bg-white content-stretch flex flex-col gap-[8px] h-[219px] items-start px-[10px] py-[12px] relative rounded-tl-[18px] rounded-tr-[18px] shrink-0 w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                      Book a visit
                    </p>
                  </div>
                  <div className="bg-[#f2f6ff] content-stretch flex gap-[8px] items-center px-[8px] py-[7px] relative rounded-[10px] shrink-0 w-full">
                    <div className="bg-[#4f7bff] relative rounded-[7px] shrink-0 size-[22px]" />
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[70px]">
                      <div className="h-[14.688px] relative shrink-0 w-full">
                        <p className="absolute font-semibold leading-[14.375px] left-0 text-[#0b1430] text-[11.5px] top-[-0.15px] whitespace-nowrap">
                          Roof repair
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-normal leading-[13.125px] relative shrink-0 text-[#7a839e] text-[10.5px] w-[70px]">
                          Tomorrow, 10:00 AM
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f2f6ff] content-stretch flex gap-[8px] items-center px-[8px] py-[7px] relative rounded-[10px] shrink-0 w-full">
                    <div className="bg-[#25c4ff] relative rounded-[7px] shrink-0 size-[22px]" />
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[70px]">
                      <div className="h-[28.875px] relative shrink-0 w-full">
                        <p className="absolute font-semibold leading-[14.375px] left-0 text-[#0b1430] text-[11.5px] top-[-0.27px] w-[70px]">
                          Free inspection
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-normal leading-[13.125px] relative shrink-0 text-[#7a839e] text-[10.5px] whitespace-nowrap">
                          Fri, 2:30 PM
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#4f7bff] content-stretch flex h-[28px] items-center px-[14px] relative rounded-[10px] shrink-0 w-full">
                    <p className="font-semibold leading-[normal] relative shrink-0 text-[11.5px] text-white whitespace-nowrap">
                      Confirm booking
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#0b1430] content-stretch flex flex-col h-[196px] items-start pt-[7px] px-[7px] relative rounded-tl-[24px] rounded-tr-[24px] shrink-0 w-[150px]">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div className="bg-[#26325e] h-[5px] relative rounded-[9px] shrink-0 w-[44px]" />
              </div>
              <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                <div className="bg-white content-stretch flex flex-col gap-[8px] h-[189px] items-start px-[10px] py-[12px] relative rounded-tl-[18px] rounded-tr-[18px] shrink-0 w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[13px] whitespace-nowrap">
                      Your jobs
                    </p>
                  </div>
                  <div className="bg-[#f2f6ff] content-stretch flex gap-[8px] items-center px-[8px] py-[7px] relative rounded-[10px] shrink-0 w-full">
                    <div className="bg-[#6db784] relative rounded-[7px] shrink-0 size-[22px]" />
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[59px]">
                      <div className="h-[14.688px] relative shrink-0 w-full">
                        <p className="absolute font-semibold leading-[14.375px] left-[0.21px] text-[#0b1430] text-[11.5px] top-[-0.08px] whitespace-nowrap">
                          Done
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-normal leading-[13.125px] relative shrink-0 text-[#7a839e] text-[10.5px] whitespace-nowrap">
                          Gutter clean
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f2f6ff] content-stretch flex gap-[8px] items-center px-[8px] py-[7px] relative rounded-[10px] shrink-0 w-full">
                    <div className="bg-[#4f7bff] relative rounded-[7px] shrink-0 size-[22px]" />
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[60px]">
                      <div className="h-[14.688px] relative shrink-0 w-full">
                        <p className="absolute font-semibold leading-[14.375px] left-[0.06px] text-[#0b1430] text-[11.5px] top-[-0.08px] whitespace-nowrap">
                          On the way
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-normal leading-[13.125px] relative shrink-0 text-[#7a839e] text-[10.5px] whitespace-nowrap">
                          ETA 20 min
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[26px] px-[22px] relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]">
              <div aria-hidden className="absolute bg-[#f2f6ff] inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[34px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col h-[48px] items-start pt-[18px] relative shrink-0 w-[356px]">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] tracking-[-0.5px] whitespace-nowrap">
                Mobile apps
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className="font-normal leading-[25.6px] relative shrink-0 text-[#5a6378] text-[16px] w-[356px]">
                Simple apps for booking, jobs and customers. Built for iPhone and Android.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
        </div>
        </div>
        <div className="absolute content-stretch flex h-[58px] items-start justify-center left-[64px] pt-[4px] top-[777.52px] w-[1312px]">
          <div className="border border-[rgba(0,0,0,0.18)] border-solid content-stretch flex h-[54px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0">
            <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[14px]" />
            <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[16px] whitespace-nowrap">
              See all services
            </p>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_#2457ff]" />
          </div>
        </div>
      </div>
    </div>
  );
}
