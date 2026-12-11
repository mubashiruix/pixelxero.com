import { useLayoutEffect } from 'react'
import { gsap, prefersReducedMotion } from './motion.js'

/**
 * Scroll reveal for a page section.
 * - [data-reveal] rises in once when it reaches the viewport.
 * - [data-reveal-group] staggers its direct children in, one after another.
 * - [data-reveal-line] grows from the left, for connectors between steps.
 * Reduced motion is respected: nothing is hidden or animated.
 */
export default function useScrollReveal(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]', root).forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })

      gsap.utils.toArray('[data-reveal-group]', root).forEach((group) => {
        gsap.from(group.children, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        })
      })

      gsap.utils.toArray('[data-reveal-line]', root).forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: line, start: 'top 90%', once: true },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [rootRef])
}
