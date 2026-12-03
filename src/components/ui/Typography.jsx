/* Small text pieces shared by the sections: the label above a heading, the pill badge and the heading itself. */

export function Eyebrow({ children, centered = false }) {
  return (
    <div className={`flex items-center gap-[10px] ${centered ? 'justify-center' : ''}`}>
      <span aria-hidden className="h-[2px] w-[18px] shrink-0 rounded-[2px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
      <p className="text-[13px] font-semibold tracking-[1.04px] whitespace-nowrap text-[#2457ff] uppercase">{children}</p>
    </div>
  )
}

export function Pill({ children }) {
  return (
    <div className="relative inline-flex h-[30px] items-center gap-2 rounded-full bg-white px-[14px]">
      <span aria-hidden className="size-[6px] shrink-0 rounded-[3px] bg-[#2457ff]" />
      <p className="text-[13px] font-semibold whitespace-nowrap text-[#2457ff]">{children}</p>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgba(36,87,255,0.18)]" />
    </div>
  )
}

export function SectionTitle({ children, className = '' }) {
  return (
    <h2
      data-heading
      className={`text-[36px] leading-[1.1] font-semibold tracking-[-1px] text-[#0b1430] sm:text-[44px] lg:text-[48px] lg:leading-[1.08] lg:tracking-[-1.2px] ${className}`}
    >
      {children}
    </h2>
  )
}
