import imgCheckWhite from '../../assets/images/figma/7f7e7.svg'
import imgCheckBlue from '../../assets/images/figma/9b29c.svg'
import imgCheckSmall from '../../assets/images/figma/2a50d.svg'
import Container from '../ui/Container.jsx'
import { Pill, SectionTitle } from '../ui/Typography.jsx'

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

const reassurance = ['You own your website', 'No setup fees', 'Stop the monthly plan anytime']

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[#f6f8fc] pt-28 pb-[72px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Pricing</Pill>
          <SectionTitle className="pt-[18px]">
            Simple pricing. <span className="text-[#2457ff]">No long contracts.</span>
          </SectionTitle>
          <p className="max-w-[520px] pt-[14px] text-[18px] leading-[28.8px] text-[#5a6378]">
            Pay once for your website and it is yours. Add the Growth Plan when you are ready.
          </p>
        </div>

        <div className="mt-[52px] flex flex-col items-stretch justify-center gap-[22px] lg:flex-row">
          <div
            data-reveal
            className="relative flex flex-col rounded-[24px] p-[30px] lg:w-[494px] lg:shrink-0"
            style={{
              backgroundImage: 'linear-gradient(164.99879159516303deg, rgb(18, 37, 122) 7.735%, rgb(11, 26, 74) 92.265%)',
            }}
          >
            <div className="flex items-center justify-between">
              <p className="text-[21px] font-semibold text-white">Website</p>
              <span className="flex h-[26px] items-center rounded-full bg-[#2457ff] px-3 text-[12px] font-bold whitespace-nowrap text-white">
                Most popular
              </span>
            </div>
            <PriceLine prefix="from" price="$599" suffix="one-time" light />
            <p className="pt-3 text-[15.5px] leading-[24px] text-[rgba(255,255,255,0.78)]">
              A custom website on your own domain. Domain and hosting free for the first year.
            </p>
            <ul className="mt-[22px] flex flex-1 flex-col gap-3 border-t-[0.667px] border-[rgba(128,140,170,0.25)] pt-[22px]">
              {websiteFeatures.map((item) => (
                <li key={item} className="flex items-center gap-[10px]">
                  <img alt="" src={imgCheckWhite} className="size-[13px] shrink-0" />
                  <span className="text-[15.5px] text-white">{item}</span>
                </li>
              ))}
            </ul>
            <a
              data-btn
              href="#free-audit"
              className="mt-7 flex h-[54px] items-center justify-center rounded-[14px] bg-white px-[28px] text-[16px] font-semibold whitespace-nowrap text-[#0b1a4a] transition duration-200 hover:bg-[#eaefff]"
            >
              Get my website
            </a>
          </div>

          <div data-reveal className="relative flex flex-col rounded-[24px] bg-[#eaefff] p-[30px] lg:w-[494px] lg:shrink-0">
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.1)]" />
            <div className="flex items-center justify-between">
              <p className="text-[21px] font-semibold text-[#0b1430]">Growth Plan</p>
              <span className="flex h-[26px] items-center rounded-full bg-[#eef1f8] px-3 text-[12px] font-bold whitespace-nowrap text-[#5a6378]">
                Optional
              </span>
            </div>
            <PriceLine price="$199" suffix="/ month" />
            <p className="pt-3 text-[15.5px] leading-[24px] text-[#5a6378]">
              Everything that brings in more calls, once your site is live. First month free with a new website.
            </p>
            <ul className="mt-[22px] flex flex-1 flex-col gap-3 border-t-[0.667px] border-[rgba(128,140,170,0.25)] pt-[22px]">
              {growthFeatures.map((item) => (
                <li key={item} className="flex items-center gap-[10px]">
                  <img alt="" src={imgCheckBlue} className="size-[13px] shrink-0" />
                  <span className="text-[15.5px] text-[#0b1430]">{item}</span>
                </li>
              ))}
            </ul>
            <a
              data-btn
              href="#free-audit"
              className="mt-7 flex h-[54px] items-center justify-center rounded-[14px] bg-[#2457ff] px-[28px] text-[16px] font-semibold whitespace-nowrap text-white transition duration-200 hover:bg-[#1c46d6]"
            >
              Start growing
            </a>
          </div>
        </div>

        <ul className="mt-[26px] flex flex-wrap justify-center gap-x-[30px] gap-y-3">
          {reassurance.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <img alt="" src={imgCheckSmall} className="size-[13px]" />
              <span className="text-[14.5px] text-[#5a6378]">{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function PriceLine({ prefix, price, suffix, light = false }) {
  const muted = light ? 'text-white' : 'text-[#0b1430]'
  return (
    <div className="flex items-end gap-2 pt-5">
      {prefix && <span className={`pb-[10px] text-[15px] opacity-70 ${muted}`}>{prefix}</span>}
      <span className={`text-[58px] leading-none font-bold tracking-[-2.32px] whitespace-nowrap ${muted}`}>{price}</span>
      <span className={`pb-[10px] text-[15px] whitespace-nowrap opacity-70 ${muted}`}>{suffix}</span>
    </div>
  )
}
