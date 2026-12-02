import { motion } from 'framer-motion'

/*
 * Reusable button or link.
 * variant: 'primary' | 'secondary' | 'ghost' | 'light'
 * size: 'md' | 'lg'
 */
export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth && 'btn--full',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = <motion.span className="btn__inner" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>{children}</motion.span>

  if (href) {
    return (
      <a className={classes} href={href}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} type={type} onClick={onClick}>
      {content}
    </button>
  )
}
