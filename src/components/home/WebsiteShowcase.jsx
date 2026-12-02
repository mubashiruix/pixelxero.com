import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import imgImageUpEstimating from '../../assets/images/figma/8ca4f.png'
import imgImagePalmer from '../../assets/images/figma/6b251.png'
import imgImagePack from '../../assets/images/figma/d070c.png'
import imgImageConstruction from '../../assets/images/figma/743a4.png'
import imgImageOpulent from '../../assets/images/figma/17bbb.png'
import imgImageEllaMason from '../../assets/images/figma/358f6.png'
import imgIcon from '../../assets/images/figma/40c76.svg'
import imgIcon1 from '../../assets/images/figma/1b7c5.svg'
import imgIcon2 from '../../assets/images/figma/14947.svg'
import imgIcon3 from '../../assets/images/figma/93118.svg'

const CARD_STEP = 330
const MAX_OFFSET = 2

// Projects in the row. Projects without written copy show only their image and name.
const projects = [
  {
    image: imgImageUpEstimating,
    title: 'UP Estimating',
    subtitle: 'Construction estimating',
    location: 'USA',
    badge: true,
    headline: 'A homepage that turns builders into quote requests.',
    points: ['Quote form on the first screen, with plan upload', 'Turnaround time and 50% off shown in the headline', 'Trust points right at the top'],
    tags: ['UX/UI design', 'Copywriting', 'Development'],
  },
  { image: imgImagePalmer, title: 'Palmer Estimating', subtitle: 'Construction estimating' },
  { image: imgImagePack, title: 'Pack and Packaging', subtitle: 'Custom boxes' },
  { image: imgImageConstruction, title: 'Construction Estimate', subtitle: 'Construction estimating' },
  { image: imgImageOpulent, title: 'Opulent Spaces', subtitle: 'Interior design' },
  { image: imgImageEllaMason, title: 'Ella Mason', subtitle: 'Hospitality' },
]

