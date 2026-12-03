import imgIcon from '../../assets/images/figma/6b9f5.svg'
import imgIcon1 from '../../assets/images/figma/d6f80.svg'
import imgIcon2 from '../../assets/images/figma/05f68.svg'
import imgIcon3 from '../../assets/images/figma/5c7ea.svg'
import Container from '../ui/Container.jsx'
import { Pill, SectionTitle } from '../ui/Typography.jsx'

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
  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-[72px]">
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
          <div
            aria-hidden
            className="pointer-events-none absolute top-[52px] left-[12.5%] right-[12.5%] hidden border-t-2 border-dashed border-[rgba(36,87,255,0.18)] lg:block"
          />
          {steps.map((step) => (
            <StepItem key={step.title} {...step} />
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-[22px] sm:flex-row sm:justify-center">
          <p className="text-[18px] font-semibold text-[#0b1430]">Ready? The first step is free.</p>
          <a
            data-btn
            href="#free-audit"
            className="flex h-[54px] items-center justify-center rounded-[14px] bg-[#2457ff] px-[28px] text-[16px] font-semibold whitespace-nowrap text-white"
          >
            Get my free audit
          </a>
        </div>
      </Container>
    </section>
  )
}

function StepItem({ icon, day, title, text }) {
  return (
    <div data-reveal className="relative flex flex-col items-center px-[14px] text-center">
      <div className="relative flex size-[104px] shrink-0 items-center justify-center overflow-clip rounded-[52px] bg-white shadow-[0px_0px_0px_10px_white,0px_0px_0px_11px_rgba(36,87,255,0.08)]">
        <div aria-hidden className="absolute inset-0 rounded-[52px] bg-[#ebeffd] shadow-[inset_0px_0px_0px_1px_rgba(36,87,255,0.12)]" />
        <img alt="" src={icon} className="relative size-[44px]" />
      </div>
      <span className="mt-[26px] flex h-[28px] items-center rounded-full bg-[#f1f5ff] px-[13px] text-[13px] font-semibold whitespace-nowrap text-[#5c86f5]">
        {day}
      </span>
      <h3 className="pt-[14px] text-[25px] font-semibold tracking-[-0.375px] text-[#0b1430]">{title}</h3>
      <p className="max-w-[270px] pt-2 text-[16px] leading-[24.8px] text-[#5a6378]">{text}</p>
    </div>
  )
}
