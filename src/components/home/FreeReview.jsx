import imgBackground from '../../assets/images/figma/418f8.png'
import imgMubashir from '../../assets/images/figma/75395.png'
import imgEmail from '../../assets/images/figma/9c408.svg'
import imgWhatsApp from '../../assets/images/figma/233c0.svg'
import imgLocation from '../../assets/images/figma/0397d.svg'
import imgCheck from '../../assets/images/figma/93118.svg'

const fields = [
  { label: 'Your name', value: 'John Carter' },
  { label: 'Business name', value: 'Carter Roofing' },
  { label: 'Website', value: 'carterroofing.com' },
  { label: 'Phone / WhatsApp', value: '(555) 123-4567' },
]

export default function FreeReview() {
  return (
    <div className="content-stretch flex flex-col items-center relative size-full">
      <div className="bg-[#06102e] h-[883.667px] overflow-clip relative shrink-0 w-[1440px]">
        <div className="absolute h-[883.667px] left-0 opacity-55 top-0 w-[1440px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBackground} />
        </div>
        <div className="absolute h-[883.667px] left-0 top-0 w-[1440px]" style={{ backgroundImage: "linear-gradient(106.03136020488971deg, rgba(6, 16, 46, 0.94) 6.1733%, rgba(11, 26, 74, 0.78) 54.383%, rgba(13, 29, 87, 0.69) 74.105%, rgba(15, 34, 104, 0.6) 93.827%)" }} />
        <div className="absolute content-stretch flex gap-[72px] h-[883.667px] items-start left-0 px-[64px] py-[120px] top-0 w-[1440px]">
          <div className="content-stretch flex flex-[600_0_0] flex-col h-full items-start min-w-px relative">
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
              <div className="bg-gradient-to-r from-[#8fb0ff] h-[2px] relative shrink-0 to-[#25c4ff] w-[18px]" />
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#8fb0ff] text-[13px] tracking-[1.04px] uppercase whitespace-nowrap">Free website &amp; SEO audit</p>
            </div>
            <div className="content-stretch flex flex-col h-[133px] items-start pt-[16px] relative shrink-0 w-full">
              <p className="font-semibold leading-[0] relative shrink-0 text-[54px] text-white tracking-[-1.35px] w-[600px]">
                <span className="leading-[58.32px]">{`Let us look at your website. `}</span>
                <span className="leading-[58.32px] text-[#8fb0ff]">It is free.</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <p className="leading-[28.8px] relative shrink-0 text-[18px] text-[rgba(255,255,255,0.75)] w-[520px]">
                Tell us about your business. We check your website, your Google listing and your competitors. Then we show you what to fix.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] h-[282px] items-start pt-[30px] relative shrink-0 w-[600px]">
              <ContactRow icon={imgEmail} label="Email us" value="hello@pixelxero.com" labelWidth="156.885px" valueWidth="156.885px" />
              <ContactRow icon={imgWhatsApp} label="WhatsApp" value="+1 (307) 555-0182" labelWidth="138.719px" valueWidth="138.719px" />
              <ContactRow icon={imgLocation} label="Our office" value="1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA" labelWidth="410.844px" valueWidth="410.844px" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-[600px]">
              <div className="content-stretch flex gap-[14px] h-[88px] items-center p-[16px] relative rounded-[20px] shrink-0 w-full">
                <div aria-hidden className="absolute bg-[rgba(255,255,255,0.07)] inset-0 pointer-events-none rounded-[20px]" />
                <div className="relative rounded-[28px] shrink-0 size-[56px]">
                  <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[28px] size-full" src={imgMubashir} />
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[217.094px]">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">Mubashir reads every request</p>
                  <p className="leading-[normal] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] whitespace-nowrap">Founder &amp; CEO, PixelXero</p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(255,255,255,0.14)]" />
              </div>
            </div>
          </div>

          <div className="bg-white content-stretch flex flex-col gap-[12px] h-full items-start overflow-clip p-[40px] relative rounded-[34px] shadow-[0px_0px_0px_8px_rgba(255,255,255,0.1),0px_60px_100px_-30px_rgba(0,0,0,0.8)] shrink-0 w-[640px]">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[30px] tracking-[-0.6px] whitespace-nowrap">Get your free audit</p>
              <div className="bg-[#e7f8ee] content-stretch flex h-[30px] items-center px-[14px] relative rounded-[999px] shrink-0">
                <p className="font-bold leading-[normal] relative shrink-0 text-[#15803d] text-[13px] whitespace-nowrap">100% free</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[16px] items-start relative shrink-0 w-full">
              <div className="absolute content-stretch flex flex-col h-[18px] items-start left-0 top-[-6px] w-[560px]">
                <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[15px] whitespace-nowrap">Takes 60 seconds. We reply in 1 business day.</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
              {fields.slice(0, 2).map((field) => (
                <FormField key={field.label} label={field.label} value={field.value} flex="flex-[242_0_0]" />
              ))}
            </div>
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
              {fields.slice(2).map((field) => (
                <FormField key={field.label} label={field.label} value={field.value} flex="flex-[242_0_0]" />
              ))}
            </div>
            <FormField label="Email" value="john@carterroofing.com" flex="flex-[35_0_0]" fullWidth />
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#5a6378] text-[11.5px] whitespace-nowrap">What do you need?</p>
              <div className="content-stretch flex gap-[8px] h-[52px] items-start pt-[8px] relative shrink-0 w-[560px]">
                <Chip label="A new website" active />
                <Chip label="Website redesign" />
                <Chip label="Local SEO" />
                <Chip label="Not sure yet" />
              </div>
            </div>
            <FormField label="Anything else? (optional)" value="Tell us about your services and the towns you cover" flex="flex-[83.333_0_0]" fullWidth textarea />
            <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0">
              <div className="bg-[#2457ff] content-stretch flex h-[58px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0 w-[560px]">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">Send my free audit request</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[6px] h-[18px] items-center justify-center pt-[2px] relative shrink-0 w-[560px]">
              <img alt="" className="relative shrink-0 size-[14px]" src={imgCheck} />
              <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[13.5px] whitespace-pre">{`Reply in 1 business day  · `}</p>
              <img alt="" className="relative shrink-0 size-[14px]" src={imgCheck} />
              <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[13.5px] whitespace-nowrap">Your info stays private</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ContactRow({ icon, label, value, labelWidth }) {
  return (
    <div className="content-stretch flex gap-[14px] items-center px-[16px] py-[14px] relative rounded-[18px] shrink-0 w-full">
      <div aria-hidden className="absolute bg-[rgba(255,255,255,0.08)] inset-0 pointer-events-none rounded-[18px]" />
      <div className="bg-white content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[48px]">
        <div className="relative shrink-0 size-[26px]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0" style={{ width: labelWidth }}>
        <p className="leading-[normal] relative shrink-0 text-[12.5px] text-[rgba(255,255,255,0.65)] whitespace-nowrap">{label}</p>
        <p className="font-semibold leading-[22.275px] relative shrink-0 text-[16.5px] text-white whitespace-nowrap">{value}</p>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(255,255,255,0.16)]" />
    </div>
  )
}

