import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/motion.js'

const INTERACTIVE = 'a, button, input, textarea, select, label, [role="button"], [data-btn]'

/**
 * A frosted-glass ring that follows the mouse, with a small dot at its centre.
 * Over links and buttons its colour changes, and its size stays the same. Only used with a
 * mouse or trackpad; touch screens keep the normal cursor.
 */
export default function CustomCursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined

    const root = document.documentElement
    const ring = ringRef.current
    const dot = dotRef.current
    root.classList.add('custom-cursor')

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2' })

    const onMove = (event) => {
      ringX(event.clientX)
      ringY(event.clientY)
      dotX(event.clientX)
      dotY(event.clientY)
      gsap.to([ring, dot], { opacity: 1, duration: 0.2, overwrite: 'auto' })
    }
    const onOver = (event) => {
      if (event.target.closest(INTERACTIVE)) {
        gsap.to(ring, { backgroundColor: 'rgba(36, 87, 255, 0.14)', borderColor: 'rgba(36, 87, 255, 0.9)', duration: 0.35, ease: 'power3.out' })
      }
    }
    const onOut = (event) => {
      if (!event.relatedTarget?.closest?.(INTERACTIVE)) {
        gsap.to(ring, { backgroundColor: 'rgba(255, 255, 255, 0.14)', borderColor: 'rgba(11, 20, 48, 0.85)', duration: 0.35, ease: 'power3.out' })
      }
    }
        const onLeave = () => gsap.to([ring, dot], { opacity: 0, duration: 0.2 })

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerover', onOver)
    window.addEventListener('pointerout', onOut)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerout', onOut)
      document.removeEventListener('mouseleave', onLeave)
      gsap.killTweensOf([ring, dot])
      root.classList.remove('custom-cursor')
    }
  }, [])

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] size-[44px] rounded-full border-[1.5px] border-[rgba(11,20,48,0.85)] bg-[rgba(255,255,255,0.14)] shadow-[0_8px_24px_-8px_rgba(11,20,48,0.45)] backdrop-blur-[3px] backdrop-saturate-[1.3]"
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] size-[6px] rounded-full bg-[#0b1430]"
      />
    </>
  )
}
