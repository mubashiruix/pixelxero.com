import { useLayoutEffect, useRef, useState } from 'react'

/*
 * Lays content out at its design size (width × height in px) and scales it down
 * to fit the width of its parent. Used for fixed-size illustrations, such as the
 * service mockups, so they stay whole on narrow screens.
 */
export default function ScaleToFit({ width, height, className = '', centered = false, cover = false, fill = false, align = 'center', children }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return undefined

    // Cover fills the whole box (cropping the edges if needed); the default only ever shrinks.
    const update = () =>
      setScale(cover
        ? Math.max(element.clientWidth / width, element.clientHeight / height)
        : Math.min(1, element.clientWidth / width))
    update()

    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [width, height, cover])

  // Centred mode keeps the box at its design height and places the art in the middle,
  // so a wide card shows the whole illustration instead of pinning it to one edge.
  if (centered) {
    const bottomLeft = cover && align === 'bottom-left'
    return (
      <div
        ref={ref}
        className={`relative w-full overflow-hidden ${fill ? 'h-full' : ''} ${className}`}
        style={fill ? undefined : { height }}
      >
        {/* Cover can anchor to the bottom-left (keeps a map's labels in view) or stay centred. */}
        <div
          className={bottomLeft ? 'absolute bottom-0 left-0 origin-bottom-left' : 'absolute top-1/2 left-1/2 origin-center'}
          style={{
            width,
            height,
            transform: bottomLeft ? `scale(${scale})` : `translate(-50%, -50%) scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ height: height * scale }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
