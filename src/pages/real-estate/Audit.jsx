import { useState } from 'react'
import heroAgent from '../../assets/images/industries/real-estate/hero-agent.webp'
import founder from '../../assets/images/industries/real-estate/founder.webp'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import FormField from '../../components/ui/FormField.jsx'
import { submitLead } from '../../lib/leads.js'

const needs = ['A new website', 'Website redesign', 'Local SEO', 'Not sure yet']
const emptyLead = { name: '', business: '', website: '', phone: '', email: '', need: needs[0], details: '' }

export default function Audit() {
  const [lead, setLead] = useState(emptyLead)
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => setLead((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    await submitLead({ ...lead, industry: 'real-estate' })
    setSent(true)
  }

  return (
    <section id="free-audit" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <img loading="lazy" decoding="async" src={heroAgent} alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-25" />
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
              Tell us about your real estate business. We check your website, your Google listing and your competitors. Then we show you what to fix.
            </p>
            <ul className="mt-8 space-y-3">
              <ContactRow icon="mail" label="Email us" value="hello@pixelxero.com" />
              <ContactRow icon="whatsapp" label="WhatsApp" value="+1 (307) 555-0182" />
              <ContactRow icon="pin" label="Our office" value="1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA" />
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
                  <FormField label="Business name" name="business" value={lead.business} onChange={update('business')} placeholder="Carter Realty" />
                  <FormField label="Website" name="website" value={lead.website} onChange={update('website')} placeholder="carterrealty.com" inputMode="url" required />
                  <FormField label="Phone / WhatsApp" name="phone" type="tel" value={lead.phone} onChange={update('phone')} placeholder="(555) 123-4567" autoComplete="tel" inputMode="tel" />
                </div>
                <div className="mt-3 grid gap-3">
                  <FormField label="Email" name="email" type="email" value={lead.email} onChange={update('email')} placeholder="john@carterrealty.com" autoComplete="email" required />
                </div>
                <p className="mt-5 text-[13px] font-semibold text-[#5a6378]">What do you need?</p>
                <div role="radiogroup" aria-label="What do you need?" className="mt-2 flex flex-wrap gap-2">
                  {needs.map((item) => {
                    const active = lead.need === item
                    return (
                      <button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setLead((current) => ({ ...current, need: item }))}
                        className={`h-[38px] rounded-[10px] px-3.5 text-[14px] font-semibold transition-colors duration-200 ${
                          active ? 'bg-[#e8efff] text-[#2457ff]' : 'bg-[#f3f5fa] text-[#0b1430] hover:bg-[#e8efff]'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
                <div className="mt-4">
                  <FormField label="Anything else? (optional)" name="details" value={lead.details} onChange={update('details')} placeholder="Tell us about your services and the towns you cover" multiline />
                </div>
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

function ContactRow({ icon, label, value }) {
  return (
    <li className="flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3">
      <span className="grid size-[48px] shrink-0 place-items-center rounded-[12px] bg-white text-[#2457ff]">
        <Icon name={icon} className="size-[22px]" />
      </span>
      <div className="min-w-0">
        <p className="text-[12.5px] text-white/60">{label}</p>
        <p className="text-[16.5px] font-semibold break-words text-white">{value}</p>
      </div>
    </li>
  )
}

function Icon({ name, className = '' }) {
  const paths = {
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    pin: <path d="M12 21s-7-6.2-7-11.5a7 7 0 1114 0C19 14.8 12 21 12 21zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />,
    mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
    whatsapp: <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  )
}
