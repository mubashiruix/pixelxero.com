import { useState, useRef, useEffect } from 'react'
import Container from '../ui/Container.jsx'
import imgStepFreeCheck from '../../assets/images/services/step-free-check.webp'
import imgStepFixedPrice from '../../assets/images/services/step-fixed-price.webp'
import imgStepBuild from '../../assets/images/services/step-build.webp'
import imgStepGoLive from '../../assets/images/services/step-go-live.webp'

const steps = [
  { label: 'Day 1 to 2', chipTitle: 'Audit ready', chipText: '3 things to fix', icon: 'dot', title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', image: imgStepFreeCheck, alt: 'Designer checking a website at a desk', position: 'object-[18%_50%]' },
  { label: 'Day 3', chipTitle: 'Quote', chipText: 'Website from $599 · signed', icon: 'check', title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: imgStepFixedPrice, alt: 'Team agreeing a fixed price at a whiteboard', position: 'object-[38%_50%]' },
  { label: 'Weeks 1 to 3', chipTitle: 'Progress', chipText: 'Pages built: 6 of 9', icon: 'bar', title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: imgStepBuild, alt: 'Custom air filters website being built', position: 'object-[58%_50%]' },
  { label: 'Week 4', chipTitle: 'Live', chipText: 'New call just now', icon: 'live', title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: imgStepGoLive, alt: 'Team in an office as a new website goes live', position: 'object-[68%_50%]' },
]

/** How it works: navy numbered rail + image step cards. Shared by Pricing and About. */
export default function StepsSection() {
  const stepsRef = useRef(null)
  const [stepsInView, setStepsInView] = useState(false)
  useEffect(() => {
    const el = stepsRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStepsInView(true); return undefined }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setStepsInView(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
      <section ref={stepsRef} className={`steps-section relative overflow-hidden bg-[#06102e] py-[48px] text-white md:py-[56px] lg:py-[64px] ${stepsInView ? 'is-inview' : ''}`}>
        <style>{`
          section.steps-section{background-color:#06102e;background-image:radial-gradient(900px 540px at 8% -10%,rgba(36,87,255,.5),transparent 60%),radial-gradient(820px 520px at 100% 112%,rgba(37,196,255,.24),transparent 60%),linear-gradient(135deg,#12257a 0%,#0b1a4a 48%,#06102e 100%)}
          .steps-glow{position:absolute;border-radius:9999px;filter:blur(80px);pointer-events:none;animation:steps-drift 12s ease-in-out infinite alternate}
          @keyframes steps-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(56px,28px,0) scale(1.16)}}
          .steps-head{opacity:0;transform:translateY(34px);transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1)}
          .steps-section.is-inview .steps-head{opacity:1;transform:none}
          .steps-accent{background:linear-gradient(90deg,#7fa6ff,#5cd3ff,#7fa6ff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:steps-shimmer 4.5s linear infinite}
          @keyframes steps-shimmer{to{background-position:200% center}}
          .steps-rail{transform:scaleX(0);transform-origin:left center;transition:transform 1.5s cubic-bezier(.22,1,.36,1) .35s;background-image:radial-gradient(circle at 2px 50%,#25c4ff 2px,rgba(37,196,255,0) 2.6px);background-size:15px 100%;background-repeat:repeat-x}
          .steps-rail-dot{position:absolute;top:20px;left:12.04%;width:11px;height:11px;border-radius:9999px;background:#5cd3ff;box-shadow:0 0 0 5px rgba(92,211,255,.25),0 0 18px rgba(92,211,255,.9);opacity:0;animation:steps-dot-travel 3.6s ease-in-out 1.9s infinite}
          @keyframes steps-dot-travel{0%{left:12.04%;opacity:0}8%{opacity:1}92%{opacity:1}100%{left:calc(87.96% - 11px);opacity:0}}
          .steps-section.is-inview .steps-rail{transform:scaleX(1)}
          .steps-number{opacity:0;transform:scale(.35);transition:opacity .45s ease,transform .6s cubic-bezier(.34,1.56,.64,1)}
          .steps-section.is-inview .steps-number{opacity:1;transform:scale(1)}
          .steps-card{opacity:0;transform:translateY(56px);transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1),box-shadow .45s ease}
          .steps-section.is-inview .steps-card{opacity:1;transform:none}
          .steps-card:hover{transform:translateY(-10px);box-shadow:0 48px 80px -44px rgba(37,196,255,.75),0 0 0 1px rgba(127,166,255,.45)}
          .steps-img{transform:scale(1.08);transition:transform 1.1s cubic-bezier(.22,1,.36,1)}
          .steps-card:hover .steps-img{transform:scale(1.16)}
          .steps-pill{opacity:0;transform:translateY(-22px);transition:opacity .65s ease,transform .65s cubic-bezier(.22,1,.36,1)}
          .steps-section.is-inview .steps-pill{opacity:1;transform:none}
          .steps-card:hover .steps-pill{transform:translateY(-4px)}
          .steps-progress{width:0;transition:width 1.4s cubic-bezier(.22,1,.36,1) 1.15s}
          .steps-section.is-inview .steps-progress{width:66.666%}
          .steps-live{position:relative}
          .steps-live::after{content:"";position:absolute;inset:-5px;border-radius:9999px;border:2px solid rgba(34,197,94,.65);animation:steps-pulse 1.8s ease-out infinite}
          @keyframes steps-pulse{0%{transform:scale(.55);opacity:1}100%{transform:scale(1.45);opacity:0}}
          .steps-bottom{opacity:0;transform:translateY(24px);transition:opacity .8s ease 1.05s,transform .8s cubic-bezier(.22,1,.36,1) 1.05s}
          .steps-section.is-inview .steps-bottom{opacity:1;transform:none}
          @media (prefers-reduced-motion: reduce){.steps-section *{animation:none!important;transition:none!important}.steps-head,.steps-number,.steps-card,.steps-pill,.steps-bottom{opacity:1;transform:none}.steps-rail{transform:scaleX(1)}.steps-rail-dot{display:none}.steps-progress{width:66.666%}}
        `}</style>
        <span aria-hidden className="steps-glow left-[-120px] top-[-90px] size-[360px] bg-[#2457ff]/35" />
        <span aria-hidden className="steps-glow bottom-[-150px] right-[-80px] size-[400px] bg-[#25c4ff]/20" style={{ animationDelay: '-6s' }} />
        <Container className="relative">
          <div className="steps-head flex flex-col items-center text-center">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="h-[2px] w-[18px] rounded-[2px] bg-gradient-to-r from-[#7fa6ff] to-[#5cd3ff]" />
              <p className="text-[13px] font-semibold uppercase tracking-[1.17px] text-[#8fb0ff]">How it works</p>
            </div>
            <h2 className="pt-4 text-[36px] font-semibold leading-[1.1] tracking-[-1.2px] sm:text-[46px] sm:leading-[50px]">
              Four steps. <span className="steps-accent">You stay on the job.</span>
            </h2>
          </div>

          <div className="relative mt-14 lg:mt-[76px]">
            <div aria-hidden className="steps-rail absolute left-[12.04%] right-[12.04%] top-[23px] hidden h-[5px] lg:block" />
            <span aria-hidden className="steps-rail-dot z-[5] hidden lg:block" />
            <ul aria-hidden className="absolute inset-x-0 top-0 hidden grid-cols-4 gap-4 lg:grid">
              {steps.map((step, index) => (
                <li key={step.title} className="flex justify-center">
                  <span className="steps-number relative z-10 flex size-[48px] items-center justify-center rounded-full bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[18px] font-bold text-white shadow-[0_0_0_8px_rgba(36,87,255,0.25),0_16px_34px_-14px_rgba(37,196,255,0.9)]" style={{ transitionDelay: `${0.45 + index * 0.32}s` }}>{index + 1}</span>
                </li>
              ))}
            </ul>

            <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:pt-[64px]">
              {steps.map((step, index) => (
                <li key={step.title} className="steps-card group relative h-[460px] overflow-hidden rounded-[30px] shadow-[0_40px_60px_-40px_#000] lg:h-[540px]" style={{ transitionDelay: `${0.25 + index * 0.16}s` }}>
                  <img src={step.image} alt={step.alt} loading="lazy" decoding="async" className={`steps-img absolute inset-0 size-full object-cover ${step.position}`} />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#06102e]/30 via-[#06102e]/0 via-30% to-[#06102e]/95 to-70%" />
                  <span className="absolute left-[18px] top-[18px] flex h-[34px] items-center rounded-full bg-[#06102e]/60 px-3.5 text-[12.5px] font-bold uppercase tracking-[0.75px] text-white backdrop-blur-[8px]">{step.label}</span>
                  <span aria-hidden className="absolute right-[18px] top-[18px] flex size-[34px] items-center justify-center rounded-full bg-[#2457ff] text-[15px] font-bold lg:hidden">{index + 1}</span>

                  <div className="steps-pill absolute inset-x-4 top-[70px] rounded-[20px] bg-white/90 px-4 py-3.5 text-[#0b1430] shadow-[0_24px_50px_0_rgba(6,16,46,0.55)] backdrop-blur-[14px]" style={{ transitionDelay: `${0.65 + index * 0.16}s` }}>
                    <div className="flex items-center gap-2.5">
                      {(step.icon === 'dot' || step.icon === 'live') && <span aria-hidden className={`${step.icon === 'live' ? 'steps-live ' : ''}size-[9px] shrink-0 rounded-full bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,0.22)]`} />}
                      {step.icon === 'check' && (
                        <span aria-hidden className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px] bg-[#22c55e]">
                          <svg viewBox="0 0 24 24" className="size-[12px]" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                        </span>
                      )}
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[11px] font-bold uppercase tracking-[0.88px] text-[#5a6378]">{step.chipTitle}</span>
                        <span className="whitespace-nowrap pt-0.5 text-[15.5px] font-bold">{step.chipText}</span>
                      </span>
                    </div>
                    {step.icon === 'bar' && (
                      <span className="mt-2 block h-[7px] overflow-hidden rounded-full bg-[#e4ecff]">
                        <span className="steps-progress block h-full rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-x-5 bottom-7">
                    <h3 className="text-[26px] font-semibold tracking-[-0.5px]">{step.title}</h3>
                    <p className="pt-1.5 text-[14.5px] leading-[21px] text-white/80">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <p className="steps-bottom pt-9 text-center">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-[22px] py-3.5 text-[15px] font-semibold ring-1 ring-inset ring-white/[0.22] backdrop-blur-[14px]">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="#8fb0ff" strokeWidth="2" strokeLinecap="round" className="size-[20px]"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              About 2 hours of your time in total
            </span>
          </p>
        </Container>
      </section>
  )
}
