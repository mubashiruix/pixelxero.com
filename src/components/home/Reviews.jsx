import { useEffect, useState } from 'react'
import imgGoogleLogo from '../../assets/images/figma/43cac.svg'
import imgStarGoogle from '../../assets/images/figma/93da1.svg'
import imgTrustpilotLogo from '../../assets/images/figma/7612a.svg'
import imgStarTrustpilot from '../../assets/images/figma/47366.svg'
import imgPrevArrow from '../../assets/images/figma/73ede.svg'
import imgNextArrow from '../../assets/images/figma/0de5d.svg'
import { reviews } from './reviewsData.js'
import Button, { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { Pill, SectionTitle } from '../ui/Typography.jsx'

// How each card sits relative to the active one. `dir` is the side it moves to, scaled by the spread.
const placements = {
  center: { dir: 0, scale: 1, opacity: 1, zIndex: 3 },
  right: { dir: 1, scale: 0.86, opacity: 0.7, zIndex: 2 },
  left: { dir: -1, scale: 0.86, opacity: 0.7, zIndex: 2 },
  hidden: { dir: 0, scale: 0.7, opacity: 0, zIndex: 0 },
}

export default function Reviews({ items = reviews, variant = 'carousel' }) {
  const [active, setActive] = useState(0)
  const viewportWidth = useWindowWidth()
  // The centre card is narrower on tablets so the side cards have room beside it.
  const centerWidth = viewportWidth < 768 ? Math.min(420, viewportWidth - 40) : viewportWidth < 1024 ? 340 : 420
  // Phones keep the cards at the screen edges. From tablets up, pull the side cards in so they stay on screen.
  // The side cards shrink as the screen narrows so they clear the centre card.
  const sideScale = viewportWidth < 768 ? 0.86 : viewportWidth < 1024 ? 0.6 : viewportWidth < 1280 ? 0.74 : 0.86
  const spread = viewportWidth < 768 ? centerWidth : Math.min(420, viewportWidth / 2 - sideScale * 190 - 14)

  return (
    <section className="relative overflow-hidden bg-[#f4f6fb] py-[48px] md:py-[56px] lg:py-[64px]">
      <Container className="flex flex-col items-center text-center">
        <Pill>Reviews</Pill>
        <SectionTitle className="pt-[18px]">
          Local business owners <span className="text-[#2457ff]">love working with us.</span>
        </SectionTitle>
        <p className="max-w-[560px] pt-[14px] text-[18px] leading-[28.8px] text-[#5a6378]">
          See what our clients say about their experience
          <br />
          and the results they got.
        </p>

        <div className="mt-[26px] flex w-full max-w-full flex-nowrap items-stretch justify-start gap-[10px] overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-[14px] sm:overflow-visible">
          <div className="flex items-center gap-[14px] rounded-[16px] bg-white py-3 pr-[22px] pl-4 shadow-[inset_0px_0px_0px_1px_rgba(11,20,48,0.09)]">
            <img loading="lazy" decoding="async" alt="" src={imgGoogleLogo} className="size-[28px]" />
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <p className="text-[26px] leading-[31.2px] font-bold text-[#0b1430]">5.0</p>
                <Stars src={imgStarGoogle} size={14} />
              </div>
              <p className="text-[12.5px] whitespace-nowrap text-[#5a6378]">on Google</p>
            </div>
          </div>

          <div className="flex items-center gap-[14px] rounded-[16px] bg-white py-3 pr-[22px] pl-4 shadow-[inset_0px_0px_0px_1px_rgba(11,20,48,0.09)]">
            <img loading="lazy" decoding="async" alt="" src={imgTrustpilotLogo} className="size-[28px] shrink-0 object-contain" />
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <p className="text-[26px] leading-[31.2px] font-bold text-[#0b1430]">4.9</p>
                <Stars src={imgStarTrustpilot} size={16} />
              </div>
              <p className="text-[12.5px] whitespace-nowrap text-[#5a6378]">on Trustpilot</p>
            </div>
          </div>
        </div>
      </Container>

      {variant === 'marquee' ? (
        <ReviewsMarquee items={items} />
      ) : (
        <div className="relative mt-3 h-[500px] sm:mt-5 sm:h-[580px] xl:h-[560px]">
          {items.map((review, index) => (
            <ReviewCard
              key={review.name}
              review={review}
              position={getPosition(index, active, items.length)}
              spread={spread}
              centerWidth={centerWidth}
              sideScale={sideScale}
              onSelect={() => setActive(index)}
            />
          ))}

          <button
            type="button"
            onClick={() => setActive((active - 1 + items.length) % items.length)}
            aria-label="Previous review"
            className={`absolute bottom-0 left-[calc(50%_-_48px)] z-10 flex size-[40px] items-center justify-center rounded-[12px] bg-[#0b1a4a] ${liftClass} hover:bg-[#16296b] xl:top-[calc(50%_-_20px)] xl:bottom-auto xl:left-[calc(50%_-_254px)]`}
          >
            <img loading="lazy" decoding="async" alt="" src={imgPrevArrow} className="size-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => setActive((active + 1) % items.length)}
            aria-label="Next review"
            className={`absolute bottom-0 left-[calc(50%_+_8px)] z-10 flex size-[40px] items-center justify-center rounded-[12px] bg-[#2457ff] ${liftClass} hover:bg-[#1c46d6] xl:top-[calc(50%_-_20px)] xl:bottom-auto xl:left-[calc(50%_+_214px)]`}
          >
            <img loading="lazy" decoding="async" alt="" src={imgNextArrow} className="size-[18px]" />
          </button>
        </div>
      )}

      <div className="mt-6 flex justify-center">
        <Button href="/contact#free-audit">Get a free audit</Button>
      </div>
    </section>
  )
}

// Two-row infinite marquee: the top row drifts left, the bottom row drifts right, both slowly.
// Each track holds two identical halves and slides by half its width, so the loop never jumps.
function ReviewsMarquee({ items }) {
  const mid = Math.ceil(items.length / 2)
  const rows = [items.slice(0, mid), items.slice(mid)]
  // Each row pauses on its own. Hovering a row stops only that row and it resumes when the
  // mouse leaves, unless it was click-paused. Clicking toggles the click-pause for that row only.
  const [clickPausedRows, setClickPausedRows] = useState([false, false])
  const [hoveredRows, setHoveredRows] = useState([false, false])
  const toggleRow = (rowIndex) =>
    setClickPausedRows((prev) => prev.map((paused, index) => (index === rowIndex ? !paused : paused)))
  const setHovered = (rowIndex, hovered) =>
    setHoveredRows((prev) => prev.map((value, index) => (index === rowIndex ? hovered : value)))

  return (
    <div className="px-reviews-marquee mt-4 flex flex-col sm:mt-6">
      <style>{`
        @keyframes px-reviews-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes px-reviews-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .px-reviews-track { display: flex; width: max-content; }
        .px-reviews-track-left { animation: px-reviews-left 65s linear infinite; }
        .px-reviews-track-right { animation: px-reviews-right 65s linear infinite; }
        .px-reviews-row { cursor: pointer; }
        .px-reviews-row:focus-visible { outline: 2px solid #2457ff; outline-offset: 4px; }
        .px-reviews-track-paused { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .px-reviews-track { animation: none; }
        }
      `}</style>
      {rows.map((row, rowIndex) => {
        // Repeat the row so one half is always wider than the screen, then duplicate it for the loop.
        const half = [...row, ...row, ...row]
        const track = [...half, ...half]
        const clickPaused = clickPausedRows[rowIndex]
        const paused = clickPaused || hoveredRows[rowIndex]
        return (
          <div
            key={rowIndex}
            role="button"
            tabIndex={0}
            aria-pressed={clickPaused}
            aria-label={`${clickPaused ? 'Resume' : 'Pause'} ${rowIndex === 0 ? 'top' : 'bottom'} row of reviews`}
            title={clickPaused ? 'Click to resume this row' : 'Hover or click to pause this row'}
            onMouseEnter={() => setHovered(rowIndex, true)}
            onMouseLeave={() => setHovered(rowIndex, false)}
            onFocus={() => setHovered(rowIndex, true)}
            onBlur={() => setHovered(rowIndex, false)}
            onClick={() => toggleRow(rowIndex)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                toggleRow(rowIndex)
              }
            }}
            className="px-reviews-row overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          >
            {/* Vertical padding inside the clipped row so a hovered card's lift and shadow
                are never cut at the top or bottom; horizontal clipping/fade stays on the row. */}
            <div
              className={`px-reviews-track py-5 ${rowIndex === 0 ? 'px-reviews-track-left' : 'px-reviews-track-right'} ${paused ? 'px-reviews-track-paused' : ''}`}
            >
              {track.map((review, index) => (
                <MarqueeCard key={`${review.name}-${index}`} review={review} hidden={index >= half.length} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function MarqueeCard({ review, hidden }) {
  const initials = review.name
    .split(' ')
    .map((word) => word[0])
    .join('')

  return (
    <article
      aria-hidden={hidden || undefined}
      className="mx-2 flex w-[300px] shrink-0 flex-col rounded-[20px] bg-white p-[22px] text-left shadow-[0px_10px_28px_-8px_rgba(11,26,74,0.28)] ring-1 ring-[rgba(11,20,48,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0px_22px_40px_-12px_rgba(11,26,74,0.42)] sm:mx-2.5 sm:w-[360px]"
    >
      <p className="text-[15px] tracking-[3px] text-[#f5a623]" aria-label="5 out of 5 stars">
        ★★★★★
      </p>
      <p className="mt-3 flex-1 text-[15.5px] leading-[24px] text-[#39415c]">&ldquo;{review.quote}&rdquo;</p>
      <div className="mt-5 flex items-center gap-3">
        {review.photo ? (
          <img loading="lazy" decoding="async" alt="" src={review.photo} className="size-[42px] shrink-0 rounded-full object-cover" />
        ) : (
          <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full text-[14px] font-semibold text-white" style={avatarStyle(review.name)}>
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-[15.5px] font-semibold text-[#0b1430]">{review.name}</p>
          <p className="truncate text-[12.5px] text-[#5a6378]">{review.role}</p>
        </div>
        <p className="ml-auto shrink-0 text-[12px] text-[#8a93a8]">{review.date}</p>
      </div>
    </article>
  )
}

// Position of each review relative to the active one: centre, right, left, or hidden.
function getPosition(index, active, total) {
  const offset = (index - active + total) % total
  if (offset === 0) return 'center'
  if (offset === 1) return 'right'
  if (offset === total - 1) return 'left'
  return 'hidden'
}

function ReviewCard({ review, position, spread, centerWidth, sideScale, onSelect }) {
  const { dir, opacity, zIndex } = placements[position]
  const scale = position === 'left' || position === 'right' ? sideScale : placements[position].scale
  const isCenter = position === 'center'
  const initials = review.name
    .split(' ')
    .map((word) => word[0])
    .join('')

  return (
    <div
      onClick={isCenter ? undefined : onSelect}
      className={`absolute top-1/2 left-1/2 transition duration-500 ${
        isCenter ? '' : 'cursor-pointer hover:-translate-y-1'
      } ${position === 'hidden' ? 'pointer-events-none' : ''}`}
      style={{
        transform: `translate(-50%, -50%) translateX(${dir * spread}px) scale(${scale})`,
        opacity,
        zIndex,
        transitionTimingFunction: 'cubic-bezier(0.3, 0.9, 0.3, 1)',
        transitionDuration: '700ms',
      }}
    >
      {isCenter ? (
        <div
          className="relative h-[480px] overflow-hidden rounded-[26px] bg-[#0b1a4a] shadow-[0px_40px_70px_-36px_rgba(11,26,74,0.7)] [transform:translateZ(0)] lg:h-[520px]"
          style={{ width: centerWidth }}
        >
          {review.photo ? (
            <img loading="lazy" decoding="async" alt={review.name} src={review.photo} className="absolute inset-0 size-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[72px] font-bold text-white/85" style={avatarStyle(review.name)}>
              {initials}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(11,26,74,0)] to-[rgba(11,26,74,0.9)]" />
          <div className="absolute top-5 left-[22px]">
            <p className="text-[19px] font-semibold whitespace-nowrap text-white">{review.name}</p>
            <p className="text-[13px] whitespace-nowrap text-white/70">{review.role}</p>
          </div>
          <div className="absolute top-[18px] right-[18px] flex size-[40px] items-center justify-center rounded-[12px] bg-white">
            <img loading="lazy" decoding="async" alt="" src={imgGoogleLogo} className="size-[20px]" />
          </div>
          <div className="absolute right-6 bottom-7 left-6 text-white">
            <p className="text-[18px] leading-[26px] font-medium">&ldquo;{review.quote}&rdquo;</p>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-[15px] tracking-[3px] text-[#fbbf24]">★★★★★</p>
              <p className="text-[12px] text-white/70">{review.date}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-[300px] w-[380px] rounded-[24px] bg-white p-[22px] shadow-[0px_20px_40px_-24px_rgba(11,26,74,0.35)]">
          <div className="flex items-center gap-3">
            {review.photo ? (
              <img loading="lazy" decoding="async" alt={review.name} src={review.photo} className="size-[40px] rounded-full object-cover" />
            ) : (
              <div className="flex size-[40px] items-center justify-center rounded-full text-[14px] font-semibold text-white" style={avatarStyle(review.name)}>
                {initials}
              </div>
            )}
            <div>
              <p className="text-[16px] font-bold whitespace-nowrap text-[#0b1430]">{review.name}</p>
              <p className="text-[12.5px] whitespace-nowrap text-[#5a6378]">{review.role}</p>
            </div>
          </div>
          <p className="mt-[18px] text-[15px] leading-[24px] text-[#5a6378]">&ldquo;{review.quote}&rdquo;</p>
          <div className="absolute right-[22px] bottom-[22px] left-[22px] flex items-center justify-between">
            <p className="text-[13px] tracking-[2px] text-[#25c47a]">★★★★★</p>
            <p className="text-[12px] text-[#8a93a8]">{review.date}</p>
          </div>
        </div>
      )}
    </div>
  )
}

function Stars({ src, size }) {
  return (
    <div className="flex gap-px">
      {Array.from({ length: 5 }, (_, index) => (
        <img key={index} alt="" src={src} style={{ width: size, height: size }} />
      ))}
    </div>
  )
}

// A colour pair picked from the name, so each person without a photo gets their own avatar colours.
function avatarStyle(name) {
  const hue = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360
  return { backgroundImage: `linear-gradient(135deg, hsl(${hue} 70% 55%), hsl(${(hue + 45) % 360} 65% 35%))` }
}

// The viewport width, kept up to date, so the card spread can follow the screen size.
function useWindowWidth() {
  const [width, setWidth] = useState(() => (typeof window === 'undefined' ? 1440 : window.innerWidth))

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return width
}
