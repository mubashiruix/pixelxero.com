import FormField from '../ui/FormField.jsx'
import Container from '../ui/Container.jsx'

export default function QuickCheck({ lead, updateLead }) {
  // The details are kept in shared state, so the full audit form below is already filled in.
  const goToAuditForm = (event) => {
    event.preventDefault()
    document.getElementById('free-audit')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Container className="pt-[40px]">
      <form
        data-reveal
        onSubmit={goToAuditForm}
        className="flex flex-col gap-6 overflow-clip rounded-[28px] bg-white p-6 shadow-[0px_10px_50px_-50px_rgba(11,26,74,0.35)] sm:p-8 lg:flex-row lg:items-center lg:gap-[28px] lg:py-[24px] lg:pr-[24px] lg:pl-[36px]"
      >
        <div className="lg:w-[250px] lg:shrink-0">
          <p className="text-[21px] leading-[25.2px] font-bold tracking-[-0.21px] text-[#0b1430]">
            Get your free website check
          </p>
          <p className="pt-[6px] text-[13.5px] text-[#5a6378]">Takes 30 seconds. We reply in 1 business day.</p>
        </div>

        <div className="grid gap-3 md:grid-cols-3 lg:flex lg:flex-1 lg:items-center lg:gap-[12px]">
          <FormField
            className="min-w-0 lg:flex-1"
            label="Your website"
            name="website"
            value={lead.website}
            onChange={(event) => updateLead('website', event.target.value)}
            placeholder="yourbusiness.com"
            inputMode="url"
            required
          />
          <FormField
            className="min-w-0 lg:flex-1"
            label="Email"
            name="email"
            type="email"
            value={lead.email}
            onChange={(event) => updateLead('email', event.target.value)}
            placeholder="you@yourbusiness.com"
            autoComplete="email"
            required
          />
          <FormField
            className="min-w-0 lg:flex-1"
            label="Phone"
            name="phone"
            type="tel"
            value={lead.phone}
            onChange={(event) => updateLead('phone', event.target.value)}
            placeholder="(555) 123-4567"
            autoComplete="tel"
            inputMode="tel"
          />
          <button
            type="submit"
            className="flex h-[54px] items-center justify-center rounded-[14px] bg-[#2457ff] px-[28px] text-[16px] font-semibold whitespace-nowrap text-white transition duration-200 hover:bg-[#1c46d6] md:col-span-3 lg:col-auto lg:shrink-0"
          >
            Get my free audit
          </button>
        </div>
      </form>
    </Container>
  )
}
