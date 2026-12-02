import { useState } from 'react'
import imgRajPatel from '../../assets/images/figma/ca58f.png'
import imgSarah from '../../assets/images/figma/de5e9.png'
import imgAmanda from '../../assets/images/figma/8c8d0.png'
import imgGoogleLogo from '../../assets/images/figma/43cac.svg'
import imgStarGoogle from '../../assets/images/figma/93da1.svg'
import imgTrustpilotLogo from '../../assets/images/figma/7612a.svg'
import imgStarTrustpilot from '../../assets/images/figma/47366.svg'
import imgPrevArrow from '../../assets/images/figma/73ede.svg'
import imgNextArrow from '../../assets/images/figma/0de5d.svg'

const reviews = [
  { name: 'Carlos Martinez', role: 'Owner, Martinez HVAC', quote: 'Fast replies and good advice. We now show up on Google Maps when people search for us.', date: '09/15/2026' },
  { name: 'Amanda Brooks', role: 'Owner, Brooks Landscaping', quote: 'Good team. They explained everything in simple words and finished on time.', date: '09/02/2026', photo: imgAmanda },
  { name: 'Raj Patel', role: 'Owner, Patel Roofing', quote: 'Our old site never got calls. Now the website brings in most of our new jobs. Very easy to work with.', date: '11/04/2026', photo: imgRajPatel },
  { name: 'Sarah Rodriguez', role: 'Manager, Bayshore Dental', quote: 'They wrote it, built it and set up Google for us. All I had to do was approve the pages.', date: '10/21/2026', photo: imgSarah },
  { name: 'David Lewis', role: 'Owner, Lewis Remodeling', quote: 'People actually fill in the quote form now. Leads come in with photos, which saves us a lot of time.', date: '10/09/2026' },
  { name: 'Maria Gonzalez', role: 'Owner, Gonzalez Plumbing', quote: 'Clear price from the start and no pushy sales talk. Our calls went up in the first month.', date: '09/09/2026' },
]

const starRow = (src, count, className) =>
  Array.from({ length: count }, (_, i) => (
    <div key={i} className={className}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={src} />
    </div>
  ))

export default function Reviews() {
  const [active, setActive] = useState(0)

  return (
    <div className="relative size-full">
      <div className="absolute bg-[#f4f6fb] h-[1063px] left-[32px] overflow-clip top-0 w-[1440px]">
        <div className="absolute content-stretch flex flex-col items-center left-[64px] right-[64px] top-[71px]">
          <div className="content-stretch flex h-[30px] items-center px-[14px] relative rounded-[999px] shrink-0">
            <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[999px]" />
            <div className="content-stretch flex items-start pr-[8px] relative shrink-0">
              <div className="bg-[#2457ff] relative rounded-[3px] shrink-0 size-[6px]" />
            </div>
            <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] text-center whitespace-nowrap">Reviews</p>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.18)]" />
          </div>
          <div className="content-stretch flex flex-col h-[70px] items-center pt-[18px] relative shrink-0 w-[907px]">
            <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] text-center tracking-[-1.2px] whitespace-nowrap">
              <span className="leading-[51.84px]">{`Local business owners `}</span>
              <span className="leading-[51.84px] text-[#2457ff]">love working with us.</span>
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0">
            <p className="leading-[28.8px] relative shrink-0 text-[#5a6378] text-[18px] text-center w-[560px]">
              See what our clients say about their experience and the results they got.
            </p>
          </div>
          <div className="content-stretch flex gap-[14px] h-[96.531px] items-start pt-[26px] relative shrink-0 w-[500.396px]">
            <div className="content-stretch flex gap-[14px] h-full items-center pl-[16px] pr-[22px] py-[12px] relative rounded-[16px] shrink-0">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[16px]" />
              <div className="relative shrink-0 size-[28px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGoogleLogo} />
              </div>
              <div className="h-[46.531px] relative shrink-0 w-[120.406px]">
                <p className="-translate-x-1/2 absolute font-bold leading-[31.2px] left-[19.5px] text-[#0b1430] text-[26px] text-center top-0 whitespace-nowrap">5.0</p>
                <div className="absolute content-stretch flex gap-px items-start left-[46.41px] top-0">
                  {starRow(imgStarGoogle, 5, 'relative shrink-0 size-[14px]')}
                </div>
                <p className="-translate-x-1/2 absolute leading-[normal] left-[60.2px] text-[#5a6378] text-[12.5px] text-center top-[31.2px] whitespace-nowrap">on Google</p>
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
            </div>
            <div className="h-full relative rounded-[16px] shrink-0 w-[285.99px]">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[16px]" />
              <div className="absolute h-[25px] left-[16px] overflow-clip top-[22.77px] w-[104px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrustpilotLogo} />
              </div>
              <p className="-translate-x-1/2 absolute font-bold leading-[31.2px] left-[153px] text-[#0b1430] text-[26px] text-center top-[12px] whitespace-nowrap">4.9</p>
              <div className="absolute content-stretch flex gap-px h-[16px] items-start left-[182.99px] top-[14px]">
                {starRow(imgStarTrustpilot, 5, 'relative shrink-0 size-[16px]')}
              </div>
              <p className="-translate-x-1/2 absolute leading-[normal] left-[218.99px] text-[#5a6378] text-[12.5px] text-center top-[36.2px] whitespace-nowrap">on Trustpilot</p>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
            </div>
          </div>
        </div>

        <div className="absolute left-[64px] right-[64px] top-[339.53px] h-[600px]">
          {reviews.map((review, index) => (
            <ReviewCard
              key={review.name}
              review={review}
              position={getPosition(index, active, reviews.length)}
              onSelect={() => setActive(index)}
            />
          ))}

          <button
            type="button"
            onClick={() => setActive((active - 1 + reviews.length) % reviews.length)}
            aria-label="Previous review"
            className="absolute z-10 flex size-[40px] items-center justify-center rounded-[12px] bg-[#0b1a4a] transition duration-200 hover:scale-105 hover:bg-[#16296b]"
            style={{ left: 'calc(50% - 254px)', top: 'calc(50% - 20px)' }}
          >
            <img alt="" src={imgPrevArrow} className="size-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => setActive((active + 1) % reviews.length)}
            aria-label="Next review"
            className="absolute z-10 flex size-[40px] items-center justify-center rounded-[12px] bg-[#2457ff] transition duration-200 hover:scale-105 hover:bg-[#1c46d6]"
            style={{ left: 'calc(50% + 214px)', top: 'calc(50% - 20px)' }}
          >
            <img alt="" src={imgNextArrow} className="size-[18px]" />
          </button>
        </div>
        <div data-btn className="absolute bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center left-[635px] px-[28px] rounded-[14px] top-[949.53px]">
          <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">Get a free audit</p>
        </div>
      </div>
    </div>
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

