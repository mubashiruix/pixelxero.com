import { useState } from 'react'
import imgBackground from '../../assets/images/figma/418f8.webp'
import imgMubashir from '../../assets/images/figma/75395-navy.webp'
import imgEmail from '../../assets/images/figma/9c408.svg'
import imgWhatsApp from '../../assets/images/figma/233c0.svg'
import imgLocation from '../../assets/images/figma/0397d.svg'
import imgCheck from '../../assets/images/figma/93118.svg'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import FormField from '../ui/FormField.jsx'
import { submitLead } from '../../lib/leads.js'

const services = ['A new website', 'Website redesign', 'Local SEO', 'Not sure yet']

export default function FreeReview({ lead, updateLead }) {
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {

      await submitLead(lead)

      setFailed(false)

      setSent(true)

    } catch {

      setFailed(true)

    }
  }

  return (
    <section id="free-audit" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <img loading="lazy" decoding="async" alt="" src={imgBackground} className="pointer-events-none absolute inset-0 size-full object-cover opacity-55" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(106deg, rgba(6, 16, 46, 0.94) 6%, rgba(11, 26, 74, 0.78) 54%, rgba(13, 29, 87, 0.69) 74%, rgba(15, 34, 104, 0.6) 94%)',
        }}
      />

      <Container className="relative grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:items-start lg:justify-between lg:gap-[72px]">
        <div className="flex min-w-0 flex-col items-start">
          <div className="flex items-center gap-[10px]">
            <span aria-hidden className="h-[2px] w-[18px] shrink-0 rounded-[2px] bg-gradient-to-r from-[#8fb0ff] to-[#25c4ff]" />
            <p className="text-[13px] font-semibold tracking-[1.04px] whitespace-nowrap text-[#8fb0ff] uppercase">
              Free website &amp; SEO audit
            </p>
          </div>
          <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] text-white sm:text-[44px] lg:text-[54px] lg:leading-[58.32px] lg:tracking-[-1.35px]">
            Let us look at your website. <span className="text-[#8fb0ff]">It is free.</span>
          </h2>
          <p className="pt-[18px] text-[17px] leading-[28.8px] text-[rgba(255,255,255,0.75)] lg:max-w-[520px] lg:text-[18px]">
            Tell us about your business. We check your website, your Google listing and your competitors. Then we show
            you what to fix.
          </p>

          <div className="flex w-full flex-col gap-3 pt-[30px]">
            <ContactRow icon={imgEmail} label="Email us" value="mubashir6332@gmail.com" href="mailto:mubashir6332@gmail.com" />
            <ContactRow icon={imgWhatsApp} label="WhatsApp" value="+92 329 7536841" href="https://wa.me/923297536841" />
            <ContactRow icon={imgLocation} label="Our office" value="1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA" />
          </div>

          <div className="relative mt-[30px] flex w-full items-center gap-[14px] rounded-[20px] p-4">
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] bg-[rgba(255,255,255,0.07)]" />
            <img loading="lazy" decoding="async" alt="" src={imgMubashir} className="relative size-[56px] shrink-0 rounded-[28px] object-cover" />
            <div className="relative flex flex-col items-start">
              <p className="text-[16px] font-bold text-white">Mubashir reads every request</p>
              <p className="text-[14px] text-[rgba(255,255,255,0.7)]">Founder &amp; CEO, PixelXero</p>
            </div>
          </div>
        </div>

        <form
          data-reveal
          onSubmit={handleSubmit}
          className="flex min-w-0 flex-col gap-3 overflow-clip rounded-[34px] bg-white p-6 shadow-[0px_0px_0px_8px_rgba(255,255,255,0.1),0px_60px_100px_-30px_rgba(0,0,0,0.8)] sm:p-10"
        >
          {sent && (<p role="status" className="mb-5 rounded-[12px] bg-[#e4f7ec] px-4 py-2.5 text-center text-[14px] font-semibold text-[#0e7a43]">Form submitted</p>)}
          {sent ? (
            <ThankYou />
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[26px] font-semibold tracking-[-0.6px] text-[#0b1430] sm:text-[30px] sm:whitespace-nowrap">
                  Get your free audit
                </p>
                <span className="flex h-[30px] shrink-0 items-center rounded-full bg-[#e7f8ee] px-[14px] text-[13px] font-bold whitespace-nowrap text-[#15803d]">
                  100% free
                </span>
              </div>
              <p className="text-[15px] text-[#5a6378]">Takes 60 seconds. We reply in 1 business day.</p>

              <div className="flex flex-col gap-3 sm:flex-row">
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
              <div className="flex flex-col gap-3 sm:flex-row">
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
                  placeholder="+92 329 7536841"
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

              <div className="flex flex-col gap-2">
                <p className="text-[11.5px] font-semibold text-[#5a6378]">What do you need?</p>
                <div className="flex flex-wrap gap-2">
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

              {failed && <p role="alert" className="mt-4 text-[14px] font-medium text-[#ffb4b4]">Sorry, we could not send your request. Please try again, or email mubashir6332@gmail.com.</p>}

              <Button type="submit" className="mt-1.5 w-full">
                Send my free audit request
              </Button>
              <div className="flex flex-wrap items-center justify-center gap-x-[6px] gap-y-1 pt-1 text-[13.5px] text-[#5a6378]">
                <img loading="lazy" decoding="async" alt="" src={imgCheck} className="size-[14px]" />
                <span>Reply in 1 business day</span>
                <span aria-hidden>·</span>
                <img loading="lazy" decoding="async" alt="" src={imgCheck} className="size-[14px]" />
                <span>Your info stays private</span>
              </div>
            </>
          )}
        </form>
      </Container>
    </section>
  )
}

function ContactRow({ icon, label, value, href }) {
  const content = (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[18px] bg-[rgba(255,255,255,0.08)]" />
      <div className="relative flex size-[48px] shrink-0 items-center justify-center rounded-[14px] bg-white">
        <img loading="lazy" decoding="async" alt="" src={icon} className="size-[26px]" />
      </div>
      <div className="relative flex min-w-0 flex-col items-start">
        <p className="text-[12.5px] text-[rgba(255,255,255,0.65)]">{label}</p>
        <p className="text-[16px] leading-[22px] font-semibold text-white sm:text-[16.5px]">{value}</p>
      </div>
    </>
  )

  const className = 'relative flex w-full items-center gap-[14px] rounded-[18px] px-4 py-[14px]'
  return href ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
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
    <div role="status" className="flex flex-1 flex-col items-center justify-center gap-[10px] py-12 text-center">
      <p className="text-[26px] font-semibold text-[#0b1430]">Thank you!</p>
      <p className="text-[16px] text-[#5a6378]">We got your request. We will reply within 1 business day.</p>
    </div>
  )
}
