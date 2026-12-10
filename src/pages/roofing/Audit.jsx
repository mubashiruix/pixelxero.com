import { useState } from 'react'
import brickHouse from '../../assets/images/industries/roofing/house-brick.webp'
import founder from '../../assets/images/industries/roofing/founder-cutout.webp'
import imgEmail from '../../assets/images/figma/9c408.svg'
import imgWhatsApp from '../../assets/images/figma/233c0.svg'
import imgLocation from '../../assets/images/figma/0397d.svg'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import FormField from '../../components/ui/FormField.jsx'
import { submitLead } from '../../lib/leads.js'

const emptyLead = { name: '', business: '', website: '', phone: '', email: '', need: '', details: '' }

export default function Audit() {
  const [lead, setLead] = useState(emptyLead)
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)

  const update = (field) => (event) => setLead((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {

      await submitLead({ ...lead, industry: 'roofing' })

      setFailed(false)

      setSent(true)

    } catch {

      setFailed(true)

    }
  }

  return (
    <section id="free-audit" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <img loading="lazy" decoding="async" src={brickHouse} alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-25" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#06102e] via-[rgba(6,16,46,0.85)] to-[rgba(6,16,46,0.6)]" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16">
          <div data-page-reveal className="min-w-0">
            <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[1.17px] text-[#8fb0ff] uppercase">
              <span aria-hidden className="h-[2px] w-[18px] rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
              Free website &amp; SEO audit
            </p>
            <h2 className="mt-4 text-[38px] leading-[1.06] font-semibold tracking-[-1.4px] text-white sm:text-[48px] lg:text-[52px]">
              Let us look at your website. <span className="text-[#8fb0ff]">It is free.</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-[17.5px] leading-[28.8px] text-white/80">
              Tell us about your roofing business. We check your website, your Google listing and your competitors. Then we show you what to fix.
            </p>
            <ul className="mt-8 space-y-3">
              <ContactRow icon={imgEmail} label="Email us" value="mubashir6332@gmail.com" href="mailto:mubashir6332@gmail.com" />
              <ContactRow icon={imgWhatsApp} label="WhatsApp" value="+92 329 7536841" href="https://wa.me/923297536841" />
              <ContactRow icon={imgLocation} label="Our office" value="1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, US" />
            </ul>
            <div className="mt-3 flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3">
              <img loading="lazy" decoding="async" src={founder} alt="Mubashir Hussain" className="size-[48px] shrink-0 rounded-[14px] object-cover" />
              <div>
                <p className="text-[16.5px] font-semibold text-white">Mubashir reads every request</p>
                <p className="text-[12.5px] text-white/60">Founder &amp; CEO, PixelXero</p>
              </div>
            </div>
          </div>

          <form data-page-reveal onSubmit={handleSubmit} className="min-w-0 rounded-[30px] bg-white p-6 shadow-[0px_0px_0px_8px_rgba(255,255,255,0.08),0px_60px_100px_-40px_#000000cc] sm:p-9">
            {sent && (<p role="status" className="mb-5 rounded-[12px] bg-[#e4f7ec] px-4 py-2.5 text-center text-[14px] font-semibold text-[#0e7a43]">Form submitted</p>)}
            {sent ? (
              <p className="py-12 text-center text-[20px] font-semibold text-[#0b1430]">Thanks. We reply within 1 business day.</p>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[24px] font-semibold text-[#0b1430] sm:text-[28px]">Get your free audit</p>
                  <span className="rounded-full bg-[#e4f7ec] px-3.5 py-1.5 text-[13px] font-bold text-[#0e7a43]">100% free</span>
                </div>
                <p className="mt-2 text-[15px] text-[#5a6378]">Takes 60 seconds. We reply in 1 business day.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <FormField label="Your name" name="name" value={lead.name} onChange={update('name')} placeholder="John Carter" autoComplete="name" required />
                  <FormField label="Business name" name="business" value={lead.business} onChange={update('business')} placeholder="Carter Roofing & Gutters" />
                  <FormField label="Website" name="website" value={lead.website} onChange={update('website')} placeholder="carterroofing.com" inputMode="url" required />
                  <FormField label="Phone / WhatsApp" name="phone" type="tel" value={lead.phone} onChange={update('phone')} placeholder="+92 329 7536841" autoComplete="tel" inputMode="tel" />
                </div>
                <div className="mt-3 grid gap-3">
                  <FormField label="Email" name="email" type="email" value={lead.email} onChange={update('email')} placeholder="john@carterroofing.com" autoComplete="email" required />
                  <FormField label="What do you need?" name="need" value={lead.need} onChange={update('need')} placeholder="A new website and more storm and repair calls" />
                  <FormField label="Anything else? (optional)" name="details" value={lead.details} onChange={update('details')} placeholder="Tell us about your services and the towns you cover" multiline />
                </div>
                {failed && <p role="alert" className="mt-4 text-[14px] font-medium text-[#ffb4b4]">Sorry, we could not send your request. Please try again, or email mubashir6332@gmail.com.</p>}
                <Button type="submit" className="mt-6 w-full">Send my free audit request</Button>
                <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-[#5a6378]">
                  <span className="flex items-center gap-2"><Icon name="check" className="size-[13px] text-[#22c55e]" />Reply in 1 business day</span>
                  <span className="flex items-center gap-2"><Icon name="check" className="size-[13px] text-[#22c55e]" />Your info stays private</span>
                </div>
              </>
            )}
          </form>
        </div>
      </Container>
    </section>
  )
}

// Same contact row as the home page: white tile with the brand icon, label and value.
function ContactRow({ icon, label, value, href }) {
  const content = (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[18px] bg-[rgba(255,255,255,0.08)]" />
      <div className="relative flex size-[48px] shrink-0 items-center justify-center rounded-[14px] bg-white">
        <img loading="lazy" decoding="async" alt="" src={icon} className="size-[26px]" />
      </div>
      <div className="relative flex min-w-0 flex-col items-start">
        <p className="text-[12.5px] text-[rgba(255,255,255,0.65)]">{label}</p>
        <p className="text-[16px] leading-[22px] font-semibold break-words text-white sm:text-[16.5px]">{value}</p>
      </div>
    </>
  )
  const className = 'relative flex w-full items-center gap-[14px] rounded-[18px] px-4 py-[14px]'
  return <li>{href ? <a href={href} className={className}>{content}</a> : <div className={className}>{content}</div>}</li>
}

function Icon({ name, className = '' }) {
  const paths = {
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  )
}
