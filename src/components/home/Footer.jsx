import imgLogo from '../../assets/images/figma/1bcad.png'
import imgSocial1 from '../../assets/images/figma/493d2.svg'
import imgSocial2 from '../../assets/images/figma/5a2a8.svg'
import imgSocial3 from '../../assets/images/figma/b9d8d.svg'
import imgSocial4 from '../../assets/images/figma/ac2f7.svg'
import Container from '../ui/Container.jsx'

const services = ['Website design', 'Local SEO & AI search', 'Landing pages & CRO', 'Website care & hosting']
const industries = ['Roofing', 'HVAC & plumbing', 'Dentists', 'Law firms', 'Remodelers', 'Construction', 'Real estate', 'Restaurants', 'View all']
const company = ['Our team', 'Our work', 'Pricing', 'Contact']
const socials = [imgSocial1, imgSocial2, imgSocial3, imgSocial4]
const legal = ['Privacy policy', 'Terms of service', 'Sitemap']

export default function Footer() {
  return (
    <footer className="bg-[#06102e] pt-20">
      <Container>
        <div className="flex flex-col gap-6 border-b border-[rgba(255,255,255,0.1)] pb-14 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-[620px] text-[32px] leading-[1.12] font-semibold tracking-[-0.025em] text-white sm:text-[40px] lg:text-[44px] lg:leading-[48.4px] lg:tracking-[-1.1px]">
            Ready to be the business <span className="text-[#8fb0ff]">customers call first?</span>
          </h2>
          <a
            data-btn
            href="#free-audit"
            className="flex h-[54px] shrink-0 items-center justify-center rounded-[14px] bg-[#2457ff] px-[28px] text-[16px] font-semibold whitespace-nowrap text-white"
          >
            Free website &amp; SEO audit
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-12 py-14 lg:grid-cols-[314px_209px_209px_209px_209px]">
          <div className="col-span-2 flex flex-col items-start lg:col-span-1">
            <img alt="PixelXero" src={imgLogo} className="size-[96px] object-cover" />
            <p className="max-w-[320px] pt-4 text-[15px] leading-[24.75px] text-[rgba(255,255,255,0.62)]">
              Websites, local SEO and CRO for local service businesses. One in-house team, one plan, one fair price.
            </p>
            <div className="flex gap-[10px] pt-[22px]">
              {socials.map((icon, index) => (
                <div key={index} className="flex size-[40px] items-center justify-center rounded-[12px] bg-white">
                  <img alt="" src={icon} className="size-[20px]" />
                </div>
              ))}
            </div>
          </div>

          <FooterColumn title="Services" links={services} />
          <FooterColumn title="Industries" links={industries} />
          <FooterColumn title="Company" links={company} />

          <div data-reveal className="flex flex-col items-start">
            <p className="text-[14px] font-semibold text-white">Contact</p>
            <p className="pt-4 text-[15px] leading-[22.5px] text-[rgba(255,255,255,0.62)]">
              1309 Coffeen Ave, Ste 1200
              <br />
              Sheridan, WY 82801, USA
            </p>
            <a href="mailto:hello@pixelxero.com" className="pt-[11px] text-[15px] leading-[22.5px] text-[rgba(255,255,255,0.62)] hover:text-white">
              hello@pixelxero.com
            </a>
            <p className="pt-[11px] text-[15px] leading-[22.5px] text-[rgba(255,255,255,0.62)]">WhatsApp us</p>
          </div>
        </div>
      </Container>

      <div className="border-t border-[rgba(255,255,255,0.1)]">
        <Container className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13.5px] text-[rgba(255,255,255,0.5)]">© 2026 PixelXero. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-[26px] gap-y-2">
            {legal.map((item) => (
              <p key={item} className="text-[13.5px] text-[rgba(255,255,255,0.5)]">
                {item}
              </p>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div data-reveal className="flex flex-col items-start">
      <p className="text-[14px] font-semibold text-white">{title}</p>
      {links.map((link, index) => (
        <p key={link} className={`text-[15px] leading-[22.5px] text-[rgba(255,255,255,0.62)] ${index === 0 ? 'pt-4' : 'pt-[11px]'}`}>
          {link}
        </p>
      ))}
    </div>
  )
}
