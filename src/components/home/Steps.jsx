import { useLayoutEffect, useRef } from 'react'
import imgIcon from '../../assets/images/figma/6b9f5.svg'
import imgIcon1 from '../../assets/images/figma/d6f80.svg'
import imgIcon2 from '../../assets/images/figma/05f68.svg'
import imgIcon3 from '../../assets/images/figma/5c7ea.svg'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { Pill, SectionTitle } from '../ui/Typography.jsx'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'

const steps = [
  { icon: imgIcon, day: 'Day 1 to 2', title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.' },
  { icon: imgIcon1, day: 'Day 3', title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.' },
  { icon: imgIcon2, day: 'Weeks 1 to 3', title: 'We build it', text: 'We design, write and build your site. You approve every page.' },
  { icon: imgIcon3, day: 'Week 4', title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.' },
]

const glow = {
  backgroundImage:
    'radial-gradient(circle at 0% 50%, rgba(79,123,255,0.1) 0%, rgba(79,123,255,0) 60%), radial-gradient(circle at 100% 70%, rgba(37,196,255,0.09) 0%, rgba(37,196,255,0) 60%)',
}

export default function Steps() {
  const sectionRef = useRef(null)

  // When the section scrolls into view: the line draws across, each circle pops in as the line reaches it,
  // then the day labels fade up.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true } })
        .fromTo('[data-step-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' })
        .fromTo(
          '[data-step-circle]',
          { scale: 0, rotate: -120 },
          { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.35 },
          0.25,
        )
        .fromTo('[data-step-vline]', { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'power1.inOut', stagger: 0.35 }, 0.6)
        .fromTo('[data-step-day]', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.35 }, 0.7)
        .fromTo('[data-step-text]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.35 }, 0.9)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-[48px] md:py-[56px] lg:py-[64px]">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={glow} />

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <Pill>How it works</Pill>
          <SectionTitle className="pt-[18px]">
            Four simple steps to <span className="text-[#2457ff]">more customers.</span>
          </SectionTitle>
          <p className="pt-[14px] text-[18px] leading-[28.8px] text-[#5a6378]">About 2 hours of your time. We do the rest.</p>
        </div>

        <div className="relative mt-14 grid gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="pointer-events-none absolute top-[52px] left-[12.5%] right-[12.5%] hidden h-[2px] lg:block">
            <div data-step-line className="absolute inset-0 origin-left">
              <div className="step-line-dashes absolute inset-0" />
            </div>
            <div className="step-line-pulse absolute top-1/2 left-0 size-[9px] -translate-y-1/2 rounded-full bg-[#2457ff] shadow-[0_0_12px_4px_rgba(36,87,255,0.45)]" />
          </div>
          {steps.map((step, index) => (
            <StepItem key={step.title} index={index} last={index === steps.length - 1} {...step} />
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-[22px] sm:flex-row sm:justify-center">
          <p className="text-[18px] font-semibold text-[#0b1430]">Ready? The first step is free.</p>
          <Button href="/contact#free-audit">Get my free audit</Button>
        </div>
      </Container>
    </section>
  )
}

function StepItem({ index, last, icon, day, title, text }) {
  return (
    <div data-reveal className="relative flex flex-col items-center px-[14px] text-center">
      {!last && (
        <span
          data-step-vline
          aria-hidden
          className="pointer-events-none absolute top-[52px] -bottom-[100px] left-1/2 w-[2px] origin-top -translate-x-1/2 md:hidden"
        >
          <span className="step-line-dashes-v absolute inset-0" />
          <span
            className="step-line-pulse-v absolute left-[-3.5px] top-0 size-[9px] rounded-full bg-[#2457ff] shadow-[0_0_12px_4px_rgba(36,87,255,0.45)]"
            style={{ animationDelay: `${2.4 + index * 0.8}s` }}
          />
        </span>
      )}
      <div data-step-circle className="group relative">
        <span
          aria-hidden
          className="step-ring absolute inset-0 rounded-[52px] border-2 border-[#2457ff]"
          style={{ animationDelay: `${index * 0.7}s` }}
        />
        <div
          className="step-float relative flex size-[104px] shrink-0 items-center justify-center overflow-clip rounded-[52px] bg-white shadow-[0px_0px_0px_10px_white,0px_0px_0px_11px_rgba(36,87,255,0.08)]"
          style={{ animationDelay: `${index * 0.7}s` }}
        >
          <div aria-hidden className="absolute inset-0 rounded-[52px] bg-[#ebeffd] shadow-[inset_0px_0px_0px_1px_rgba(36,87,255,0.12)]" />
          <img loading="lazy" decoding="async" alt="" src={icon} className="relative size-[44px] transition duration-300 ease-out group-hover:scale-110" />
        </div>
      </div>
      <span data-step-day className="mt-[26px] flex h-[28px] items-center rounded-full bg-[#f1f5ff] px-[13px] text-[13px] font-semibold whitespace-nowrap text-[#5c86f5]">
        {day}
      </span>
      <h3 data-step-text className="pt-[14px] text-[25px] font-semibold tracking-[-0.375px] text-[#0b1430]">{title}</h3>
      <p data-step-text className="max-w-[270px] pt-2 text-[16px] leading-[24.8px] text-[#5a6378]">{text}</p>
    </div>
  )
}