const layouts = {
  center: { x: 0, scale: 1, opacity: 1, zIndex: 3 },
  right: { x: 420, scale: 0.86, opacity: 0.7, zIndex: 2 },
  left: { x: -420, scale: 0.86, opacity: 0.7, zIndex: 2 },
  hidden: { x: 0, scale: 0.7, opacity: 0, zIndex: 0 },
}

function ReviewCard({ review, position, onSelect }) {
  const layout = layouts[position]
  const isCenter = position === 'center'
  const initials = review.name.split(' ').map((word) => word[0]).join('')

  return (
    <div
      onClick={isCenter ? undefined : onSelect}
      className={`absolute top-1/2 left-1/2 transition duration-500 ${isCenter ? '' : 'cursor-pointer hover:-translate-y-1'} ${position === 'hidden' ? 'pointer-events-none' : ''}`}
      style={{
        transform: `translate(-50%, -50%) translateX(${layout.x}px) scale(${layout.scale})`,
        opacity: layout.opacity,
        zIndex: layout.zIndex,
        transitionTimingFunction: 'cubic-bezier(0.3, 0.9, 0.3, 1)',
        transitionDuration: '700ms',
      }}
    >
      {isCenter ? (
        <div className="relative h-[520px] w-[420px] overflow-hidden rounded-[26px] bg-[#0b1a4a] shadow-[0px_40px_70px_-36px_rgba(11,26,74,0.7)]">
          {review.photo ? (
            <img alt="" src={review.photo} className="absolute inset-0 size-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#1d3a8a] to-[#0b1a4a] text-[72px] font-bold text-white/30">
              {initials}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(11,26,74,0)] to-[rgba(11,26,74,0.9)]" />
          <div className="absolute top-[20px] left-[22px]">
            <p className="text-[19px] font-semibold whitespace-nowrap text-white">{review.name}</p>
            <p className="text-[13px] whitespace-nowrap text-white/70">{review.role}</p>
          </div>
          <div className="absolute top-[18px] right-[18px] flex size-[40px] items-center justify-center rounded-[12px] bg-white">
            <img alt="" src={imgGoogleLogo} className="size-[20px]" />
          </div>
          <div className="absolute right-[24px] bottom-[28px] left-[24px] text-white">
            <p className="text-[18px] leading-[26px] font-medium">&ldquo;{review.quote}&rdquo;</p>
            <div className="mt-[16px] flex items-center justify-between">
              <p className="text-[15px] tracking-[3px] text-[#fbbf24]">★★★★★</p>
              <p className="text-[12px] text-white/70">{review.date}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-[300px] w-[380px] rounded-[24px] bg-white p-[22px] shadow-[0px_20px_40px_-24px_rgba(11,26,74,0.35)]">
          <div className="flex items-center gap-[12px]">
            {review.photo ? (
              <img alt="" src={review.photo} className="size-[40px] rounded-full object-cover" />
            ) : (
              <div className="flex size-[40px] items-center justify-center rounded-full bg-[#eaf0ff] text-[14px] font-semibold text-[#2457ff]">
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
