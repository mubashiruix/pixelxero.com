import imgIcon from '../../assets/images/figma/6b9f5.svg'
import imgIcon1 from '../../assets/images/figma/d6f80.svg'
import imgIcon2 from '../../assets/images/figma/05f68.svg'
import imgIcon3 from '../../assets/images/figma/5c7ea.svg'

const steps = [
  { icon: imgIcon, day: 'Day 1 to 2', title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', left: 0 },
  { icon: imgIcon1, day: 'Day 3', title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', left: 333 },
  { icon: imgIcon2, day: 'Weeks 1 to 3', title: 'We build it', text: 'We design, write and build your site. You approve every page.', left: 666 },
  { icon: imgIcon3, day: 'Week 4', title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', left: 999 },
]

export default function Steps() {
  return (
    <div className="content-stretch flex flex-col items-center relative size-full">
      <div className="bg-white h-[788.208px] left-[32px] overflow-clip top-[-35.69px] w-[1440px] absolute">
        <div className="absolute h-[788.208px] left-0 overflow-clip top-0 w-[1440px]">
          <div className="absolute h-[788.198px] left-0 top-0 w-[1440px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1440 788.2' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -55.734 -101.82 0 720 394.1)'><stop stop-color='rgba(36,87,255,0.08)' offset='0.00097222'/><stop stop-color='rgba(36,87,255,0)' offset='0.0011111'/></radialGradient></defs></svg>\")" }} />
          <div className="absolute left-[-160px] rounded-[260px] size-[520px] top-[200px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 520 520' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 26 26 0 260 260)'><stop stop-color='rgba(79,123,255,0.1)' offset='0'/><stop stop-color='rgba(79,123,255,0)' offset='1'/></radialGradient></defs></svg>\")" }} />
          <div className="absolute left-[1040px] rounded-[280px] size-[560px] top-[420px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 560 560' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 28 28 0 280 280)'><stop stop-color='rgba(37,196,255,0.09)' offset='0'/><stop stop-color='rgba(37,196,255,0)' offset='1'/></radialGradient></defs></svg>\")" }} />
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[64px] right-[64px] top-[112px]">
          <div className="content-stretch flex h-[30px] items-center px-[14px] relative rounded-[999px] shrink-0">
            <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[999px]" />
            <div className="content-stretch flex items-start pr-[8px] relative shrink-0">
              <div className="bg-[#2457ff] relative rounded-[3px] shrink-0 size-[6px]" />
            </div>
            <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] text-center whitespace-nowrap">How it works</p>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(36,87,255,0.18)]" />
          </div>
          <div className="content-stretch flex flex-col h-[70px] items-center pt-[18px] relative shrink-0 w-[776px]">
            <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] text-center tracking-[-1.2px] whitespace-nowrap">
              <span className="leading-[51.84px]">{`Four simple steps to `}</span>
              <span className="leading-[51.84px] text-[#2457ff]">more customers.</span>
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0">
            <p className="leading-[28.8px] relative shrink-0 text-[#5a6378] text-[18px] text-center whitespace-nowrap">About 2 hours of your time. We do the rest.</p>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col items-start left-[64px] pt-[56px] right-[64px] top-[255px]">
          <div className="h-[259.583px] relative shrink-0 w-full">
            <div className="absolute border-[rgba(36,87,255,0.18)] border-dashed border-t-2 h-[2px] left-[164px] top-[52px] w-[984px]" />
            {steps.map((step) => (
              <div key={step.title} data-reveal className="absolute content-stretch flex flex-col items-center px-[14px] top-0 w-[313px]" style={{ left: step.left }}>
                <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[52px] shadow-[0px_0px_0px_10px_white,0px_0px_0px_11px_rgba(36,87,255,0.08)] shrink-0 size-[104px]">
                  <div aria-hidden className="absolute bg-[#ebeffd] inset-0 pointer-events-none rounded-[52px]" />
                  <div className="relative shrink-0 size-[44px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={step.icon} />
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_1px_rgba(36,87,255,0.12)]" />
                </div>
                <div className="content-stretch flex flex-col items-start pt-[26px] relative shrink-0">
                  <div className="bg-[#f1f5ff] content-stretch flex h-[28px] items-center px-[13px] relative rounded-[999px] shrink-0">
                    <p className="font-semibold leading-[normal] relative shrink-0 text-[#5c86f5] text-[13px] text-center whitespace-nowrap">{step.day}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0">
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[25px] text-center tracking-[-0.375px] whitespace-nowrap">{step.title}</p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0">
                  <p className="leading-[24.8px] relative shrink-0 text-[#5a6378] text-[16px] text-center w-[270px]">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute content-stretch flex gap-[22px] h-[118px] items-center justify-center left-[64px] pt-[64px] top-[570.58px] w-[1312px]">
          <div className="content-stretch flex flex-col items-start relative shrink-0">
            <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[18px] whitespace-nowrap">Ready? The first step is free.</p>
          </div>
          <div data-btn className="bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0">
            <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">Get my free audit</p>
          </div>
        </div>
      </div>
    </div>
  )
}