function FormField({ label, value, flex, fullWidth = false, textarea = false }) {
  return (
    <div className={`content-stretch flex ${flex} flex-col items-start justify-center ${fullWidth ? 'min-h-px w-full' : 'min-w-px'} px-[16px] py-[10px] relative rounded-[14px]`}>
      <div aria-hidden className="absolute bg-[#f4f7ff] inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
        <p className="font-semibold leading-[normal] relative shrink-0 text-[#5a6378] text-[11.5px] whitespace-nowrap">{label}</p>
      </div>
      <div className={`content-stretch flex flex-col ${textarea ? 'h-[70px] min-h-[70px]' : 'h-[21.667px]'} items-start justify-center overflow-clip pt-[3px] relative shrink-0 w-full`}>
        <p className="leading-[normal] relative shrink-0 text-[15.5px] text-[rgba(11,20,48,0.38)] w-full">{value}</p>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.1)]" />
    </div>
  )
}

function Chip({ label, active = false }) {
  return (
    <div className="content-stretch flex h-[44px] items-center px-[18px] relative rounded-[12px] shrink-0">
      <div aria-hidden className={`absolute inset-0 pointer-events-none rounded-[12px] ${active ? 'bg-[#eaf0ff]' : 'bg-white'}`} />
      <p className={`${active ? 'font-semibold text-[#2457ff]' : 'font-medium text-[#0b1430]'} leading-[normal] relative shrink-0 text-[15px] whitespace-nowrap`}>{label}</p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.14)]" />
    </div>
  )
}
