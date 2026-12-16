import { useLayoutEffect, useRef, useState } from 'react'
import Container from '../ui/Container.jsx'
import './towns.css'

/**
 * "Your towns, on the map" — shared by the Roofing page, every industry page
 * (through IndustryLanding) and the Local SEO page, so the design and the
 * left-image animation (dashed lines flowing to the brand pin, pulsing hub,
 * pins popping in, slow photo zoom) are identical everywhere.
 * Each page passes its own copy and image through `t`.
 */
export default function TownsSection({ t, sectionClassName = 'bg-[#f4f7ff] py-[64px] md:py-[80px] lg:py-[96px]' }) {
  const mapRef = useRef(null)
  const [links, setLinks] = useState({ hub: null, spokes: [] })

  // Each town pin is linked to the brand pin. Positions are measured inside the map so the lines follow the pins.
  useLayoutEffect(() => {
    const map = mapRef.current
    if (!map) return undefined
    const measure = () => {
      const base = map.getBoundingClientRect()
      const hub = map.querySelector('[data-town="brand"]')
      if (!hub) return
      const h = hub.getBoundingClientRect()
      const spokes = [...map.querySelectorAll('[data-town]:not([data-town="brand"])')].map((el) => {
        const r = el.getBoundingClientRect()
        return { name: el.dataset.town, x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top }
      })
      setLinks({ hub: { x: h.left + h.width / 2 - base.left, y: h.top + h.height / 2 - base.top }, spokes })
    }
    measure()
    // Pins pop in with a small rise; measure again once they settle so lines land exactly on them.
    const settle = setTimeout(measure, 1100)
    const observer = new ResizeObserver(measure)
    observer.observe(map)
    return () => {
      clearTimeout(settle)
      observer.disconnect()
    }
  }, [])

  return (
    <section className={sectionClassName}>
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end" data-page-reveal>
          <div>
            <p className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[1.17px] text-[#2457ff] uppercase">
              <span aria-hidden className="h-[2px] w-[16px] rounded-full bg-[#2457ff]" />
              {t.eyebrow}
            </p>
            <h2 className="mt-4 text-[30px] leading-[1.15] font-semibold tracking-[-1px] text-[#0b1430] sm:text-[40px]">
              {t.title} <span className="text-[#2457ff]">{t.accent}</span>
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-[#5a6378] lg:max-w-[440px] lg:justify-self-end">{t.text}</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div ref={mapRef} data-clip-reveal className="towns-map relative min-h-[360px] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(6,16,46,0.5)] lg:min-h-0">
            <img src={t.mapImage} alt={t.mapAlt} loading="lazy" decoding="async" className="towns-img absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e]/90 via-[#06102e]/25 to-transparent" />
            {links.hub && (
              <svg aria-hidden className="pointer-events-none absolute inset-0 hidden size-full overflow-visible sm:block">
                {links.spokes.map((spoke, index) => (
                  <line key={spoke.name} x1={spoke.x} y1={spoke.y} x2={links.hub.x} y2={links.hub.y} className="towns-link" style={{ animationDelay: `${index * 0.15}s, 0s` }} />
                ))}
              </svg>
            )}
            {t.pins.map((pin, index) => (
              <span
                key={pin.label}
                data-town={pin.you ? 'brand' : pin.label}
                style={{ animationDelay: `${0.15 + index * 0.15}s` }}
                className={`towns-pin absolute ${pin.pos} hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-[0_10px_20px_-8px_rgba(0,0,0,0.5)] sm:inline-flex ${pin.you ? 'towns-ring bg-[#2457ff] text-white' : 'bg-white text-[#0b1430]'}`}
              >
                <svg viewBox="0 0 24 24" className={`size-[12px] ${pin.you ? 'text-white' : 'text-[#2457ff]'}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                {pin.label}
              </span>
            ))}
            <div className="absolute inset-x-6 bottom-6">
              <span className="text-[10px] font-semibold tracking-[1px] text-white/70 uppercase">{t.eyebrow}</span>
              <p className="mt-1 text-[24px] leading-tight font-semibold text-white sm:text-[28px]">{t.mapTitle}</p>
              <p className="mt-2 max-w-[420px] text-[13.5px] text-white/75">{t.mapText}</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div data-clip-reveal className="towns-card rounded-[28px] bg-[linear-gradient(180deg,#eef4ff,#dfe9ff)] p-5 sm:col-span-2 sm:p-6">
              <div className="rounded-[18px] bg-white p-4 shadow-[0_20px_40px_-20px_rgba(6,16,46,0.35)]">
                <p className="text-[10px] font-semibold tracking-[0.8px] text-[#5a6378] uppercase">{t.googleQuery}</p>
                <div className="mt-3 flex items-center gap-3 rounded-[12px] bg-[#e6f0ff] px-3 py-2.5">
                  <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#2457ff] text-[12px] font-bold text-white">1</span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#0b1430]">{t.brand}</p>
                    <p className="text-[11.5px] text-[#0e7a43]">{t.brandStatus}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3 rounded-[12px] px-3 py-2.5">
                  <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#e5e7eb] text-[12px] font-bold text-[#5a6378]">2</span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#0b1430]">{t.other}</p>
                    <p className="text-[11.5px] text-[#5a6378]"><span className="text-[#f5b301]">★</span> {t.otherRating}</p>
                  </div>
                </div>
              </div>
              <p className="mt-5 text-[20px] font-semibold text-[#0b1430]">{t.cardOneTitle}</p>
              <p className="mt-1 text-[13.5px] text-[#5a6378]">{t.cardOneText}</p>
            </div>

            <div data-clip-reveal className="towns-card flex min-h-[200px] flex-col justify-between rounded-[28px] bg-[linear-gradient(160deg,#2457ff,#0b1a4a)] p-5 text-white sm:p-6">
              <div className="rounded-[16px] bg-white/95 p-4 text-[#0b1430]">
                <p className="text-[10px] font-semibold tracking-[0.8px] text-[#5a6378] uppercase">{t.pagesLabel}</p>
                <p className="mt-1 text-[15px] font-semibold">{t.pagesCount}</p>
                <div className="mt-3 h-[5px] overflow-hidden rounded-full bg-[#e4eaf7]">
                  <div className="towns-progress h-full rounded-full bg-gradient-to-r from-[#25c4ff] to-[#2457ff]" />
                </div>
              </div>
              <p className="mt-6 text-[20px] leading-tight font-semibold">{t.pagesTitle}</p>
            </div>

            <div data-clip-reveal className="towns-card flex min-h-[200px] flex-col justify-between rounded-[28px] bg-white p-5 shadow-[0_20px_40px_-25px_rgba(6,16,46,0.35)] sm:p-6">
              <ul className="space-y-3">
                {t.urls.map(([base, town]) => (
                  <li key={`${base}${town}`} className="flex items-center justify-between gap-2 text-[13px] text-[#2b3550]">
                    <span className="font-mono break-all">{base}<span className="text-[#2457ff]">{town}</span></span>
                    <span aria-hidden className="grid size-[16px] shrink-0 place-items-center rounded-full bg-[#e4f7ec] text-[9px] font-bold text-[#0e7a43]">✓</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[20px] font-semibold text-[#0b1430]">{t.urlsTitle}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
