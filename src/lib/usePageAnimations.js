import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from './motion.js'

// Elements that carry their own motion attribute. Untagged sections get the same motion automatically.
const TAGGED = '[data-page-reveal],[data-reveal],[data-stagger],[data-reveal-group],[data-clip-reveal],[data-parallax]'
const CLEAR = 'transform,opacity,visibility'

/**
 * The Real Estate page motion, shared by every page so similar sections move the same way.
 * - Hero: breadcrumb, title, copy, buttons, chips, card and photo, in that order.
 * - [data-page-reveal] (and [data-reveal]) blocks rise in as they scroll into view.
 * - [data-stagger] (and [data-reveal-group]) lists step in one after another.
 * - [data-clip-reveal] photos wipe open from the bottom.
 * - [data-parallax] background photos drift while their section scrolls past.
 * Sections without tags get the same treatment: their blocks rise in, grids of three or more
 * cards stagger, and large photos wipe open. Reduced motion is respected.
 */
export default function usePageAnimations(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (prefersReducedMotion() || !root) return undefined

    const ctx = gsap.context(() => {
      const heroSection = root.querySelector('[data-hero="title"]')?.closest('section') ?? null

      // Hero entrance, same sequence as the Real Estate page.
      const hero = gsap.timeline({ defaults: { ease: 'power3.out' } })
      hero.from('[data-hero="crumb"]', { autoAlpha: 0, y: -12, duration: 0.6, clearProps: CLEAR })
      hero.from('[data-hero="title"]', { autoAlpha: 0, y: 40, duration: 0.9, clearProps: CLEAR }, '-=0.3')
      hero.from('[data-hero="copy"]', { autoAlpha: 0, y: 24, duration: 0.8, clearProps: CLEAR }, '-=0.6')
      hero.fromTo('[data-hero="cta-item"]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, clearProps: CLEAR }, '-=0.5')
      hero.from('[data-hero="chip"]', { autoAlpha: 0, y: 18, duration: 0.6, stagger: 0.1, clearProps: CLEAR }, '-=0.4')
      hero.from('[data-hero="card"]', { autoAlpha: 0, y: 40, duration: 0.9, clearProps: CLEAR }, 0.7)
      hero.fromTo('[data-hero="photo"]', { clipPath: 'inset(0% 0% 100% 0% round 34px)' }, { clipPath: 'inset(0% 0% 0% 0% round 34px)', duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath' }, 0.2)

      const rise = (element, trigger = element, start = 'top 88%') =>
        gsap.from(element, { autoAlpha: 0, y: 56, duration: 1, ease: 'power3.out', clearProps: CLEAR, scrollTrigger: { trigger, start, once: true } })
      const step = (items, trigger) =>
        gsap.from(items, { autoAlpha: 0, y: 34, scale: 0.94, duration: 0.75, stagger: 0.09, ease: 'back.out(1.4)', clearProps: CLEAR, scrollTrigger: { trigger, start: 'top 90%', once: true } })
      const wipe = (element) =>
        gsap.from(element, { clipPath: 'inset(0% 0% 100% 0% round 32px)', duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: element, start: 'top 85%', once: true } })
      const drift = (element) =>
        gsap.fromTo(element, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })

      // Explicit tags.
      gsap.utils.toArray('[data-page-reveal], [data-reveal]', root).forEach((element) => rise(element))
      gsap.utils.toArray('[data-stagger], [data-reveal-group]', root).forEach((group) => step(group.children, group))
      gsap.utils.toArray('[data-clip-reveal]', root).forEach((element) => wipe(element))
      gsap.utils.toArray('[data-parallax]', root).forEach((element) => drift(element))
      gsap.utils.toArray('[data-reveal-line]', root).forEach((line) =>
        gsap.from(line, { scaleX: 0, transformOrigin: 'left center', duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: line, start: 'top 90%', once: true } }),
      )

      // Untagged sections: the blocks of each section's content column rise in.
      gsap.utils.toArray('section', root).forEach((section) => {
        if (section === heroSection) return
        const column = Array.from(section.children).find((el) => el.getAttribute('aria-hidden') !== 'true' && !el.classList.contains('absolute')) ?? section.firstElementChild
        if (!column) return
        Array.from(column.children).forEach((block) => {
          if (block.matches(TAGGED) || block.querySelector(TAGGED)) return
          if (block.children.length >= 3 && /grid|flex-wrap/.test(block.className)) {
            step(block.children, block)
          } else {
            rise(block, block, 'top 88%')
          }
        })
      })

      // Untagged lists of chips or points (for example comparison chips and plan features) step in one after another.
      gsap.utils.toArray('section ul, section ol', root).forEach((list) => {
        if (list.matches(TAGGED) || list.closest(TAGGED) || list.querySelector(TAGGED)) return
        if (list.children.length >= 3) step(list.children, list)
      })

      // Untagged large photos wipe open; decorative background photos drift.
      gsap.utils.toArray('section img', root).forEach((img) => {
        if (img.closest('[data-hero]') || img.closest(TAGGED)) return
        if (img.classList.contains('absolute')) {
          drift(img)
        } else if (img.getBoundingClientRect().width >= 360) {
          wipe(img)
        }
      })

      ScrollTrigger.refresh()
    }, rootRef)

    return () => ctx.revert()
  }, [rootRef])
}
