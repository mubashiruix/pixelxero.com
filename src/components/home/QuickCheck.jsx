import FormField from '../ui/FormField.jsx'

export default function QuickCheck({ lead, updateLead }) {
  // The details are kept in shared state, so the full audit form below is already filled in.
  const goToAuditForm = (event) => {
    event.preventDefault()
    document.getElementById('free-audit')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <form
      data-reveal
      onSubmit={goToAuditForm}
      className="relative flex size-full items-center gap-[28px] overflow-clip rounded-[28px] py-[24px] pl-[36px] pr-[24px] shadow-[0px_10px_50px_-50px_rgba(11,26,74,0.35)]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[28px] bg-white" />

      <div className="relative flex w-[250px] shrink-0 flex-col">
        <p className="w-[250px] text-[21px] leading-[25.2px] font-bold tracking-[-0.21px] text-[#0b1430]">
          Get your free website check
        </p>
        <p className="pt-[6px] text-[13.5px] text-[#5a6378]">Takes 30 seconds. We reply in 1 business day.</p>
      </div>

      <div className="relative flex min-w-px flex-1 items-center gap-[12px]">
        <FormField
          className="min-w-0 flex-1"
          label="Your website"
          name="website"
          value={lead.website}
          onChange={(event) => updateLead('website', event.target.value)}
          placeholder="yourbusiness.com"
          inputMode="url"
          required
        />
        <FormField
          className="min-w-0 flex-1"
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
          className="min-w-0 flex-1"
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
          className="flex h-[54px] shrink-0 items-center justify-center rounded-[14px] bg-[#2457ff] px-[28px] text-[16px] font-semibold whitespace-nowrap text-white transition duration-200 hover:bg-[#1c46d6]"
        >
          Get my free audit
        </button>
      </div>
    </form>
  )
}
