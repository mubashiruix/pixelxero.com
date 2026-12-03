/**
 * Hover and press motion shared by every button and icon button: lift with a soft shadow on hover,
 * settle back when pressed. Kept in CSS so it is the same everywhere.
 */
export const liftClass =
  'transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0px_14px_26px_-10px_rgba(11,26,74,0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]'

const base = `inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-[14px] px-[28px] text-[16px] font-semibold whitespace-nowrap ${liftClass}`

const variants = {
  primary: 'bg-[#2457ff] text-white hover:bg-[#1c46d6]',
  light: 'bg-white text-[#0b1a4a] hover:bg-[#eaefff]',
  outline: 'border border-solid border-[rgba(0,0,0,0.18)] bg-white text-[#2457ff] hover:bg-[#f4f7ff]',
}

/** The one button style for the site. Renders a link when given `href`, otherwise a button. */
export default function Button({ variant = 'primary', className = '', href, children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} data-btn className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" data-btn className={classes} {...props}>
      {children}
    </button>
  )
}
