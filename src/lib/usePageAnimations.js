import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from './motion.js'

/**
 * The same page animations as the Real Estate page, shared by the other
 * pages so similar sections move the same way everywhere:
 * - Hero: breadcrumb, title, copy and buttons rise in, the visual wipes open.
 * - [data-page-reveal] sections and cards rise in as they scroll into view.
 * - [data-stagger] lists step in one after another.
 * - [data-clip-reveal] photos wipe open from the bottom.
 * - [data-parallax] background photos drift slowly while scrolling.
 * Skipped entirely when the visitor prefers reduced motion.
 */
export default function usePageAnimations(rootRef) {
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return undefined
    const ctx = gsap.context(() => {
      const hero = gsap.timeline({ defaults: { ease: 'power3.out' } })
      if (rootRef.current.querySelector('[data-hero="crumb"]')) {
        hero.from('[data-hero="crumb"]', { autoAlpha: 0, y: -12, duration: 0.6 })
      }
      if (rootRef.current.querySelector('[data-hero="title"]')) {
        hero.from('[data-hero="title"]', { autoAlpha: 0, y: 40, duration: 0.9 }, '-=0.3')
      }
      if (rootRef.current.querySelector('[data-hero="copy"]')) {
        hero.from('[data-hero="copy"]', { autoAlpha: 0, y: 24, duration: 0.8 }, '-=0.6')
      }
      if (rootRef.current.querySelector('[data-hero="cta-item"]')) {
        hero.fromTo(
          '[data-hero="cta-item"]',
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, clearProps: 'transform,opacity,visibility' },
          '-=0.5',
        )
      }
      if (rootRef.current.querySelector('[data-hero="chip"]')) {
        hero.from('[data-hero="chip"]', { autoAlpha: 0, y: 18, duration: 0.6, stagger: 0.1 }, '-=0.4')
      }
      if (rootRef.current.querySelector('[data-hero="photo"]')) {
        hero.fromTo(
          '[data-hero="photo"]',
          { clipPath: 'inset(0% 0% 100% 0% round 34px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 34px)', duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath' },
          0.2,
        )
      }

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
      gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0,
          y: 36,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        })
      })
      gsap.utils.toArray('[data-page-reveal]').forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
      gsap.utils.toArray('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0,
          y: 16,
          scale: 0.96,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: group, start: 'top 90%', once: true },
        })
      })
      gsap.utils.toArray('[data-clip-reveal]').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(0% 0% 100% 0% round 32px)',
          duration: 1.2,
          ease: 'power3.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: element, start: 'top 85%', once: true },
        })
      })
      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -6 },
          { yPercent: 6, ease: 'none', scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
      ScrollTrigger.refresh()
    }, rootRef)
    return () => ctx.revert()
  }, [rootRef])
}
