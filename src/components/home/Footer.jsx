import imgLogo from '../../assets/images/figma/1bcad.png'
import imgSocial1 from '../../assets/images/figma/493d2.svg'
import imgSocial2 from '../../assets/images/figma/5a2a8.svg'
import imgSocial3 from '../../assets/images/figma/b9d8d.svg'
import imgSocial4 from '../../assets/images/figma/ac2f7.svg'

const services = ['Website design', 'Local SEO & AI search', 'Landing pages & CRO', 'Website care & hosting']
const industries = ['Roofing', 'HVAC & plumbing', 'Dentists', 'Law firms', 'Remodelers', 'Construction', 'Real estate', 'Restaurants', 'View all']
const company = ['Our team', 'Our work', 'Pricing', 'Contact']
const socials = [imgSocial1, imgSocial2, imgSocial3, imgSocial4]

export default function Footer() {
  return (
    <div className="content-stretch flex flex-col items-center relative size-full">
      <div className="bg-[#06102e] content-stretch flex flex-col h-[750.292px] items-start overflow-clip relative shrink-0 w-[1440px]">
        <div className="content-stretch flex flex-col items-start pt-[80px] px-[64px] relative shrink-0 w-full">
          <div className="border-[rgba(255,255,255,0.1)] border-b-[0.667px] border-solid content-stretch flex items-center justify-between pb-[56px] relative shrink-0 w-full">
            <div className="content-stretch flex flex-col items-start max-w-[620px] relative shrink-0 w-[620px]">
              <p className="font-semibold leading-[0] relative shrink-0 text-[44px] text-white tracking-[-1.1px] w-[620px]">
                <span className="leading-[48.4px]">{`Ready to be the business `}</span>
                <span className="leading-[48.4px] text-[#8fb0ff]">customers call first?</span>
              </p>
            </div>
            <div data-btn className="bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">Free website &amp; SEO audit</p>
            </div>
          </div>

          <div className="content-stretch flex gap-[40px] h-[446.167px] items-start py-[56px] relative shrink-0 w-[1312px]">
            <div className="content-stretch flex flex-[314.177_0_0] flex-col h-full items-start min-w-px relative">
              <div className="content-stretch flex items-center relative shrink-0 w-full">
                <div className="h-[96px] relative shrink-0 w-[96.26px]">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogo} />
                </div>
              </div>
              <div className="content-stretch flex h-[90.25px] items-center max-w-[320px] pt-[16px] relative shrink-0 w-full">
                <p className="leading-[24.75px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.62)] w-[314.177px]">
                  Websites, local SEO and CRO for local service businesses. One in-house team, one plan, one fair price.
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[62px] items-start pt-[22px] relative shrink-0 w-[314.177px]">
                {socials.map((icon, index) => (
                  <div key={index} className="bg-white content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px]">
                    <div className="relative shrink-0 size-[20px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <FooterColumn title="Services" links={services} width="209.458px" />
            <FooterColumn title="Industries" links={industries} width="209.448px" />
            <FooterColumn title="Company" links={company} width="209.458px" />

            <div className="content-stretch flex flex-[209.458_0_0] flex-col h-full items-start min-w-px relative">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap">Contact</p>
              <div className="content-stretch flex flex-col h-[61px] items-start pt-[16px] relative shrink-0 w-[209.458px]">
                <div className="leading-[0] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.62)] whitespace-nowrap">
                  <p className="leading-[22.5px] mb-0">1309 Coffeen Ave, Ste 1200</p>
                  <p className="leading-[22.5px]">Sheridan, WY 82801, USA</p>
                </div>
              </div>
              <p className="leading-[22.5px] relative shrink-0 pt-[11px] text-[15px] text-[rgba(255,255,255,0.62)] whitespace-nowrap">hello@pixelxero.com</p>
              <p className="leading-[22.5px] relative shrink-0 py-[11px] text-[15px] text-[rgba(255,255,255,0.62)] whitespace-nowrap">WhatsApp us</p>
            </div>
          </div>
        </div>

        <div className="border-[rgba(255,255,255,0.1)] border-solid border-t-[0.667px] content-stretch flex h-[70.667px] items-start justify-between pb-[30px] pt-[24px] px-[64px] relative shrink-0 w-full">
          <p className="leading-[normal] relative shrink-0 text-[13.5px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">© 2026 PixelXero. All rights reserved.</p>
          <div className="content-stretch flex gap-[26px] h-full items-start relative shrink-0">
            {['Privacy policy', 'Terms of service', 'Sitemap'].map((item) => (
              <p key={item} className="leading-[normal] relative shrink-0 text-[13.5px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">{item}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function FooterColumn({ title, links, width }) {
  return (
    <div data-reveal className="content-stretch flex flex-col h-full items-start min-w-px relative" style={{ flex: `0 0 ${width}` }}>
      <p className="font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap">{title}</p>
      {links.map((link, index) => (
        <p
          key={link}
          className={`leading-[22.5px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.62)] whitespace-nowrap ${index === 0 ? 'pt-[16px]' : 'pt-[11px]'}`}
        >
          {link}
        </p>
      ))}
    </div>
  )
}
