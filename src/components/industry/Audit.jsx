import { useState } from 'react'
import imgEmail from '../../assets/images/figma/9c408.svg'
import imgWhatsApp from '../../assets/images/figma/233c0.svg'
import imgLocation from '../../assets/images/figma/0397d.svg'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import FormField from '../ui/FormField.jsx'
import { submitLead } from '../../lib/leads.js'

const emptyLead = { name: '', business: '', website: '', phone: '', email: '', need: '', details: '' }

// Free audit form for an industry page. `content` comes from the page file; the contact details are the same on every page.
export default function Audit({ c }) {
  const a = c.audit
  const [lead, setLead] = useState(emptyLead)
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)

  const update = (field) => (event) => setLead((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {

      await submitLead({ ...lead, industry: c.slug })

      setFailed(false)

      setSent(true)

    } catch {

      setFailed(true)

    }
  }

  return (
    <section id="free-audit" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px] scroll-mt-24">
      <img loading="lazy" decoding="async" src={a.backgroundImage} alt={a.bgAlt} className="absolute inset-0 size-full object-cover opacity-25" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#06102e] via-[rgba(6,16,46,0.85)] to-[rgba(6,16,46,0.6)]" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16">
          <div data-page-reveal className="min-w-0">
            <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[1.17px] text-[#8fb0ff] uppercase">
              <span aria-hidden className="h-[2px] w-[18px] rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
              {a.eyebrow}
            </p>
            <h2 className="mt-4 text-[38px] leading-[1.06] font-semibold tracking-[-1.4px] text-white sm:text-[48px] lg:text-[52px]">
              {a.title} <span className="text-[#8fb0ff]">{a.accent}</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-[17.5px] leading-[28.8px] text-white/80">{a.text}</p>
            <ul className="mt-8 space-y-3">
              <ContactRow icon={imgEmail} label={a.contacts.emailLabel} value={a.contacts.email} href={`mailto:${a.contacts.email}`} />
              <ContactRow icon={imgWhatsApp} label={a.contacts.whatsAppLabel} value={a.contacts.whatsApp} href="https://wa.me/923297536841" />
              <ContactRow icon={imgLocation} label={a.contacts.officeLabel} value={a.contacts.office} />
            </ul>
            <div className="mt-3 flex items-center gap-4 rounded-[18px] bg-white/10 px-4 py-3">
              <img loading="lazy" decoding="async" src={c.hero.founderImage} alt="Mubashir Hussain" className="size-[48px] shrink-0 rounded-[14px] object-cover" />
              <div>
                <p className="text-[16.5px] font-semibold text-white">{a.founderLine}</p>
                <p className="text-[12.5px] text-white/60">Founder &amp; CEO, PixelXero</p>
              </div>
            </div>
          </div>

          <form data-page-reveal onSubmit={handleSubmit} className="min-w-0 rounded-[30px] bg-white p-6 shadow-[0px_0px_0px_8px_rgba(255,255,255,0.08),0px_60px_100px_-40px_#000000cc] sm:p-9">
            {sent && (<p role="status" className="mb-5 rounded-[12px] bg-[#e4f7ec] px-4 py-2.5 text-center text-[14px] font-semibold text-[#0e7a43]">Form submitted</p>)}
            {sent ? (
              <p className="py-12 text-center text-[20px] font-semibold text-[#0b1430]">{a.thanks}</p>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[24px] font-semibold text-[#0b1430] sm:text-[28px]">{a.formTitle}</p>
                  <span className="rounded-full bg-[#e4f7ec] px-3.5 py-1.5 text-[13px] font-bold text-[#0e7a43]">{a.free}</span>
                </div>
                <p className="mt-2 text-[15px] text-[#5a6378]">{a.formSub}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <FormField label={a.fields.name} name="name" value={lead.name} onChange={update('name')} placeholder={a.placeholders.name} autoComplete="name" required />
                  <FormField label={a.fields.business} name="business" value={lead.business} onChange={update('business')} placeholder={a.placeholders.business} />
                  <FormField label={a.fields.website} name="website" value={lead.website} onChange={update('website')} placeholder={a.placeholders.website} inputMode="url" required />
                  <FormField label={a.fields.phone} name="phone" type="tel" value={lead.phone} onChange={update('phone')} placeholder={a.placeholders.phone} autoComplete="tel" inputMode="tel" />
                </div>
                <div className="mt-3 grid gap-3">
                  <FormField label={a.fields.email} name="email" type="email" value={lead.email} onChange={update('email')} placeholder={a.placeholders.email} autoComplete="email" required />
                  <FormField label={a.fields.need} name="need" value={lead.need} onChange={update('need')} placeholder={a.placeholders.need} />
                  <FormField label={a.fields.details} name="details" value={lead.details} onChange={update('details')} placeholder={a.placeholders.details} multiline />
                </div>
                {failed && <p role="alert" className="mt-4 text-[14px] font-medium text-[#ffb4b4]">Sorry, we could not send your request. Please try again, or email mubashir6332@gmail.com.</p>}
                <Button type="submit" className="mt-6 w-full">{a.submit}</Button>
                <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-[#5a6378]">
                  {a.trust.map((item) => (
                    <span key={item} className="flex items-center gap-2"><svg viewBox="0 0 24 24" className="size-[13px] text-[#22c55e]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{item}</span>
                  ))}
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
