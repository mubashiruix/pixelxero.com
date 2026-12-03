import { useState } from 'react'
import imgImage from '../../assets/images/figma/418f8.png'
import imgIcon from '../../assets/images/figma/db30b.svg'
import Container from '../ui/Container.jsx'
import FormField from '../ui/FormField.jsx'
import { submitLead } from '../../lib/leads.js'

const checks = [
  'A list of what to fix on your site and Google listing',
  'How you compare with your top 3 competitors',
  'A simple plan with one fixed price',
]

export default function AuditCta({ lead, updateLead }) {
  const [sent, setSent] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    await submitLead(lead)
    setSent(true)
  }

  return (
    <section className="bg-white pt-[30px] pb-16 lg:pb-[112px]">
      <Container>
        <div
          className="relative overflow-clip rounded-[36px] px-6 py-10 sm:px-10 lg:px-16 lg:py-[60px]"
          style={{
            backgroundImage:
              'linear-gradient(147.47688328795368deg, rgb(23, 52, 142) 7.735%, rgb(15, 35, 104) 54.226%, rgb(8, 18, 63) 92.265%)',
          }}
        >
          <img alt="" src={imgImage} className="pointer-events-none absolute inset-0 size-full object-cover opacity-30" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(115.5928776816175deg, rgba(23, 52, 142, 0.8) 6.1733%, rgba(17, 37, 108, 0.7) 50%, rgba(8, 18, 63, 0.6) 93.827%)',
            }}
          />

          <div className="relative grid gap-10 lg:grid-cols-[600px_520px] lg:items-start lg:justify-between">
            <div className="flex flex-col items-start lg:pt-[37px]">
              <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-[46px] sm:leading-[49.68px] sm:tracking-[-1.15px]">
                Find out what is costing you customers.
              </h2>
              <p className="pt-[14px] text-[18px] leading-[27.9px] text-[rgba(255,255,255,0.82)] lg:w-[480px]">
                Send us your website. We check it against your top competitors and send you a clear, simple plan.
              </p>
              <ul className="flex flex-col gap-[10px] pt-[26px]">
                {checks.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <img alt="" src={imgIcon} className="size-[14px] shrink-0" />
                    <span className="text-[15.5px] text-[rgba(255,255,255,0.88)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form
              data-reveal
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
                  <button
                    type="submit"
                    className="mt-1.5 flex h-[58px] w-full items-center justify-center rounded-[14px] bg-[#2457ff] text-[16px] font-semibold text-white transition duration-200 hover:bg-[#1c46d6]"
                  >
                    Send my free audit
                  </button>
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
