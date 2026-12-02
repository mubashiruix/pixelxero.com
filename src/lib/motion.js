import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** True when the visitor has asked the system to reduce motion. */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export { gsap, ScrollTrigger }

/**
 * Adds hover, press and magnetic-pointer motion to every button on the page.
 * Returns a function that removes the listeners.
 */
export function attachButtonMotion(root) {
  const cleanups = []

  root.querySelectorAll('[data-btn], button').forEach((el) => {
    const onEnter = () => gsap.to(el, { scale: 1.04, duration: 0.35, ease: 'power3.out' })
    const onLeave = () => gsap.to(el, { scale: 1, x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
    const onDown = () => gsap.to(el, { scale: 0.96, duration: 0.12, ease: 'power2.out' })
    const onUp = () => gsap.to(el, { scale: 1.04, duration: 0.3, ease: 'back.out(3)' })
    const onMove = (event) => {
      const rect = el.getBoundingClientRect()
      const offsetX = event.clientX - (rect.left + rect.width / 2)
      const offsetY = event.clientY - (rect.top + rect.height / 2)
      gsap.to(el, { x: offsetX * 0.12, y: offsetY * 0.18, duration: 0.4, ease: 'power3.out' })
    }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointermove', onMove)
    cleanups.push(() => {
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointermove', onMove)
    })
  })

  return () => cleanups.forEach((cleanup) => cleanup())
}