export default function WebsiteShowcase() {
  const [active, setActive] = useState(0)
  const featuredRef = useRef(null)
  const project = projects[active]

  // The row keeps the selected project in view: one card before it when possible.
  const offset = Math.min(Math.max(active - 1, 0), MAX_OFFSET)
  const go = (next) => setActive(Math.max(0, Math.min(projects.length - 1, next)))

  // Blur-fade the featured card in whenever the selection changes.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !featuredRef.current) return
    gsap.fromTo(
      featuredRef.current,
      { autoAlpha: 0, x: 30, filter: 'blur(8px)' },
      { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', clearProps: 'filter' },
    )
  }, [active])

  return (
    <div className="bg-[#f6f8fc] relative size-full">
      <div className="absolute h-[1178.333px] left-0 right-0 top-[-38px]">
        <div className="absolute h-[142.333px] left-[64px] right-[63.13px] top-[112px]">
          <div className="absolute h-[142.333px] left-0 top-0 w-[1077.333px]">
            <div className="absolute h-[22.333px] left-0 right-0 top-0">
              <div className="absolute content-stretch flex gap-[10px] items-center left-0 top-[6.33px]">
                <div className="bg-gradient-to-r from-[#2457ff] h-[2px] relative rounded-[2px] shrink-0 to-[#25c4ff] w-[18px]" />
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] tracking-[1.04px] uppercase whitespace-nowrap">
                  Our work
                </p>
              </div>
            </div>
            <div className="absolute h-[120px] left-0 right-0 top-[22.33px]">
              <p className="absolute font-semibold leading-[0] left-0 text-[#0b1430] text-[48px] top-[15.67px] tracking-[-1.2px] w-[671px]">
                <span className="leading-[51.84px]">{`Websites made to bring in work, `}</span>
                <span className="leading-[51.84px] text-[#2457ff]">not just to look nice.</span>
              </p>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[12px] items-start left-[1198px] top-[92.33px]">
            <p className="flex h-[50px] items-center text-[13px] font-semibold tracking-[0.5px] whitespace-nowrap text-[#5a6378] tabular-nums">
              {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </p>
            <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous projects" className="border-2 border-[rgba(0,0,0,0.92)] border-solid content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[50px] transition duration-200 hover:scale-105 disabled:opacity-40 disabled:hover:scale-100">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[14px]" />
              <div className="relative shrink-0 size-[18px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]" />
            </button>
            <button type="button" onClick={() => go(active + 1)} disabled={active === projects.length - 1} aria-label="Next projects" className="bg-[#2457ff] content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[50px] transition duration-200 hover:scale-105 hover:bg-[#1c46d6] disabled:opacity-40 disabled:hover:scale-100">
              <div className="relative shrink-0 size-[18px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
            </button>
          </div>
        </div>

        <div className="absolute h-[584px] left-[64px] right-[64px] top-[254.33px]">
          <div className="absolute h-[540px] left-0 overflow-clip right-0 rounded-[30px] shadow-[0px_40px_70px_-50px_rgba(11,26,74,0.5)] top-[44px]">
            <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[30px]" />
            <div className="absolute h-[540px] left-0 top-0 w-[820px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 820 540' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -30 -40 0 164 0)'><stop stop-color='rgba(37,196,255,0.25)' offset='0'/><stop stop-color='rgba(37,196,255,0)' offset='0.7'/></radialGradient></defs></svg>\"), linear-gradient(166.52118591437375deg, rgb(228, 236, 255) 8.4861%, rgb(201, 216, 255) 91.514%)" }}>
              <div className="absolute bg-white content-stretch flex flex-col h-[484px] items-start left-[44px] overflow-clip rounded-[14px] top-[32px] w-[732px]">
                <div className="bg-[#f1f3f8] content-stretch flex gap-[6px] h-[30px] items-center px-[12px] relative shrink-0 w-full">
                  <div className="bg-[#ff5f57] relative rounded-[4.5px] shrink-0 size-[9px]" />
                  <div className="bg-[#febc2e] relative rounded-[4.5px] shrink-0 size-[9px]" />
                  <div className="bg-[#28c840] relative rounded-[4.5px] shrink-0 size-[9px]" />
                  <div className="content-stretch flex items-start pl-[12px] relative shrink-0">
                    <div className="bg-white content-stretch flex flex-col items-start px-[10px] py-[3px] relative rounded-[6px] shrink-0">
                      <p className="leading-[normal] relative shrink-0 text-[#6b7280] text-[11px] whitespace-nowrap">upestimating.com</p>
                    </div>
                  </div>
                </div>
                <div className="h-[454px] relative shrink-0 w-full">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={project.image} />
                </div>
              </div>
            </div>
            <div ref={featuredRef} className="absolute bottom-0 left-[820px] top-0 w-[492px]">
              <div className="absolute content-stretch flex gap-[14px] h-[52px] items-center left-[44px] right-[44px] top-[44px]">
                <div className="content-stretch flex flex-col items-center justify-center relative rounded-[14px] shrink-0 size-[52px]">
                  <div aria-hidden className="absolute bg-[#eef3ff] inset-0 pointer-events-none rounded-[14px]" />
                  <div className="relative shrink-0 size-[22px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.12)]" />
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[197.479px]">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[normal] relative shrink-0 text-[#0b1430] text-[18px] whitespace-nowrap">{project.title}</p>
                  </div>
                  <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[14.5px] whitespace-nowrap">{project.location ? `${project.subtitle} · ${project.location}` : project.subtitle}</p>
                </div>
              </div>
              <div className="absolute h-[117px] left-[44px] right-[44px] top-[96px]">
                <p className="absolute font-semibold leading-[34.5px] left-0 text-[#0b1430] text-[30px] top-[26px] tracking-[-0.6px] w-[404px]">
                  {project.headline}
                </p>
              </div>
              {project.points && (
              <div className="absolute content-stretch flex flex-col items-start left-[44px] right-[44px] top-[213px]">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#5a6378] text-[12.5px] tracking-[1px] uppercase whitespace-nowrap">What we did</p>
              </div>
              )}
              <div className="absolute content-stretch flex flex-col gap-[11px] h-[103px] items-start left-[44px] pt-[12px] top-[228px] w-[404px]">
                {project.points?.map((item) => (
                  <div key={item} className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
                    <div className="content-stretch flex items-start pt-[4px] relative shrink-0">
                      <div className="relative shrink-0 size-[14px]">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                      </div>
                    </div>
                    <p className="leading-[22.4px] relative shrink-0 text-[#0b1430] text-[16px] whitespace-nowrap">{item}</p>
                  </div>
                ))}
              </div>
              <div className="absolute content-stretch flex flex-col h-[169px] items-start justify-end left-[44px] top-[331px] w-[404px]">
                <div className="content-stretch flex gap-[8px] h-[32px] items-start relative shrink-0 w-full">
                  {project.tags?.map((tag) => (
                    <div key={tag} className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[9px] shrink-0">
                      <div aria-hidden className="absolute bg-[#f4f7ff] inset-0 pointer-events-none rounded-[9px]" />
                      <p className="font-medium leading-[normal] relative shrink-0 text-[#0b1430] text-[13.5px] whitespace-nowrap">{tag}</p>
                      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.12)]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_1px_rgba(11,20,48,0.09)]" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out" style={{ transform: `translateX(${-offset * CARD_STEP}px)` }}>
          {projects.map((item, index) => (
            <ShowcaseCard
              key={item.title}
              left={64 + index * CARD_STEP}
              image={item.image}
              title={item.title}
              subtitle={item.subtitle}
              badge={index === active}
              active={index === active}
              onSelect={() => setActive(index)}
            />
          ))}
        </div>
      </div>

      <div className="absolute h-[22.333px] left-[64px] top-[74px] w-[1077.333px]">
        <div className="absolute content-stretch flex gap-[10px] items-center left-0 top-[6.33px]">
          <div className="bg-gradient-to-r from-[#2457ff] h-[2px] relative rounded-[2px] shrink-0 to-[#25c4ff] w-[18px]" />
          <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] tracking-[1.04px] uppercase whitespace-nowrap">Our work</p>
        </div>
      </div>
    </div>
  )
}

