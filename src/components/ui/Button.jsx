/**
 * Hover and press motion shared by every button and icon button: lift with a soft shadow on hover,
 * settle back when pressed. Kept in CSS so it is the same everywhere.
 */
export const liftClass =
  'transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0px_14px_26px_-10px_rgba(11,26,74,0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]'

const base = `group relative isolate inline-flex h-[52px] shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[14px] px-[28px] text-[16px] font-semibold whitespace-nowrap ${liftClass}`

const variants = {
  primary: { base: 'bg-[#2457ff] text-white', fill: 'bg-white', text: 'group-hover:text-[#2457ff]' },
  light: { base: 'bg-white text-[#0b1a4a]', fill: 'bg-[#2457ff]', text: 'group-hover:text-white' },
  outline: { base: 'border border-solid border-[rgba(0,0,0,0.18)] bg-white text-[#2457ff]', fill: 'bg-[#2457ff]', text: 'group-hover:text-white' },
}

/** The one button style for the site. Renders a link when given `href`, otherwise a button. */
export default function Button({ variant = 'primary', className = '', href, children, ...props }) {
  const style = variants[variant]
  const classes = `${base} ${style.base} ${className}`
  // A colour sweeps in from the left on hover and the label changes colour to stay readable.
  const content = (
    <>
      <span aria-hidden className={`absolute inset-0 origin-left scale-x-0 transition duration-300 ease-out group-hover:scale-x-100 ${style.fill}`} />
      <span className={`relative transition duration-300 ease-out ${style.text}`}>{children}</span>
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
