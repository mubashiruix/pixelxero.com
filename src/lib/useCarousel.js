import { useLayoutEffect, useRef, useState } from 'react'

/*
 * Measurements for an arrow-driven carousel. The item width and the gap are read
 * from the track, so one arrow click moves exactly one item, and the row stops
 * once the last item is in view. Nothing moves on its own.
 */
export default function useCarousel(itemCount) {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const [metrics, setMetrics] = useState({ step: 0, visible: itemCount })

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return undefined

    const measure = () => {
      const first = track.children[0]
      if (!first) return

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0
      const step = first.offsetWidth + gap
      const visible = Math.max(1, Math.floor((viewport.clientWidth + gap) / step))
      setMetrics({ step, visible })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [itemCount])

  return {
    viewportRef,
    trackRef,
    step: metrics.step,
    maxOffset: Math.max(0, itemCount - metrics.visible),
  }
}
