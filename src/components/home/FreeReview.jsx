import { useState } from 'react'
import imgBackground from '../../assets/images/figma/418f8.png'
import imgMubashir from '../../assets/images/figma/75395.png'
import imgEmail from '../../assets/images/figma/9c408.svg'
import imgWhatsApp from '../../assets/images/figma/233c0.svg'
import imgLocation from '../../assets/images/figma/0397d.svg'
import imgCheck from '../../assets/images/figma/93118.svg'
import FormField from '../ui/FormField.jsx'
import { submitLead } from '../../lib/leads.js'

const services = ['A new website', 'Website redesign', 'Local SEO', 'Not sure yet']

export default function FreeReview({ lead, updateLead }) {
  const [sent, setSent] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    await submitLead(lead)
    setSent(true)
  }

  return (
    <div id="free-audit" className="flex size-full flex-col items-center">
      <div className="relative h-[883.667px] w-[1440px] shrink-0 overflow-clip bg-[#06102e]">
        <img
          alt=""
          src={imgBackground}
          className="pointer-events-none absolute top-0 left-0 h-[883.667px] w-[1440px] object-cover opacity-55"
        />
        <div
          className="absolute top-0 left-0 h-[883.667px] w-[1440px]"
          style={{
            backgroundImage:
              'linear-gradient(106.03136020488971deg, rgba(6, 16, 46, 0.94) 6.1733%, rgba(11, 26, 74, 0.78) 54.383%, rgba(13, 29, 87, 0.69) 74.105%, rgba(15, 34, 104, 0.6) 93.827%)',
          }}
        />

        <div className="absolute top-0 left-0 flex h-[883.667px] w-[1440px] items-start gap-[72px] px-[64px] py-[120px]">
          <div className="relative flex h-full min-w-px flex-[600_0_0] flex-col items-start">
            <div className="flex items-center gap-[10px]">
              <div className="h-[2px] w-[18px] shrink-0 rounded-[2px] bg-gradient-to-r from-[#8fb0ff] to-[#25c4ff]" />
              <p className="text-[13px] font-semibold tracking-[1.04px] whitespace-nowrap text-[#8fb0ff] uppercase">
                Free website &amp; SEO audit
              </p>
            </div>
            <h2 className="w-[600px] pt-[16px] text-[54px] leading-[58.32px] font-semibold tracking-[-1.35px] text-white">
              Let us look at your website. <span className="text-[#8fb0ff]">It is free.</span>
            </h2>
            <p className="w-[520px] pt-[18px] text-[18px] leading-[28.8px] text-[rgba(255,255,255,0.75)]">
              Tell us about your business. We check your website, your Google listing and your competitors. Then we
              show you what to fix.
            </p>

            <div className="flex w-[600px] flex-col gap-[12px] pt-[30px]">
              <ContactRow icon={imgEmail} label="Email us" value="hello@pixelxero.com" />
              <ContactRow icon={imgWhatsApp} label="WhatsApp" value="+1 (307) 555-0182" />
              <ContactRow icon={imgLocation} label="Our office" value="1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA" />
            </div>

            <div className="flex w-[600px] flex-1 flex-col justify-end">
              <div className="relative flex h-[88px] w-full items-center gap-[14px] rounded-[20px] p-[16px]">
                <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] bg-[rgba(255,255,255,0.07)]" />
                <img alt="" src={imgMubashir} className="size-[56px] shrink-0 rounded-[28px] object-cover" />
                <div className="flex flex-col items-start">
                  <p className="text-[16px] font-bold whitespace-nowrap text-white">Mubashir reads every request</p>
                  <p className="text-[14px] whitespace-nowrap text-[rgba(255,255,255,0.7)]">Founder &amp; CEO, PixelXero</p>
                </div>
              </div>
            </div>
          </div>

          <form
            data-reveal
            onSubmit={handleSubmit}
            className="flex h-full w-[640px] shrink-0 flex-col gap-[12px] overflow-clip rounded-[34px] bg-white p-[40px] shadow-[0px_0px_0px_8px_rgba(255,255,255,0.1),0px_60px_100px_-30px_rgba(0,0,0,0.8)]"
          >
            {sent ? (
              <ThankYou />
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <p className="text-[30px] font-semibold tracking-[-0.6px] whitespace-nowrap text-[#0b1430]">
                    Get your free audit
                  </p>
                  <span className="flex h-[30px] items-center rounded-full bg-[#e7f8ee] px-[14px] text-[13px] font-bold whitespace-nowrap text-[#15803d]">
                    100% free
                  </span>
                </div>
                <p className="text-[15px] text-[#5a6378]">Takes 60 seconds. We reply in 1 business day.</p>

                <div className="flex gap-[12px]">
                  <FormField
                    className="min-w-0 flex-1"
                    label="Your name"
                    name="name"
                    value={lead.name}
                    onChange={(event) => updateLead('name', event.target.value)}
                    placeholder="John Carter"
                    autoComplete="name"
                    required
                  />
                  <FormField
                    className="min-w-0 flex-1"
                    label="Business name"
                    name="business"
                    value={lead.business}
                    onChange={(event) => updateLead('business', event.target.value)}
                    placeholder="Carter Roofing"
                    autoComplete="organization"
                  />
                </div>
                <div className="flex gap-[12px]">
                  <FormField
                    className="min-w-0 flex-1"
                    label="Website"
                    name="website"
                    value={lead.website}
                    onChange={(event) => updateLead('website', event.target.value)}
                    placeholder="carterroofing.com"
                    inputMode="url"
                    required
                  />
                  <FormField
                    className="min-w-0 flex-1"
                    label="Phone / WhatsApp"
                    name="phone"
                    type="tel"
                    value={lead.phone}
                    onChange={(event) => updateLead('phone', event.target.value)}
                    placeholder="(555) 123-4567"
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </div>
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={lead.email}
                  onChange={(event) => updateLead('email', event.target.value)}
                  placeholder="john@carterroofing.com"
                  autoComplete="email"
                  required
                />

                <div className="flex flex-col gap-[8px]">
                  <p className="text-[11.5px] font-semibold text-[#5a6378]">What do you need?</p>
                  <div className="flex flex-wrap gap-[8px]">
                    {services.map((service) => (
                      <Chip
                        key={service}
                        label={service}
                        active={lead.service === service}
                        onSelect={() => updateLead('service', service)}
                      />
                    ))}
                  </div>
                </div>

                <FormField
                  label="Anything else? (optional)"
                  name="notes"
                  multiline
                  value={lead.notes}
                  onChange={(event) => updateLead('notes', event.target.value)}
                  placeholder="Tell us about your services and the towns you cover"
                />

                <button
                  type="submit"
                  className="mt-[6px] flex h-[58px] w-full items-center justify-center rounded-[14px] bg-[#2457ff] text-[16px] font-semibold text-white transition duration-200 hover:bg-[#1c46d6]"
                >
                  Send my free audit request
                </button>
                <div className="flex h-[18px] items-center justify-center gap-[6px] text-[13.5px] text-[#5a6378]">
                  <img alt="" src={imgCheck} className="size-[14px]" />
                  <span>Reply in 1 business day</span>
                  <span aria-hidden>·</span>
                  <img alt="" src={imgCheck} className="size-[14px]" />
                  <span>Your info stays private</span>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

function ContactRow({ icon, label, value }) {
  return (
    <div className="relative flex w-full shrink-0 items-center gap-[14px] rounded-[18px] px-[16px] py-[14px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[18px] bg-[rgba(255,255,255,0.08)]" />
      <div className="relative flex size-[48px] shrink-0 items-center justify-center rounded-[14px] bg-white">
        <img alt="" src={icon} className="size-[26px]" />
      </div>
      <div className="relative flex flex-col items-start">
        <p className="text-[12.5px] whitespace-nowrap text-[rgba(255,255,255,0.65)]">{label}</p>
        <p className="text-[16.5px] leading-[22.275px] font-semibold whitespace-nowrap text-white">{value}</p>
      </div>
    </div>
  )
}

function Chip({ label, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`flex h-[44px] items-center rounded-[12px] px-[18px] text-[15px] whitespace-nowrap shadow-[inset_0_0_0_1px_rgba(11,20,48,0.14)] transition duration-200 hover:bg-[#f4f7ff] ${
        active ? 'bg-[#eaf0ff] font-semibold text-[#2457ff]' : 'bg-white font-medium text-[#0b1430]'
      }`}
    >
      {label}
    </button>
  )
}

function ThankYou() {
  return (
    <div role="status" className="flex flex-1 flex-col items-center justify-center gap-[10px] text-center">
      <p className="text-[26px] font-semibold text-[#0b1430]">Thank you!</p>
      <p className="text-[16px] text-[#5a6378]">We got your request. We will reply within 1 business day.</p>
    </div>
  )
}
