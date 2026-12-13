import { useEffect, useRef, useState } from 'react'
import './industry.css'
import { prefersReducedMotion } from '../../lib/motion.js'
import Container from '../ui/Container.jsx'
import useCarousel from '../../lib/useCarousel.js'

// Seasonal offers carousel, shared by every page. Each page passes its own copy and images through `c.seasons`.
export default Seasons

function Seasons({ c }) {
  const t = c.seasons
  // The four cards are shown side by side. Dragging moves them as a loop: the card that leaves one edge re-enters at the other.
  const [order, setOrder] = useState(t.items)
  const { viewportRef, trackRef, step } = useCarousel(order.length + 2)
  const [dx, setDx] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [snap, setSnap] = useState(0)
  const [settling, setSettling] = useState(false)
  const dragStart = useRef(null)
  const dxRef = useRef(0)
  const reduced = prefersReducedMotion()

  // Rendered row: the last card in front and the first card at the back, so both edges always have a card to reveal.
  const rendered = [order[order.length - 1], ...order, order[0]]

  // Slide one card in a direction, then reorder the cards and jump back to the resting position with no animation.
  const settleTo = (direction) => {
    setSettling(true)
    setSnap(direction)
    setDx(0)
    dxRef.current = 0
    setTimeout(() => {
      setSettling(false)
      setSnap(0)
      setOrder((current) => (direction < 0
        ? [...current.slice(1), current[0]]
        : [current[current.length - 1], ...current.slice(0, -1)]))
    }, reduced ? 0 : 600)
  }

  // Moves one card to the left on its own every 10 seconds. The timer restarts after every move or drag.
  useEffect(() => {
    if (reduced || dragging || settling) return undefined
    const timer = setTimeout(() => settleTo(-1), 10000)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order, dragging, settling, reduced])

  const onPointerDown = (event) => {
    if (settling) return
    event.currentTarget.setPointerCapture?.(event.pointerId)
    dragStart.current = event.clientX
    setDragging(true)
  }
  const onPointerMove = (event) => {
    if (!dragging || dragStart.current === null) return
    const moved = event.clientX - dragStart.current
    dxRef.current = moved
    setDx(moved)
  }
  // Clicking a side card slides the carousel toward it; middle cards slide one step their way.
  const onCardClick = (position) => {
    if (settling || Math.abs(dxRef.current) > 6) return
    if (position <= 2) settleTo(1)
    else settleTo(-1)
  }

  const onPointerEnd = (event) => {
    if (!dragging) return
    setDragging(false)
    dragStart.current = null
    const threshold = step * 0.15
    if (dxRef.current < -threshold) settleTo(-1)
    else if (dxRef.current > threshold) settleTo(1)
    else {
      const wasClick = Math.abs(dxRef.current) <= 6
      setDx(0)
      dxRef.current = 0
      // Pointer capture retargets the click, so slide from here on a tap/click.
      const card = event?.target?.closest?.('[data-season-position]')
      if (wasClick && card) onCardClick(Number(card.dataset.seasonPosition))
    }
  }

  // Resting position shows the middle four cards; drag and settle offsets move it.
  const offset = -step + dx + snap * step

  return (
    <section id="seasons" className="relative overflow-hidden bg-[#06102e] py-[80px] lg:py-[96px]">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),transparent)]" />
      <Container className="relative">
        <div data-page-reveal className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[1.17px] text-[#8fb0ff] uppercase">
            <span aria-hidden className="h-[2px] w-[16px] rounded-full bg-[#8fb0ff]" />
            {t.eyebrow}
          </p>
          <h2 className="mt-4 max-w-[900px] text-[32px] leading-[1.1] font-semibold tracking-[-1.1px] text-white sm:text-[40px] lg:text-[46px]">
            {t.title} <span className="industry-gradient-text">{t.accent}</span>
          </h2>
          <p className="mt-4 max-w-[640px] text-[17px] leading-[28px] text-white/75">{t.text}</p>
        </div>

        <div data-page-reveal className="relative mt-14">
          <div
            ref={viewportRef}
            className={`rf-viewport ${dragging ? 'is-dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <div
              ref={trackRef}
              className={`rf-track ${dragging || !settling || reduced ? 'is-still' : ''}`}
              style={{ transform: `translateX(${offset}px)` }}
            >
              {rendered.map((season, position) => (
                <article key={`${position}-${season.range}`} data-season-position={position} onClick={() => onCardClick(position)} className={`rf-season ${season.tilt} relative h-[400px] w-full shrink-0 cursor-pointer overflow-hidden rounded-[30px] shadow-[0px_50px_80px_-30px_black] sm:w-[280px] lg:w-[calc((100%-72px)/4)]`}>
                  <img src={season.image} alt={season.alt} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 size-full object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[rgba(6,16,46,0.25)] via-transparent to-[rgba(6,16,46,0.6)]" />
                  <span className="absolute top-4 left-4 inline-flex h-[36px] items-center gap-1.5 rounded-full bg-[rgba(6,16,46,0.6)] px-[14px] text-[11.5px] font-bold tracking-[0.75px] text-white uppercase backdrop-blur-md">
                    <SeasonIcon name={season.icon} />
                    {season.range}
                  </span>
                  <div className="absolute inset-x-3 bottom-3 rounded-[18px] bg-[rgba(255,255,255,0.93)] px-4 py-3.5">
                    <p className="text-[10.5px] font-extrabold tracking-[1.05px] text-[#f97316] uppercase">{t.onYourSite}</p>
                    <p className="mt-1 text-[16px] leading-[20px] font-bold text-[#0b1430]">{season.title}</p>
                    <p className="mt-1 text-[12.5px] text-[#5a6378]">{season.sub}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <button type="button" aria-label="Previous season" onClick={() => !settling && settleTo(1)} className="absolute top-1/2 -left-2 z-10 flex size-[48px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0b1a4a] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] transition hover:bg-[#2457ff] hover:text-white sm:-left-5">
            <svg viewBox="0 0 24 24" className="size-[20px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-label="Next season" onClick={() => !settling && settleTo(-1)} className="absolute top-1/2 -right-2 z-10 flex size-[48px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0b1a4a] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] transition hover:bg-[#2457ff] hover:text-white sm:-right-5">
            <svg viewBox="0 0 24 24" className="size-[20px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <div data-page-reveal className="mt-10 text-center">
          <p className="text-[22px] font-semibold text-white sm:text-[24px]">{t.footerTitle}</p>
          <p className="mt-2 text-[15px] text-white/70">{t.footerText}</p>
        </div>
      </Container>
    </section>
  )
}

function SeasonIcon({ name }) {
  const paths = {
    leaf: <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l7-7" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    cloud: <path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z" />,
    snow: <><path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" /></>,
  }
  return (
    <svg viewBox="0 0 24 24" className="size-[13px] text-[#f97316]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  )
}

