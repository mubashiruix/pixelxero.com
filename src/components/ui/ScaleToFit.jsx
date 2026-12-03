import { useLayoutEffect, useRef, useState } from 'react'

/*
 * Lays content out at its design size (width × height in px) and scales it down
 * to fit the width of its parent. Used for fixed-size illustrations, such as the
 * service mockups, so they stay whole on narrow screens.
 */
export default function ScaleToFit({ width, height, className = '', children }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const update = () => setScale(Math.min(1, element.clientWidth / width))
    update()

    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [width])

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ height: height * scale }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
