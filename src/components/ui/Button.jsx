/**
 * Hover and press motion shared by every button and icon button: lift with a soft shadow on hover,
 * settle back when pressed. Kept in CSS so it is the same everywhere.
 */
export const liftClass =
  'transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0px_14px_26px_-10px_rgba(11,26,74,0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]'

const base = `group relative isolate inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[14px] px-4 py-2 text-[14px] min-[360px]:px-6 min-[360px]:text-[15px] sm:px-[28px] sm:text-[16px] font-semibold whitespace-nowrap ${liftClass}`

const variants = {
  primary: { base: 'bg-[#2457ff] text-white', fill: 'bg-white', text: 'group-hover:text-[#2457ff]' },
  light: { base: 'bg-white text-[#0b1a4a]', fill: 'bg-[#2457ff]', text: 'group-hover:text-white' },
  dark: { base: 'bg-white/[0.08] text-white ring-1 ring-white/10 backdrop-blur-md', fill: 'bg-white', text: 'group-hover:text-[#0b1a4a]' },
  outline: { base: 'border border-solid border-[rgba(0,0,0,0.18)] bg-white text-[#2457ff]', fill: 'bg-[#2457ff]', text: 'group-hover:text-white' },
}

/** Clean right-arrow icon for primary CTAs. Slides a touch on hover. */
export function ArrowRight({ className = '' }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-[18px] shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-[3px] ${className}`}
    >
      <path d="M4 12h15" />
      <path d="m13.5 5.5 6.5 6.5-6.5 6.5" />
    </svg>
  )
}

// Labels written with a trailing "→" get the proper SVG arrow instead of the character.
function splitArrow(children) {
  const parts = Array.isArray(children) ? [...children] : [children]
  const last = parts[parts.length - 1]
  if (typeof last === 'string' && last.trimEnd().endsWith('→')) {
    parts[parts.length - 1] = last.trimEnd().slice(0, -1).trimEnd()
    return { label: parts, arrow: true }
  }
  // e.g. <>Free website & SEO audit <span aria-hidden>→</span></>
  if (last && typeof last === 'object' && last.props?.children === '→') {
    return { label: parts.slice(0, -1), arrow: true }
  }
  return { label: children, arrow: false }
}

/** The one button style for the site. Renders a link when given `href`, otherwise a button. */
export default function Button({ variant = 'primary', className = '', href, arrow = false, children, ...props }) {
  const style = variants[variant]
  const classes = `${base} ${style.base} ${className}`
  const split = splitArrow(children)
  const showArrow = arrow || split.arrow
  // A colour sweeps in from the left on hover and the label changes colour to stay readable.
  const content = (
    <>
      <span aria-hidden className={`absolute inset-0 origin-left scale-x-0 transition duration-300 ease-out group-hover:scale-x-100 ${style.fill}`} />
      <span className={`relative inline-flex items-center gap-2 transition duration-300 ease-out ${style.text}`}>
        {split.label}
        {showArrow && <ArrowRight />}
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} data-btn className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" data-btn className={classes} {...props}>
      {content}
    </button>
  )
}
