import { useState } from 'react'
import heroAgent from '../../assets/images/industries/real-estate/hero-agent.webp'
import imgIcon from '../../assets/images/figma/db30b.svg'
import Button from '../../components/ui/Button.jsx'
import Container from '../../components/ui/Container.jsx'
import FormField from '../../components/ui/FormField.jsx'
import { submitLead } from '../../lib/leads.js'

const checks = [
  'A list of what to fix on your site and Google listing',
  'How you compare with your top 3 competitors',
  'A simple plan with one fixed price',
]

const emptyLead = { name: '', phone: '', website: '', email: '' }

// Same design as the home page audit block. Only the background photo is the real estate one.
export default function Audit() {
  const [lead, setLead] = useState(emptyLead)
  const [sent, setSent] = useState(false)

  const updateLead = (field, value) => setLead((current) => ({ ...current, [field]: value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    await submitLead({ ...lead, industry: 'real-estate' })
    setSent(true)
  }

  return (
    <section id="free-audit" className="bg-white pt-0 pb-[80px] md:py-[80px] lg:py-[96px]">
      <Container>
        <div
          className="relative overflow-clip rounded-[36px] px-6 py-10 sm:px-10 lg:px-16 lg:py-[60px]"
          style={{
            backgroundImage:
              'linear-gradient(147.47688328795368deg, rgb(23, 52, 142) 7.735%, rgb(15, 35, 104) 54.226%, rgb(8, 18, 63) 92.265%)',
          }}
        >
          <img loading="lazy" decoding="async" alt="" src={heroAgent} className="pointer-events-none absolute inset-0 size-full object-cover opacity-30" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(115.5928776816175deg, rgba(23, 52, 142, 0.8) 6.1733%, rgba(17, 37, 108, 0.7) 50%, rgba(8, 18, 63, 0.6) 93.827%)',
            }}
          />

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,54fr)_minmax(0,46fr)] lg:items-start lg:justify-between">
            <div className="flex flex-col items-start lg:pt-[37px]">
              <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-[46px] sm:leading-[49.68px] sm:tracking-[-1.15px]">
                Find out what is costing you&nbsp;customers.
              </h2>
              <p className="pt-[14px] text-[18px] leading-[27.9px] text-[rgba(255,255,255,0.82)] lg:max-w-[480px]">
                Send us your website. We check it against your top competitors and send you a clear, simple plan.
              </p>
              <ul className="flex flex-col gap-[10px] pt-[26px]">
                {checks.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <img loading="lazy" decoding="async" alt="" src={imgIcon} className="size-[14px] shrink-0" />
                    <span className="text-[15.5px] text-[rgba(255,255,255,0.88)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form
              data-page-reveal
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 rounded-[26px] bg-white p-6 drop-shadow-[0px_40px_35px_rgba(6,16,46,0.7)] sm:p-[30px]"
            >
              {sent ? (
                <ThankYou />
              ) : (
                <>
                  <p className="text-[22px] font-semibold text-[#0b1430]">Get my free audit</p>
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
                    label="Your website"
                    name="website"
                    value={lead.website}
                    onChange={(event) => updateLead('website', event.target.value)}
                    placeholder="yourbusiness.com"
                    inputMode="url"
                    required
                  />
                  <FormField
                    label="Email"
                    name="email"
                    type="email"
                    value={lead.email}
                    onChange={(event) => updateLead('email', event.target.value)}
                    placeholder="you@yourbusiness.com"
                    autoComplete="email"
                    required
                  />
                  <Button type="submit" className="mt-1.5 w-full">
                    Send my free audit
                  </Button>
                </>
              )}
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}

function ThankYou() {
  return (
    <div role="status" className="flex flex-1 flex-col items-center justify-center gap-[10px] py-10 text-center">
      <p className="text-[26px] font-semibold text-[#0b1430]">Thank you!</p>
      <p className="text-[16px] text-[#5a6378]">We got your request. We will reply within 1 business day.</p>
    </div>
  )
}
