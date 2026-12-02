import imgCheckWhite from '../../assets/images/figma/7f7e7.svg'
import imgCheckBlue from '../../assets/images/figma/9b29c.svg'
import imgCheckSmall from '../../assets/images/figma/2a50d.svg'

const websiteFeatures = [
  'A page for every service and town',
  'Custom, mobile-first design',
  'All copywriting included',
  'SEO set up from day one',
  'Leads sent straight to your inbox',
]

const growthFeatures = [
  'Google Business Profile and reviews',
  'Local SEO in every town you serve',
  'AI search optimization',
  'Landing pages when you need them',
  'Care, backups and a monthly report',
]

export default function Pricing() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-[#f6f8fc] h-[984.792px] left-[32px] overflow-clip top-[-39px] w-[1440px]">
        <div className="absolute h-[985.375px] left-0 right-0 top-0">
          <div className="absolute content-stretch flex flex-col items-center left-[64px] right-[64px] top-[112px]">
            <div className="content-stretch flex h-[30px] items-center px-[14px] relative rounded-[999px] shrink-0">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[999px]" />
              <div className="content-stretch flex items-start pr-[8px] relative shrink-0">
                <div className="bg-[#2457ff] relative rounded-[3px] shrink-0 size-[6px]" />
              </div>
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] text-center whitespace-nowrap">Pricing</p>
            </div>
            <div className="content-stretch flex flex-col h-[70px] items-center pt-[18px] relative shrink-0 w-[700px]">
              <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] text-center tracking-[-1.2px] whitespace-nowrap">
                <span className="leading-[51.84px]">{`Simple pricing. `}</span>
                <span className="leading-[51.84px] text-[#2457ff]">No long contracts.</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0">
              <p className="leading-[28.8px] relative shrink-0 text-[#5a6378] text-[18px] text-center w-[520px]">
                Pay once for your website and it is yours. Add the Growth Plan when you are ready.
              </p>
            </div>
          </div>

          <div className="absolute h-[546.042px] left-[64px] right-[64px] top-[284px]">
            <div data-reveal className="absolute content-stretch flex flex-col h-[494.042px] items-start left-[151px] p-[30px] rounded-[24px] top-[52px]" style={{ backgroundImage: "linear-gradient(164.99879159516303deg, rgb(18, 37, 122) 7.735%, rgb(11, 26, 74) 92.265%)" }}>
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[21px] text-white whitespace-nowrap">Website</p>
                <div className="bg-[#2457ff] content-stretch flex h-[26px] items-center px-[12px] relative rounded-[999px] shrink-0">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap">Most popular</p>
                </div>
              </div>
              <div className="h-[80px] relative shrink-0 w-full">
                <div className="absolute content-stretch flex flex-col items-start left-0 opacity-70 top-[57.33px]">
                  <p className="leading-[normal] relative shrink-0 text-[15px] text-white whitespace-nowrap">from</p>
                </div>
                <p className="absolute font-bold leading-[58px] left-[40.07px] text-[58px] text-white top-[22px] tracking-[-2.32px] whitespace-nowrap">$599</p>
                <div className="absolute content-stretch flex flex-col items-start left-[171.91px] opacity-70 top-[57.33px]">
                  <p className="leading-[normal] relative shrink-0 text-[15px] text-white whitespace-nowrap">one-time</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full">
                <p className="leading-[24.025px] relative shrink-0 text-[15.5px] text-[rgba(255,255,255,0.78)] w-[434px]">
                  A custom website on your own domain. Domain and hosting free for the first year.
                </p>
              </div>
              <div className="content-stretch flex flex-[164_0_0] flex-col items-start min-h-px pb-[28px] pt-[22px] relative w-full">
                <div className="border-[rgba(128,140,170,0.25)] border-solid border-t-[0.667px] content-stretch flex flex-col gap-[12px] h-[165.667px] items-start pt-[22px] relative shrink-0 w-full">
                  {websiteFeatures.map((item) => (
                    <div key={item} className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[13px]">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckWhite} />
                      </div>
                      <p className="leading-[normal] relative shrink-0 text-[15.5px] text-white whitespace-nowrap">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div data-btn className="bg-white content-stretch flex h-[54px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0 w-[434px] transition duration-200 hover:bg-[#eaefff]">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-[#0b1a4a] whitespace-nowrap">Get my website</p>
              </div>
            </div>

            <div data-reveal className="absolute content-stretch flex flex-col h-[494.042px] items-start left-[667px] p-[30px] rounded-[24px] top-[52px]">
              <div aria-hidden className="absolute bg-[#eaefff] inset-0 pointer-events-none rounded-[24px]" />
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[21px] whitespace-nowrap">Growth Plan</p>
                <div className="bg-[#eef1f8] content-stretch flex h-[26px] items-center px-[12px] relative rounded-[999px] shrink-0">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[#5a6378] text-[12px] whitespace-nowrap">Optional</p>
                </div>
              </div>
              <div className="h-[80px] relative shrink-0 w-full">
                <p className="absolute font-bold leading-[58px] left-0 text-[#0b1430] text-[58px] top-[22px] tracking-[-2.32px] whitespace-nowrap">$199</p>
                <div className="absolute content-stretch flex flex-col items-start left-[122.62px] opacity-70 top-[57.33px]">
                  <p className="leading-[normal] relative shrink-0 text-[#0b1430] text-[15px] whitespace-nowrap">/ month</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-full">
                <p className="leading-[24.025px] relative shrink-0 text-[#5a6378] text-[15.5px] w-[434px]">
                  Everything that brings in more calls, once your site is live. First month free with a new website.
                </p>
              </div>
              <div className="content-stretch flex flex-[164_0_0] flex-col items-start min-h-px pb-[28px] pt-[22px] relative w-full">
                <div className="border-[rgba(128,140,170,0.25)] border-solid border-t-[0.667px] content-stretch flex flex-col gap-[12px] h-[165.667px] items-start pt-[22px] relative shrink-0 w-full">
                  {growthFeatures.map((item) => (
                    <div key={item} className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[13px]">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckBlue} />
                      </div>
                      <p className="leading-[normal] relative shrink-0 text-[#0b1430] text-[15.5px] whitespace-nowrap">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div data-btn className="bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0 w-[434px] transition duration-200 hover:bg-[#1c46d6]">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">Start growing</p>
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.1)]" />
            </div>
          </div>

          <div className="absolute content-stretch flex flex-col items-start left-[64px] pt-[26px] right-[64px] top-[830.04px]">
            <div className="content-stretch flex gap-[30px] h-[17.333px] items-start justify-center relative shrink-0 w-full">
              {['You own your website', 'No setup fees', 'Stop the monthly plan anytime'].map((item) => (
                <div key={item} className="content-stretch flex gap-[8px] h-full items-center relative shrink-0">
                  <div className="relative shrink-0 size-[13px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckSmall} />
                  </div>
                  <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[14.5px] whitespace-nowrap">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
