import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'
import useCarousel from '../../lib/useCarousel.js'
import useIsPhone from '../../lib/useIsPhone.js'
import imgImageUpEstimating from '../../assets/images/services/svc-anatomy.webp'
import imgImagePalmer from '../../assets/images/figma/6b251.webp'
import imgImagePack from '../../assets/images/services/svc-landing.webp'
import imgImageConstruction from '../../assets/images/figma/743a4.webp'
import imgImageOpulent from '../../assets/images/figma/17bbb.webp'
import imgImageEllaMason from '../../assets/images/services/svc-hero-membership.webp'
import imgIcon from '../../assets/images/figma/40c76.svg'
import imgIcon1 from '../../assets/images/figma/1b7c5.svg'
import imgIcon2 from '../../assets/images/figma/14947.svg'
import imgIcon3 from '../../assets/images/figma/93118.svg'
import { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../ui/Typography.jsx'

// Projects in the row. Projects without written copy show only their image and name.
const projects = [
  {
    image: imgImageUpEstimating,
    title: 'UP Estimating',
    subtitle: 'Construction estimating',
    location: 'USA',
    headline: 'A homepage that turns builders into quote requests.',
    points: ['Quote form on the first screen, with plan upload', 'Turnaround time and 50% off shown in the headline', 'Trust points right at the top'],
    tags: ['UX/UI design', 'Copywriting', 'Development'],
  },
  {
    image: imgImagePalmer,
    title: 'Palmer Estimating',
    subtitle: 'Construction estimating',
    headline: 'A clear website that brings in industrial estimating bids.',
    points: ['Quote form on the first screen', 'A service page for each type of estimate', 'Simple steps from plans to price'],
    tags: ['Web design', 'SEO', 'Development'],
  },
  {
    image: imgImagePack,
    title: 'Pack and Packaging',
    subtitle: 'Custom boxes',
    headline: 'An easy online shop for ordering custom boxes.',
    points: ['Clear categories for each box type', 'Quote request for custom sizes', 'Sample photos and trust points near the top'],
    tags: ['UX/UI design', 'E-commerce', 'Copywriting'],
  },
  {
    image: imgImageConstruction,
    title: 'Construction Estimate',
    subtitle: 'Construction estimating',
    headline: 'A simple site that makes requesting an estimate easy.',
    points: ['Short form that asks only what is needed', 'Project types listed in plain language', 'Phone and email options on every page'],
    tags: ['UX/UI design', 'Copywriting', 'Development'],
  },
  {
    image: imgImageOpulent,
    title: 'Opulent Spaces',
    subtitle: 'Interior design',
    headline: 'A portfolio site that shows interior projects beautifully.',
    points: ['Project gallery grouped by room type', 'Consultation booking button on every page', 'Designer story and client reviews'],
    tags: ['Web design', 'Photography layout', 'SEO'],
  },
  {
    image: imgImageEllaMason,
    title: 'Ella Mason',
    subtitle: 'Hospitality',
    headline: 'A booking-first website for a hospitality brand.',
    points: ['Book a table or a stay from the first screen', 'Menu and event pages that are easy to scan', 'Photos and reviews that build trust'],
    tags: ['UX/UI design', 'Copywriting', 'Development'],
  },
]

const panelBackground = {
  backgroundImage:
    'radial-gradient(ellipse at 20% 0%, rgba(37,196,255,0.25) 0%, rgba(37,196,255,0) 70%), linear-gradient(166.5deg, rgb(228, 236, 255) 8.5%, rgb(201, 216, 255) 91.5%)',
}

export default function WebsiteShowcase() {
  const [active, setActive] = useState(0)
  const featuredRef = useRef(null)
  const { viewportRef, trackRef, step, maxOffset } = useCarousel(projects.length)
  const isPhone = useIsPhone()
  const project = projects[active]

  // The row keeps the selected project in view: one card before it when possible.
  const offset = Math.min(Math.max(active - 1, 0), maxOffset)
  // On phones each card fills the row, so the track moves one full card per step.
  const trackTransform = isPhone
    ? `translateX(calc(${-active} * 100% / ${projects.length}))`
    : `translateX(${-offset * step}px)`
  // The row loops: after the last project it starts again from the first, and the other way round.
  const count = projects.length
  const go = (next) => setActive(((next % count) + count) % count)

  // Moves on by itself every few seconds; paused while the pointer is over the section.
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined
    const timer = setInterval(() => setActive((current) => (current + 1) % count), 5000)
    return () => clearInterval(timer)
  }, [paused, active, count])

  // Blur-fade the details in whenever the selection changes.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !featuredRef.current) return
    gsap.fromTo(
      featuredRef.current,
      { autoAlpha: 0, x: 30, filter: 'blur(8px)' },
      { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', clearProps: 'filter' },
    )
  }, [active])

  return (
    <section
      id="our-work"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="relative bg-[#f6f8fc] py-[64px] md:py-[80px] lg:py-[96px]"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-start">
            <Eyebrow>Our work</Eyebrow>
            <SectionTitle className="max-w-[671px] pt-4">
              Websites made to bring in work, <span className="text-[#2457ff]">not just to look nice.</span>
            </SectionTitle>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="text-[13px] font-semibold tabular-nums tracking-[0.5px] whitespace-nowrap text-[#5a6378]">
              {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous projects"
              className={`relative flex size-[50px] items-center justify-center rounded-[14px] border-2 border-solid border-[rgba(0,0,0,0.92)] bg-white ${liftClass}`}
            >
              <img loading="lazy" decoding="async" alt="" src={imgIcon} className="size-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next projects"
              className={`flex size-[50px] items-center justify-center rounded-[14px] bg-[#2457ff] ${liftClass} hover:bg-[#1c46d6]`}
            >
              <img loading="lazy" decoding="async" alt="" src={imgIcon1} className="size-[18px]" />
            </button>
          </div>
        </div>

        <div className="mt-11 flex flex-col overflow-clip rounded-[30px] bg-white shadow-[0px_40px_70px_-50px_rgba(11,26,74,0.5)] ring-1 ring-[rgba(11,20,48,0.09)] lg:h-[540px] lg:flex-row">
          <div className="relative h-[320px] shrink-0 overflow-clip sm:h-[400px] lg:h-auto lg:min-w-0 lg:flex-1" style={panelBackground}>
            <div className="absolute inset-x-4 top-4 bottom-4 flex flex-col overflow-clip rounded-[14px] bg-white shadow-[0px_40px_70px_-24px_rgba(0,0,0,0.25)] lg:inset-[32px] lg:h-auto lg:w-auto">
              <div className="flex h-[30px] shrink-0 items-center gap-[6px] bg-[#f1f3f8] px-3">
                <div className="size-[9px] rounded-[4.5px] bg-[#ff5f57]" />
                <div className="size-[9px] rounded-[4.5px] bg-[#febc2e]" />
                <div className="size-[9px] rounded-[4.5px] bg-[#28c840]" />
                <div className="pl-3">
                  <p className="rounded-[6px] bg-white px-[10px] py-[3px] text-[11px] whitespace-nowrap text-[#6b7280]">
                    {project.title.toLowerCase().replace(/\s+/g, '')}.com
                  </p>
                </div>
              </div>
              <div className="relative min-h-0 flex-1">
                <img loading="lazy" decoding="async" alt="" src={project.image} className="absolute inset-0 size-full object-contain object-top" />
              </div>
            </div>
          </div>

          <div ref={featuredRef} className="flex flex-1 flex-col p-6 sm:p-10 lg:w-[380px] lg:flex-none lg:p-[32px] xl:w-[492px] xl:p-[44px]">
            <div className="flex items-center gap-[14px]">
              <div className="flex size-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#eef3ff]">
                <img loading="lazy" decoding="async" alt="" src={imgIcon2} className="size-[22px]" />
              </div>
              <div className="flex flex-col items-start">
                <p className="text-[18px] font-bold text-[#0b1430]">{project.title}</p>
                <p className="text-[14.5px] text-[#5a6378]">
                  {project.location ? `${project.subtitle} · ${project.location}` : project.subtitle}
                </p>
              </div>
            </div>

            {project.headline && (
              <p className="pt-[26px] text-[26px] leading-[1.15] font-semibold tracking-[-0.6px] text-[#0b1430] sm:text-[30px]">
                {project.headline}
              </p>
            )}

            {project.points && (
              <>
                <p className="pt-[22px] text-[12.5px] font-semibold tracking-[1px] uppercase text-[#5a6378]">What we did</p>
                <ul className="flex flex-col gap-[11px] pt-3">
                  {project.points.map((item) => (
                    <li key={item} className="flex items-start gap-[10px] text-[16px] leading-[22.4px] text-[#0b1430]">
                      <img loading="lazy" decoding="async" alt="" src={imgIcon3} className="mt-1 size-[14px] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {project.tags && (
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {project.tags.map((tag) => (
                  <li key={tag} className="flex h-[32px] items-center rounded-[9px] bg-[#f4f7ff] px-3 text-[13.5px] font-medium whitespace-nowrap text-[#0b1430]">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div ref={viewportRef} className="mt-[22px] hidden overflow-hidden py-2 md:block">
          <div
            ref={trackRef}
            className="flex gap-0 transition-transform duration-500 ease-out md:gap-4"
            style={{ transform: trackTransform, width: isPhone ? `${projects.length * 100}%` : undefined }}
          >
            {projects.map((item, index) => (
              <ShowcaseCard
                key={item.title}
                image={item.image}
                title={item.title}
                subtitle={item.subtitle}
                active={index === active}
                onSelect={() => setActive(index)}
                style={isPhone ? { width: `${100 / projects.length}%` } : undefined}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

function ShowcaseCard({ image, title, subtitle, active, onSelect, style }) {
  return (
    <button
      type="button"
      data-reveal
      onClick={onSelect}
      aria-pressed={active}
      style={style}
      className={`relative h-[190px] w-full shrink-0 overflow-clip md:w-[314px] md:max-w-[78vw] rounded-[18px] bg-[#0b1430] text-left [transform:translateZ(0)] transition duration-300 ease-out hover:-translate-y-1.5 ${
        active ? 'shadow-[0_0_0_3px_#2457ff]' : ''
      }`}
    >
      <img loading="lazy" decoding="async" alt="" src={image} className="absolute inset-0 size-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[rgba(11,20,48,0.85)] to-[rgba(11,20,48,0.3)]" />
      {active && (
        <span className="absolute top-3 left-3 flex h-[26px] items-center rounded-full bg-[#2457ff] px-3 text-[12px] font-semibold whitespace-nowrap text-white">
          Now viewing
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 flex flex-col items-start px-[18px] py-[14px]">
        <span className="text-[16px] font-bold whitespace-nowrap text-white">{title}</span>
        <span className="text-[13px] whitespace-nowrap text-[rgba(255,255,255,0.72)]">{subtitle}</span>
      </span>
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0px_1px_rgba(11,20,48,0.09)]" />
    </button>
  )
}
