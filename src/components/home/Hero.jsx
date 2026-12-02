import imgImage from '../../assets/images/figma/31ca8.png'
import imgImagePixelXero from '../../assets/images/figma/85973.png'
import imgIcon from '../../assets/images/figma/fcb50.svg'
import imgIcon1 from '../../assets/images/figma/36713.svg'
import imgIcon2 from '../../assets/images/figma/f1eb4.svg'
import imgIcon3 from '../../assets/images/figma/4c5f0.svg'
import imgIcon4 from '../../assets/images/figma/2deba.svg'
import imgIcon5 from '../../assets/images/figma/0c3d7.svg'
import { useLayoutEffect, useRef } from 'react'
import IndustryStrip from './IndustryStrip'
import ParticleField from './ParticleField'
import { gsap, prefersReducedMotion } from '../../lib/motion.js'

export default function HeroSection() {
  const rootRef = useRef(null)

  // Intro: headline, subtitle, buttons and chips rise in one after another; the industry strip slides in.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero="title"]', { autoAlpha: 0, y: 40, duration: 1 })
        .from('[data-hero="sub"]', { autoAlpha: 0, y: 24, duration: 0.8 }, '-=0.6')
        .from('[data-hero="cta"]', { autoAlpha: 0, y: 20, scale: 0.96, duration: 0.7, clearProps: 'transform' }, '-=0.5')
        .from('[data-hero="chip"]', { autoAlpha: 0, y: 30, stagger: 0.12, duration: 0.7, clearProps: 'transform' }, '-=0.4')
        .from('[data-hero="strip"]', { autoAlpha: 0, x: 120, duration: 1.2, ease: 'power4.out' }, '-=1')
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="relative size-full">
      <div className="absolute bg-[#06102e] h-[970px] left-[32px] overflow-clip top-0 w-[1440px]">
        <div className="absolute h-[970px] left-0 top-0 w-[1440px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
        </div>
        <div className="absolute h-[970px] left-0 top-0 w-[1440px]" style={{ backgroundImage:"url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1440 970' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -36 -78 0 720 368.6)'><stop stop-color='rgba(6,16,46,0.88)' offset='0'/><stop stop-color='rgba(6,16,46,0.45)' offset='0.6'/><stop stop-color='rgba(6,16,46,0)' offset='0.88'/></radialGradient></defs></svg>\"), linear-gradient(180deg, rgba(6, 16, 46, 0.55) 0%, rgba(6, 16, 46, 0.1) 26%, rgba(6, 16, 46, 0.25) 58%, rgba(6, 16, 46, 0.97) 100%)" }} />
        <div className="absolute h-[160px] left-[470px] rounded-[141.421px] top-[560px] w-[500px]" style={{ backgroundImage:"url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 500 160' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 8 25 0 250 80)'><stop stop-color='rgba(36,87,255,0.55)' offset='0'/><stop stop-color='rgba(36,87,255,0)' offset='1'/></radialGradient></defs></svg>\")" }} />
        <div className="absolute h-[534.75px] left-0 top-[102px] w-[1440px]">
          <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[484px] pl-[6px] pr-[16px] rounded-[999px] top-[58px]">
            <div aria-hidden className="absolute bg-[rgba(255,255,255,0.07)] inset-0 pointer-events-none rounded-[999px]" />
            <div className="content-stretch flex items-start relative shrink-0">
              <div className="bg-[#2457ff] border-2 border-[#0f1e52] border-solid content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[28px]">
                <div className="relative shrink-0 size-[13px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[28px] items-start relative shrink-0 w-[20px]">
                <div className="absolute bg-[#16a34a] border-2 border-[#0f1e52] border-solid content-stretch flex items-center justify-center left-[-8px] rounded-[14px] size-[28px] top-0">
                  <p className="font-bold leading-[normal] relative shrink-0 text-[11px] text-center text-white whitespace-nowrap">
                    G
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[28px] items-start relative shrink-0 w-[20px]">
                <div className="absolute bg-[#0ea5e9] border-2 border-[#0f1e52] border-solid content-stretch flex items-center justify-center left-[-8px] rounded-[14px] size-[28px] top-0">
                  <div className="relative shrink-0 size-[13px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="font-medium leading-[normal] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.86)] text-center whitespace-nowrap">
              Trusted by contractors, clinics and local service businesses
            </p>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(255,255,255,0.14)]" />
          </div>
          <div className="absolute content-stretch flex flex-col items-start left-[328.63px] pt-[24px] top-[98px]">
            <div data-hero="title" className="font-semibold h-[149.75px] max-w-[980px] relative shrink-0 text-[72px] text-center tracking-[-2.52px] w-[782.75px] whitespace-nowrap">
              <div className="-translate-x-1/2 absolute leading-[0] left-[391px] text-white top-[-1px]">
                <p className="leading-[74.88px] mb-0">We Help Local Businesses</p>
                <p className="leading-[74.88px]">​</p>
              </div>
              <p className="-translate-x-1/2 absolute bg-clip-text bg-gradient-to-r from-[#7fa6ff] leading-[74.88px] left-[391.96px] text-[transparent] to-[#5cd3ff] top-[73.88px]">
                Get More Customers
              </p>
            </div>
          </div>
          <div data-hero="sub" className="absolute content-stretch flex flex-col items-start left-[400px] pb-[34px] pt-[22px] top-[271.75px]">
            <p className="font-normal leading-[29.45px] relative shrink-0 text-[19px] text-[rgba(255,255,255,0.74)] text-center w-[640px]">
              Websites and local SEO for roofers, HVAC pros, dentists and other service businesses, built to turn nearby searches into phone calls.
            </p>
          </div>
          <div data-hero="cta" className="absolute content-stretch flex gap-[12px] items-start left-[517.5px] top-[386.75px]">
            <div data-btn className="bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">{`Free website & SEO audit`}</p>
            </div>
            <div data-btn className="bg-white content-stretch flex h-[54px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1a4a] text-[16px] text-center whitespace-nowrap">
                See our work
              </p>
            </div>
          </div>
          <div data-hero="cta" className="absolute h-[54px] left-[517.5px] top-[387px] w-[405px]">
            <div data-btn className="absolute bg-[#2457ff] content-stretch flex h-[54px] items-center justify-center left-0 px-[28px] rounded-[14px] top-0">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">{`Free website & SEO audit`}</p>
            </div>
            <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[329px] text-[#0b1a4a] text-[16px] text-center top-[17.5px] whitespace-nowrap">
              See our work
            </p>
          </div>
          <div data-hero="chip" className="absolute bottom-0 content-stretch flex gap-[12px] items-center left-[315px] px-[14px] py-[11px] rounded-[16px] top-[468.75px] w-[262px]">
            <div aria-hidden className="absolute backdrop-blur-[8px] bg-gradient-to-b from-[rgba(255,255,255,0.12)] inset-0 pointer-events-none rounded-[16px] to-[rgba(255,255,255,0.03)]" />
            <div className="content-stretch flex items-start pt-[2px] relative shrink-0">
              <div className="content-stretch drop-shadow-[0px_8px_8px_rgba(20,50,170,0.9)] flex items-center justify-center relative rounded-[13px] shrink-0 size-[42px]">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[13px]" style={{ backgroundImage:"url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 42 42' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -5.04 -5.04 0 10.5 6.3)'><stop stop-color='rgba(143,176,255,1)' offset='0'/><stop stop-color='rgba(101,142,255,1)' offset='0.225'/><stop stop-color='rgba(59,107,255,1)' offset='0.45'/><stop stop-color='rgba(43,84,220,1)' offset='0.725'/><stop stop-color='rgba(27,61,184,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
                <div className="relative shrink-0 size-[20px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1.5px_1px_0px_rgba(255,255,255,0.55),inset_0px_-5px_8px_0px_rgba(6,16,46,0.4),inset_0px_0px_0px_0px_rgba(255,255,255,0.12)]" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[142.188px]">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[15px] text-white whitespace-nowrap">
                  Free audit
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[19px] items-start pt-px relative shrink-0 w-[142.188px]">
                <p className="font-normal leading-[17.55px] relative shrink-0 text-[13px] text-[rgba(255,255,255,0.68)] whitespace-nowrap">
                  See what to fix. No cost.
                </p>
              </div>
            </div>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_10px_0px_rgba(255,255,255,0.3),inset_0px_-14px_22px_0px_rgba(4,12,40,0.38),inset_0px_0px_0px_0px_rgba(255,255,255,0.1)]" />
          </div>
          <div data-hero="chip" className="absolute bottom-0 content-stretch flex gap-[12px] items-center left-[589px] px-[14px] py-[11px] rounded-[16px] top-[468.75px] w-[262px]">
            <div aria-hidden className="absolute backdrop-blur-[8px] bg-gradient-to-b from-[rgba(255,255,255,0.12)] inset-0 pointer-events-none rounded-[16px] to-[rgba(255,255,255,0.03)]" />
            <div className="content-stretch flex items-start pt-[2px] relative shrink-0">
              <div className="content-stretch drop-shadow-[0px_8px_8px_rgba(20,50,170,0.9)] flex items-center justify-center relative rounded-[13px] shrink-0 size-[42px]">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[13px]" style={{ backgroundImage:"url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 42 42' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -5.04 -5.04 0 10.5 6.3)'><stop stop-color='rgba(143,176,255,1)' offset='0'/><stop stop-color='rgba(101,142,255,1)' offset='0.225'/><stop stop-color='rgba(59,107,255,1)' offset='0.45'/><stop stop-color='rgba(43,84,220,1)' offset='0.725'/><stop stop-color='rgba(27,61,184,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
                <div className="relative shrink-0 size-[20px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1.5px_1px_0px_rgba(255,255,255,0.55),inset_0px_-5px_8px_0px_rgba(6,16,46,0.4),inset_0px_0px_0px_0px_rgba(255,255,255,0.12)]" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[119.635px]">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[15px] text-white whitespace-nowrap">
                  Fixed price
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[19px] items-start pt-px relative shrink-0 w-[119.635px]">
                <p className="font-normal leading-[17.55px] relative shrink-0 text-[13px] text-[rgba(255,255,255,0.68)] whitespace-nowrap">
                  One price, in writing.
                </p>
              </div>
            </div>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_10px_0px_rgba(255,255,255,0.3),inset_0px_-14px_22px_0px_rgba(4,12,40,0.38),inset_0px_0px_0px_0px_rgba(255,255,255,0.1)]" />
          </div>
          <div data-hero="chip" className="absolute bottom-0 content-stretch flex gap-[12px] items-center left-[863px] px-[14px] py-[11px] rounded-[16px] top-[468.75px] w-[262px]">
            <div aria-hidden className="absolute backdrop-blur-[8px] bg-gradient-to-b from-[rgba(255,255,255,0.12)] inset-0 pointer-events-none rounded-[16px] to-[rgba(255,255,255,0.03)]" />
            <div className="content-stretch flex items-start pt-[2px] relative shrink-0">
              <div className="content-stretch drop-shadow-[0px_8px_8px_rgba(20,50,170,0.9)] flex items-center justify-center relative rounded-[13px] shrink-0 size-[42px]">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[13px]" style={{ backgroundImage:"url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 42 42' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -5.04 -5.04 0 10.5 6.3)'><stop stop-color='rgba(143,176,255,1)' offset='0'/><stop stop-color='rgba(101,142,255,1)' offset='0.225'/><stop stop-color='rgba(59,107,255,1)' offset='0.45'/><stop stop-color='rgba(43,84,220,1)' offset='0.725'/><stop stop-color='rgba(27,61,184,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
                <div className="relative shrink-0 size-[20px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1.5px_1px_0px_rgba(255,255,255,0.55),inset_0px_-5px_8px_0px_rgba(6,16,46,0.4),inset_0px_0px_0px_0px_rgba(255,255,255,0.12)]" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[127.042px]">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[15px] text-white whitespace-nowrap">
                  Fast reply
                </p>
              </div>
              <div className="content-stretch flex flex-col h-[19px] items-start pt-px relative shrink-0 w-[127.042px]">
                <p className="font-normal leading-[17.55px] relative shrink-0 text-[13px] text-[rgba(255,255,255,0.68)] whitespace-nowrap">
                  Within 1 business day.
                </p>
              </div>
            </div>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_10px_0px_rgba(255,255,255,0.3),inset_0px_-14px_22px_0px_rgba(4,12,40,0.38),inset_0px_0px_0px_0px_rgba(255,255,255,0.1)]" />
          </div>
        </div>
        <IndustryStrip />
        <div className="absolute content-stretch flex h-[80px] items-center justify-between left-[40px] pl-[18px] pr-[10px] rounded-[20px] top-[22px] w-[1360px]">
          <div aria-hidden className="absolute bg-[rgba(255,255,255,0.06)] inset-0 pointer-events-none rounded-[20px]" />
          <div className="content-stretch flex items-center relative shrink-0">
            <div className="h-[64px] relative shrink-0 w-[64.177px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImagePixelXero} />
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-start relative shrink-0">
            <div className="content-stretch flex h-[40px] items-center px-[14px] relative rounded-[12px] shrink-0">
              <div aria-hidden className="absolute bg-[rgba(255,255,255,0.1)] inset-0 pointer-events-none rounded-[12px]" />
              <p className="font-medium leading-[normal] relative shrink-0 text-[15px] text-white whitespace-nowrap">
                Home
              </p>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(255,255,255,0.1)]" />
            </div>
            <div className="content-stretch flex gap-[6px] h-[40px] items-center px-[14px] relative rounded-[12px] shrink-0">
              <p className="font-medium leading-[normal] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.78)] whitespace-nowrap">
                Services
              </p>
              <div className="relative shrink-0 size-[14px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
            </div>
            <div className="content-stretch flex gap-[6px] h-[40px] items-center px-[14px] relative rounded-[12px] shrink-0">
              <p className="font-medium leading-[normal] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.78)] whitespace-nowrap">
                Industries
              </p>
              <div className="relative shrink-0 size-[14px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
            </div>
            <div className="content-stretch flex h-[40px] items-center px-[14px] relative rounded-[12px] shrink-0">
              <p className="font-medium leading-[normal] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.78)] whitespace-nowrap">
                Work
              </p>
            </div>
            <div className="content-stretch flex h-[40px] items-center px-[14px] relative rounded-[12px] shrink-0">
              <p className="font-medium leading-[normal] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.78)] whitespace-nowrap">
                Pricing
              </p>
            </div>
            <div className="content-stretch flex gap-[6px] h-[40px] items-center px-[14px] relative rounded-[12px] shrink-0">
              <p className="font-medium leading-[normal] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.78)] whitespace-nowrap">
                Team
              </p>
              <div className="relative shrink-0 size-[14px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
            </div>
            <div className="content-stretch flex h-[40px] items-center px-[14px] relative rounded-[12px] shrink-0">
              <p className="font-medium leading-[normal] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.78)] whitespace-nowrap">
                Contact
              </p>
            </div>
          </div>
          <div data-btn className="bg-[#2457ff] content-stretch flex h-[48px] items-center justify-center px-[22px] relative rounded-[14px] shrink-0">
            <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">{`Free website & SEO audit`}</p>
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(255,255,255,0.12),inset_0px_1px_0px_0px_rgba(255,255,255,0.12)]" />
        </div>
        <ParticleField />
      </div>
    </div>
  );
}
