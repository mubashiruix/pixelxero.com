import imgRajPatel from '../../assets/images/figma/ca58f.png'
import imgSarah from '../../assets/images/figma/de5e9.png'
import imgAmanda from '../../assets/images/figma/8c8d0.png'
import imgGoogleLogo from '../../assets/images/figma/43cac.svg'
import imgStarGoogle from '../../assets/images/figma/93da1.svg'
import imgTrustpilotLogo from '../../assets/images/figma/7612a.svg'
import imgStarTrustpilot from '../../assets/images/figma/47366.svg'
import imgQuoteFeatured from '../../assets/images/figma/369aa.svg'
import imgStarsCard from '../../assets/images/figma/350cf.svg'
import imgQuoteSmall from '../../assets/images/figma/d4e1d.svg'
import imgStarsSmall from '../../assets/images/figma/732e4.svg'
import imgPrevArrow from '../../assets/images/figma/73ede.svg'
import imgNextArrow from '../../assets/images/figma/0de5d.svg'

const starRow = (src, count, className) =>
  Array.from({ length: count }, (_, i) => (
    <div key={i} className={className}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={src} />
    </div>
  ))

export default function Reviews() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-[#f4f6fb] h-[1063px] left-[32px] overflow-clip top-0 w-[1440px]">
        <div className="absolute content-stretch flex flex-col items-center left-[64px] right-[64px] top-[71px]">
          <div className="content-stretch flex h-[30px] items-center px-[14px] relative rounded-[999px] shrink-0">
            <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[999px]" />
            <div className="content-stretch flex items-start pr-[8px] relative shrink-0">
              <div className="bg-[#2457ff] relative rounded-[3px] shrink-0 size-[6px]" />
            </div>
            <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] text-center whitespace-nowrap">Reviews</p>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.18)]" />
          </div>
          <div className="content-stretch flex flex-col h-[70px] items-center pt-[18px] relative shrink-0 w-[907px]">
            <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] text-center tracking-[-1.2px] whitespace-nowrap">
              <span className="leading-[51.84px]">{`Local business owners `}</span>
              <span className="leading-[51.84px] text-[#2457ff]">love working with us.</span>
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0">
            <p className="leading-[28.8px] relative shrink-0 text-[#5a6378] text-[18px] text-center w-[560px]">
              See what our clients say about their experience and the results they got.
            </p>
          </div>
          <div className="content-stretch flex gap-[14px] h-[96.531px] items-start pt-[26px] relative shrink-0 w-[500.396px]">
            <div className="content-stretch flex gap-[14px] h-full items-center pl-[16px] pr-[22px] py-[12px] relative rounded-[16px] shrink-0">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[28px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGoogleLogo} />
              </div>
              <div className="h-[46.531px] relative shrink-0 w-[120.406px]">
                <p className="-translate-x-1/2 absolute font-bold leading-[31.2px] left-[19.5px] text-[#0b1430] text-[26px] text-center top-0 whitespace-nowrap">5.0</p>
                <div className="absolute content-stretch flex gap-px items-start left-[46.41px] top-0">
                  {starRow(imgStarGoogle, 5, 'relative shrink-0 size-[14px]')}
                </div>
                <p className="-translate-x-1/2 absolute leading-[normal] left-[60.2px] text-[#5a6378] text-[12.5px] text-center top-[31.2px] whitespace-nowrap">on Google</p>
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
            </div>
            <div className="h-full relative rounded-[16px] shrink-0 w-[285.99px]">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[16px]" />
              <div className="absolute h-[25px] left-[16px] overflow-clip top-[22.77px] w-[104px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrustpilotLogo} />
              </div>
              <p className="-translate-x-1/2 absolute font-bold leading-[31.2px] left-[153px] text-[#0b1430] text-[26px] text-center top-[12px] whitespace-nowrap">4.9</p>
              <div className="absolute content-stretch flex gap-px h-[16px] items-start left-[182.99px] top-[14px]">
                {starRow(imgStarTrustpilot, 5, 'relative shrink-0 size-[16px]')}
              </div>
              <p className="-translate-x-1/2 absolute leading-[normal] left-[218.99px] text-[#5a6378] text-[12.5px] text-center top-[36.2px] whitespace-nowrap">on Trustpilot</p>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
            </div>
          </div>
        </div>

        <div className="absolute content-stretch flex flex-col items-start left-[64px] pt-[40px] right-[64px] top-[339.53px]">
          <div className="h-[560px] relative shrink-0 w-full">
            <div className="absolute bg-[#0b1a4a] h-[520px] left-[446px] overflow-clip rounded-[26px] shadow-[0px_40px_70px_-36px_rgba(11,26,74,0.7)] top-[20px] w-[420px]">
              <div className="absolute h-[520px] left-0 top-0 w-[420px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRajPatel} />
              </div>
              <div className="absolute h-[520px] left-0 top-0 w-[420px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(6, 16, 46, 0.55) 0%, rgba(6, 16, 46, 0) 28%, rgba(6, 16, 46, 0.2) 48%, rgba(6, 16, 46, 0.92) 100%)" }} />
              <div className="absolute content-stretch flex flex-col items-start left-[22px] top-[20px] w-[132.646px]">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[19px] text-white whitespace-nowrap">Raj Patel</p>
                <p className="leading-[normal] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.8)] whitespace-nowrap">Owner, Patel Roofing</p>
              </div>
              <div className="absolute bg-white content-stretch flex items-center justify-center left-[362px] rounded-[12px] size-[40px] top-[18px]">
                <div className="relative shrink-0 size-[22px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgQuoteFeatured} />
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[22px] top-[347.38px] w-[376px]">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-medium leading-[27.55px] relative shrink-0 text-[19px] text-white w-[376px]">
                    “Our old site never got calls. Now the website brings in most of our new jobs. Very easy to work with.”
                  </p>
                </div>
                <div className="content-stretch flex h-[70px] items-center pt-[16px] relative shrink-0 w-full">
                  <div className="content-stretch flex flex-[285.917_0_0] gap-[2px] items-start min-w-px pb-[28px] pt-[10px] px-[10px] relative">
                    {starRow(imgStarsCard, 5, 'relative shrink-0 size-[16px]')}
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <p className="leading-[normal] relative shrink-0 text-[13.5px] text-[rgba(255,255,255,0.85)] whitespace-nowrap">11/04/2026</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute h-[300px] left-[912px] opacity-65 top-[130px] w-[380px]">
              <div className="absolute content-stretch flex flex-col h-[300px] items-start left-0 p-[26px] rounded-[24px] top-0 w-[380px]">
                <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                  <div className="relative rounded-[23px] shrink-0 size-[46px]">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[23px] size-full" src={imgSarah} />
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[151.323px]">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[16px] whitespace-nowrap">Sarah Rodriguez</p>
                    <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[13px] whitespace-nowrap">Manager, Bayshore Dental</p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-w-px relative">
                    <div className="h-[22px] relative shrink-0 w-[18px]">
                      <div className="absolute left-0 size-[18px] top-0">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgQuoteSmall} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full">
                  <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                    <p className="leading-[26.35px] relative shrink-0 text-[#27304a] text-[17px] w-[328px]">
                      “They wrote it, built it and set up Google for us. All I had to do was approve the pages.”
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0 w-full">
                  <div className="content-stretch flex flex-[238.75_0_0] items-start min-w-px pb-[28px] pt-[10px] px-[10px] relative">
                    <div className="content-stretch flex gap-[3px] items-start relative shrink-0">
                      {starRow(imgStarsSmall, 5, 'relative shrink-0 size-[20px]')}
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[13.5px] whitespace-nowrap">10/21/2026</p>
                  </div>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
              </div>
            </div>

            <div className="absolute h-[300px] left-[20px] opacity-65 top-[130px] w-[380px]">
              <div className="absolute content-stretch flex flex-col h-[300px] items-start left-0 p-[26px] rounded-[24px] top-0 w-[380px]">
                <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                  <div className="relative rounded-[23px] shrink-0 size-[46px]">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[23px] size-full" src={imgAmanda} />
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[161.74px]">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[16px] whitespace-nowrap">Amanda Brooks</p>
                    <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[13px] whitespace-nowrap">Owner, Brooks Landscaping</p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-w-px relative">
                    <div className="h-[22px] relative shrink-0 w-[18px]">
                      <div className="absolute left-0 size-[18px] top-0">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgQuoteSmall} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full">
                  <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                    <p className="leading-[26.35px] relative shrink-0 text-[#27304a] text-[17px] w-[328px]">
                      “Good team. They explained everything in simple words and finished on time.”
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0 w-full">
                  <div className="content-stretch flex flex-[233.615_0_0] items-start min-w-px pb-[28px] pt-[10px] px-[10px] relative">
                    <div className="content-stretch flex gap-[3px] items-start relative shrink-0">
                      {starRow(imgStarsSmall, 5, 'relative shrink-0 size-[20px]')}
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[13.5px] whitespace-nowrap">09/02/2026</p>
                  </div>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
              </div>
            </div>

            <div className="absolute bg-[#0b1a4a] content-stretch flex items-center justify-center left-[416px] rounded-[14px] size-[48px] top-[256px]">
              <div className="relative shrink-0 size-[18px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPrevArrow} />
              </div>
            </div>
            <div className="absolute bg-[#0b1a4a] content-stretch flex items-center justify-center left-[848px] rounded-[14px] size-[48px] top-[256px]">
              <div className="relative shrink-0 size-[18px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNextArrow} />
              </div>
            </div>
          </div>
        </div>
        <div data-btn className="absolute bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center left-[635px] px-[28px] rounded-[14px] top-[949.53px]">
          <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">Get a free audit</p>
        </div>
      </div>
    </div>
  )
}