function ShowcaseCard({ left, image, title, subtitle, badge = false, active = false, onSelect }) {
  return (
    <div
      data-reveal
      onClick={onSelect}
      style={{ left }}
      className={`pointer-events-auto absolute h-[190px] cursor-pointer overflow-clip rounded-[18px] top-[864.33px] w-[314px] transition duration-300 ease-out hover:-translate-y-1.5 ${active ? 'shadow-[0_0_0_3px_#2457ff]' : ''}`}
    >
      <div aria-hidden className="absolute bg-[#0b1430] inset-0 pointer-events-none rounded-[18px]" />
      <div className="absolute bg-[#0b1430] content-stretch flex flex-col h-[190px] items-start left-0 overflow-clip top-0 w-[314px]">
        <div className="h-[190px] relative rounded-[9px] shrink-0 w-full">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9px] size-full" src={image} />
        </div>
      </div>
      <div className="absolute bg-gradient-to-t from-[rgba(11,20,48,0.85)] h-[190px] left-0 to-[rgba(11,20,48,0.3)] top-0 w-[314px]" />
      <div className="absolute content-stretch flex flex-col items-start left-0 px-[18px] py-[14px] top-[126.67px] w-[314px]">
        <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">{title}</p>
        <p className="leading-[normal] relative shrink-0 text-[13px] text-[rgba(255,255,255,0.72)] whitespace-nowrap">{subtitle}</p>
      </div>
      {badge && (
        <div className="absolute bg-[#2457ff] content-stretch flex h-[26px] items-center left-[12px] px-[12px] rounded-[999px] top-[12px] w-[95.302px]">
          <p className="font-semibold leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap">Now viewing</p>
        </div>
      )}
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_1px_rgba(11,20,48,0.09)]" />
    </div>
  )
}
