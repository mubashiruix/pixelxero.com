import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from './motion.js'

/**
 * Playful extras for pages that need more life than the shared reveal:
 * - [data-fun="pop"]: items bounce in one after another.
 * - [data-fun="tile"]: icon tiles tilt in.
 * - [data-fun="wire"] rows: wireframe blocks grow from the left.
 * - [data-fun="fill"]: progress bars fill.
 * - [data-fun="draw"]: a line draws across.
 * - [data-fun="label-left"] / [data-fun="label-right"]: labels slide in from their side.
 * - [data-fun="bob"]: chips gently float.
 * - [data-float]: mockups drift up and down.
 * - [data-fun="arrow"]: arrows spin in.
 * - [data-fun="float"]: icon tiles float; [data-fun="arch"] arches drift; [data-fun="glow"] glows breathe.
 * Reduced motion is respected.
 */
export default function useFunMotion(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (prefersReducedMotion() || !root) return undefined

    const ctx = gsap.context(() => {
      const all = (selector) => Array.from(root.querySelectorAll(selector))
      const clear = 'transform,opacity,visibility'

      // Batch the matching elements as they scroll into view, one after another.
      const enter = (selector, vars, stagger = 0.1) => {
        const els = all(selector)
        if (!els.length) return
        ScrollTrigger.batch(els, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => gsap.from(batch, { ...vars, stagger, clearProps: clear }),
        })
      }

      enter('[data-fun="pop"]', { autoAlpha: 0, scale: 0.3, rotate: -20, duration: 0.8, ease: 'back.out(1.8)' }, 0.12)
      enter('[data-fun="tile"]', { autoAlpha: 0, scale: 0.5, rotate: -25, duration: 0.9, ease: 'back.out(1.6)' }, 0.15)
      enter('[data-fun="wire"] > *', { scaleX: 0, transformOrigin: 'left center', duration: 0.6, ease: 'power2.out' }, 0.07)
      enter('[data-fun="fill"]', { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power2.out' }, 0)
      enter('[data-fun="label-left"]', { autoAlpha: 0, x: -36, duration: 0.8, ease: 'power3.out' }, 0.12)
      enter('[data-fun="label-right"]', { autoAlpha: 0, x: 36, duration: 0.8, ease: 'power3.out' }, 0.12)
      enter('[data-fun="arrow"]', { autoAlpha: 0, scale: 0.2, rotate: -180, duration: 0.8, ease: 'back.out(1.8)' }, 0.1)

      all('[data-fun="draw"]').forEach((line) =>
        gsap.from(line, { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: line, start: 'top 90%', once: true } }),
      )

      // Ambient motion starts after the hero has finished its entrance.
      gsap.to(all('[data-hero="chip"]'), { y: -8, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.4, delay: 2.6 })
      gsap.to(all('[data-float]'), { y: (i) => (i % 2 ? -10 : 10), duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.6 })
      gsap.to(all('[data-fun="bob"]'), { y: -5, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.35, delay: 1 })

      // Under the hood: arches drift, icon tiles float, and the glow behind the heading breathes.
      all('[data-fun="arch"]').forEach((arch, index) =>
        gsap.to(arch, { yPercent: 3, duration: 5 + index, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 }),
      )
      gsap.to(all('[data-fun="float"]'), { y: -7, rotate: 2, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.25, from: 'random' }, delay: 1.8 })
      gsap.fromTo(all('[data-fun="glow"]'), { scale: 0.92, opacity: 0.6 }, { scale: 1.1, opacity: 1, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      ScrollTrigger.refresh()
    }, rootRef)

    return () => ctx.revert()
  }, [rootRef])
}
