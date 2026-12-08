import { useEffect, useState } from 'react'
import imgImageWebsiteDesignedByPixelXero from '../../assets/images/figma/a6b1e.webp'
import imgImageLandingPageDesignedByPixelXero from '../../assets/images/figma/8ca4f.webp'
import imgImageWebsiteDesignedAndBuiltByPixelXero from '../../assets/images/figma/d070c.webp'
import imgContainer from '../../assets/images/figma/17bbb.webp'
import imgIcon from '../../assets/images/figma/40c76.svg'
import imgIcon1 from '../../assets/images/figma/1b7c5.svg'
import imgIcon2 from '../../assets/images/figma/50f98.svg'
import imgIcon3 from '../../assets/images/figma/6e91a.svg'
import imgIcon4 from '../../assets/images/figma/a7aab.svg'
import imgIcon5 from '../../assets/images/figma/cc327.svg'
import imgIcon6 from '../../assets/images/figma/ae446.svg'
import imgIcon7 from '../../assets/images/figma/41e44.svg'
import imgIcon8 from '../../assets/images/figma/daf5a.svg'
import imgIcon9 from '../../assets/images/figma/d5cfe.svg'
import imgIcon10 from '../../assets/images/figma/11c79.svg'
import imgIcon11 from '../../assets/images/figma/3b425.svg'
import imgIcon12 from '../../assets/images/figma/a14d1.svg'
import imgIcon13 from '../../assets/images/figma/0f2c7.svg'
import imgIcon14 from '../../assets/images/figma/78e23.svg'
import imgIcon15 from '../../assets/images/figma/474e2.svg'
import imgIcon16 from '../../assets/images/figma/c7f51.svg'
import Button, { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import ScaleToFit from '../ui/ScaleToFit.jsx'
import { Eyebrow, SectionTitle } from '../ui/Typography.jsx'
import useCarousel from '../../lib/useCarousel.js'
import { prefersReducedMotion } from '../../lib/motion.js'

const mockBg = {
  backgroundImage: 'linear-gradient(166.68965393846648deg, rgb(238, 243, 255) 8.4861%, rgb(226, 235, 255) 91.514%)',
}

// Each card has a small illustration (drawn at 400 × 260) above its title and text.
const services = [
  {
    icon: imgIcon2,
    title: 'Website design',
    text: 'A fast website that works on phones. It shows what you do and makes it easy to call you.',
    art: (
      <div className="relative h-[260px] w-full overflow-clip rounded-[18px]" style={mockBg}>
        <div className="absolute top-0 left-0 flex h-[278px] w-[400px] flex-col items-start overflow-clip rounded-[14px] bg-white shadow-[0px_40px_70px_-24px_rgba(0,0,0,0.6)]">
          <div className="relative flex h-[30px] w-full shrink-0 items-center gap-[6px] bg-[#f1f3f8] px-[12px]">
            <div className="size-[9px] rounded-[4.5px] bg-[#ff5f57]" />
            <div className="size-[9px] rounded-[4.5px] bg-[#febc2e]" />
            <div className="size-[9px] rounded-[4.5px] bg-[#28c840]" />
            <div className="flex items-start pl-[12px]">
              <div className="flex flex-col items-start rounded-[6px] bg-white px-[10px] py-[3px]">
                <p className="text-[11px] whitespace-nowrap text-[#6b7280]">palmerestimating.com</p>
              </div>
            </div>
          </div>
          <div className="relative h-[248px] w-full shrink-0">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImageWebsiteDesignedByPixelXero} />
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon4,
    title: 'Local SEO',
    // The map is a full-bleed background, so it fills the whole card image.
    fillArt: true,
    text: 'Show up on Google Maps in every town you serve, so people near you find you first.',
    art: (
      <div className="relative h-[260px] w-full overflow-clip rounded-[18px]" style={mockBg}>
        <div className="absolute top-0 left-0 h-[260px] w-[400px] bg-[#eae7df] overflow-clip">
          <div className="absolute top-[120px] left-[18px] h-[80px] w-[110px] rounded-[8px] bg-[#cfe6c8]" />
          <div className="absolute top-[20px] left-[300px] h-[70px] w-[90px] rounded-[8px] bg-[#cfe6c8]" />
          <div className="absolute top-[180px] left-[230px] h-[120px] w-[200px] rounded-[77.46px] bg-[#a9d3f5]" />
          <div className="absolute top-[78px] left-0 h-[14px] w-[400px] bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)]" />
          <div className="absolute top-[158px] left-0 h-[14px] w-[400px] bg-[#fbe9a6] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)]" />
          <div className="absolute top-0 left-[150px] h-[260px] w-[14px] bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)]" />
          <div className="absolute top-0 left-[290px] h-[260px] w-[14px] bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)]" />
          <div className="absolute top-[84.38px] left-[-21.45px] flex h-[137.443px] w-[507.457px] items-center justify-center">
            <div className="-rotate-14 flex-none">
              <div className="relative h-[12px] w-[520px] bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06)]" />
            </div>
          </div>
          <p className="absolute top-[62px] left-[19.86px] text-[10px] font-medium whitespace-nowrap text-[#6b7280]">Oak Ave</p>
          <p className="absolute top-[142px] left-[180.03px] text-[10px] font-medium whitespace-nowrap text-[#6b7280]">Main St</p>
          <div className="absolute top-[92px] left-[307.81px] flex h-[28px] w-[12px] items-center justify-center">
            <div className="flex-none rotate-90">
              <div className="relative flex flex-col items-start">
                <p className="text-[10px] font-medium whitespace-nowrap text-[#6b7280]">5th St</p>
              </div>
            </div>
          </div>
          <div className="absolute top-[89.79px] left-[91.79px] flex size-[42.426px] items-center justify-center">
            <div className="-rotate-45 flex-none">
              <div className="relative size-[30px] rounded-br-[15px] rounded-tl-[15px] rounded-tr-[15px] bg-[#ea4335] drop-shadow-[0px_8px_7px_rgba(0,0,0,0.5)]">
                <div className="absolute top-[10px] left-[10px] size-[10px] rounded-[5px] bg-[#b31412]" />
              </div>
            </div>
          </div>
          <div className="absolute top-[35.44px] left-[225.44px] flex size-[31.113px] items-center justify-center">
            <div className="-rotate-45 flex-none">
              <div className="relative size-[22px] rounded-br-[11px] rounded-tl-[11px] rounded-tr-[11px] bg-[#ea4335] opacity-90 drop-shadow-[0px_8px_7px_rgba(0,0,0,0.5)]">
                <div className="absolute top-[7px] left-[7px] size-[8px] rounded-[4px] bg-[#b31412]" />
              </div>
            </div>
          </div>
          <div className="absolute top-[123.44px] left-[313.44px] flex size-[31.113px] items-center justify-center">
            <div className="-rotate-45 flex-none">
              <div className="relative size-[22px] rounded-br-[11px] rounded-tl-[11px] rounded-tr-[11px] bg-[#ea4335] opacity-90 drop-shadow-[0px_8px_7px_rgba(0,0,0,0.5)]">
                <div className="absolute top-[7px] left-[7px] size-[8px] rounded-[4px] bg-[#b31412]" />
              </div>
            </div>
          </div>
          <div className="absolute top-[190.83px] left-[18.09px] flex w-[166px] flex-col items-start rounded-[10px] bg-white px-[14px] py-[10px]">
            <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">Your Business</p>
            <div className="flex w-full flex-col items-center pt-[2px]">
              <div className="flex w-full items-center gap-px">
                {[0, 1, 2, 3, 4].map((star) => (
                  <div key={star} className="relative size-[11px] shrink-0">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none" src={imgIcon3} />
                  </div>
                ))}
                <p className="text-[11.5px] whitespace-nowrap text-[#5f6368]">5.0 · Open now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon6,
    title: 'SEO services',
    text: 'We help you rank higher on Google for the words your customers type.',
    art: (
      <div className="flex h-[260px] w-full shrink-0 items-center justify-center overflow-clip rounded-[18px] px-[22px]" style={mockBg}>
        <div className="flex w-[356px] flex-col items-start rounded-[14px] bg-white px-[16px] py-[14px] shadow-[0px_20px_20px_rgba(11,26,74,0.4)]">
          <div className="flex h-[34px] w-full items-center gap-[8px] rounded-[999px] px-[12px]">
            <div className="relative size-[16px] shrink-0">
              <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none" src={imgIcon5} />
            </div>
            <p className="text-[12.5px] whitespace-nowrap text-[#0b1430]">roof repair dallas</p>
          </div>
          <div className="flex h-[70px] flex-col items-start pt-[18px] pr-[40px] pb-[8px]">
            <p className="text-[11px] whitespace-nowrap text-[#5a6482]">carterroofing.com</p>
            <p className="text-[14px] font-semibold whitespace-nowrap text-[#1a5fd0]">Roof Repair Dallas | Carter Roofing</p>
            <p className="text-[11.5px] whitespace-nowrap text-[#5a6482]">Free quotes. Same-day callbacks. 127 reviews.</p>
          </div>
          <div className="flex flex-col items-start border-t-[0.667px] border-[#eef1f7] py-[8px] pr-[40px] opacity-70">
            <p className="text-[11px] whitespace-nowrap text-[#5a6482]">otherroofing.com</p>
            <p className="text-[14px] font-semibold whitespace-nowrap text-[#1a5fd0]">Roofing Services</p>
            <p className="text-[11.5px] whitespace-nowrap text-[#5a6482]">We offer roofing in Texas…</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon7,
    title: 'Landing page design',
    text: 'One focused page for one offer. Built to turn a click into a call or a quote request.',
    art: (
      <div className="relative h-[260px] w-full overflow-clip rounded-[18px]" style={mockBg}>
        <div className="absolute top-[28px] left-[24px] flex h-[240px] w-[376px] flex-col items-start overflow-clip rounded-[12px] bg-white shadow-[0px_24px_40px_-18px_rgba(11,26,74,0.5)]">
          <div className="relative flex h-[30px] w-full shrink-0 items-center gap-[6px] bg-[#f1f3f8] px-[12px]">
            <div className="size-[9px] rounded-[4.5px] bg-[#ff5f57]" />
            <div className="size-[9px] rounded-[4.5px] bg-[#febc2e]" />
            <div className="size-[9px] rounded-[4.5px] bg-[#28c840]" />
            <div className="flex items-start pl-[12px]">
              <div className="flex flex-col items-start rounded-[6px] bg-white px-[10px] py-[3px]">
                <p className="text-[11px] whitespace-nowrap text-[#6b7280]">uphomepage.com/quote</p>
              </div>
            </div>
          </div>
          <div className="relative h-[210px] w-full shrink-0">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImageLandingPageDesignedByPixelXero} />
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon8,
    title: 'Conversion rate optimization',
    text: 'We fix what stops visitors from calling, so more of them become customers.',
    art: (
      <div className="flex h-[260px] w-full shrink-0 items-center justify-center overflow-clip rounded-[18px] px-[22px]" style={mockBg}>
        <div className="flex w-[356px] flex-col items-start rounded-[14px] bg-white px-[16px] py-[14px] drop-shadow-[0px_20px_20px_rgba(11,26,74,0.4)]">
          <div className="flex w-full items-start justify-between">
            <div className="flex w-[127px] flex-col items-start">
              <p className="text-[11.5px] whitespace-nowrap text-[#5a6482]">Visitors who call</p>
              <div className="relative flex h-[26px] w-full flex-col items-start pt-[2px] text-[22px] font-bold tracking-[-0.44px] whitespace-nowrap">
                <p className="absolute top-[-0.5px] left-[0.21px] text-[#0b1430]">2.1% </p>
                <p className="absolute top-[-0.5px] left-[50.62px] text-[#9db3e8]">→</p>
                <p className="absolute top-[-0.5px] left-[74.18px] text-[#0b1430]">
                  <span> </span>
                  <span className="text-[#2457ff]">6.8%</span>
                </p>
              </div>
            </div>
            <div className="flex flex-col items-start rounded-[999px] bg-[#e6f4ea] px-[9px] py-[3px]">
              <p className="text-[11.5px] font-bold whitespace-nowrap text-[#2e7d46]">+224%</p>
            </div>
          </div>
          <div className="flex h-[96px] w-[324px] items-end gap-[8px] pt-[12px]">
            <div className="h-[18px] min-w-px flex-[39_0_0] rounded-tl-[6px] rounded-tr-[6px] rounded-br-[3px] rounded-bl-[3px] bg-[#d5e1ff]" />
            <div className="h-[24px] min-w-px flex-[39_0_0] rounded-tl-[6px] rounded-tr-[6px] rounded-br-[3px] rounded-bl-[3px] bg-[#d5e1ff]" />
            <div className="h-[29px] min-w-px flex-[39_0_0] rounded-tl-[6px] rounded-tr-[6px] rounded-br-[3px] rounded-bl-[3px] bg-[#d5e1ff]" />
            <div className="h-[39px] min-w-px flex-[39_0_0] rounded-tl-[6px] rounded-tr-[6px] rounded-br-[3px] rounded-bl-[3px] bg-[#d5e1ff]" />
            <div className="h-[49px] min-w-px flex-[39_0_0] rounded-tl-[6px] rounded-tr-[6px] rounded-br-[3px] rounded-bl-[3px] bg-[#8faeff]" />
            <div className="h-[60px] min-w-px flex-[39_0_0] rounded-tl-[6px] rounded-tr-[6px] rounded-br-[3px] rounded-bl-[3px] bg-[#8faeff]" />
            <div className="h-[76px] min-w-px flex-[39_0_0] rounded-tl-[6px] rounded-tr-[6px] rounded-br-[3px] rounded-bl-[3px] bg-[#4f7bff]" />
          </div>
          <div className="flex h-[19px] w-[324px] items-start justify-between pt-[6px]">
            <p className="text-[11px] whitespace-nowrap text-[#8a93ad]">Before</p>
            <p className="text-[11px] whitespace-nowrap text-[#8a93ad]">After our changes</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon10,
    title: 'AI search optimization',
    text: 'People now ask AI who to call. We help your business get named in those answers.',
    art: (
      <div className="flex h-[260px] w-full shrink-0 items-center justify-center overflow-clip rounded-[18px] px-[22px]" style={mockBg}>
        <div className="flex w-[356px] flex-col items-start rounded-[14px] bg-white px-[16px] py-[14px] drop-shadow-[0px_20px_20px_rgba(11,26,74,0.4)]">
          <div className="flex w-full items-center gap-[8px] rounded-[999px] bg-[#f2f5fb] px-[12px] py-[0] h-[34px]">
            <div className="size-[8px] rounded-[4px] bg-[#9db3e8]" />
            <p className="text-[12.5px] whitespace-nowrap text-[#3b4460]">Best roofer near me in Dallas?</p>
          </div>
          <div className="flex h-[140px] w-[324px] items-start gap-[10px] pt-[12px]">
            <div
              className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px]"
              style={{ backgroundImage: 'linear-gradient(135deg, rgb(79, 123, 255) 0%, rgb(37, 196, 255) 100%)' }}
            >
              <p className="text-[11px] font-bold whitespace-nowrap text-white">AI</p>
            </div>
            <div className="flex w-[206px] shrink-0 flex-col items-start">
              <div className="flex h-[16px] w-[206px] flex-col items-start pt-[2px]">
                <p className="text-[12px] whitespace-nowrap text-[#5a6482]">Here are the top-rated options:</p>
              </div>
              <div className="flex w-full flex-col items-start pt-[8px]">
                <div className="flex w-full flex-col items-start rounded-[10px] bg-[#eef3ff] px-[10px] py-[8px]">
                  <div className="flex w-full flex-col items-start">
                    <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">1. Carter Roofing</p>
                  </div>
                  <div className="flex w-full items-center gap-[3px]">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <div key={star} className="relative size-[11px] shrink-0">
                        <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none" src={imgIcon9} />
                      </div>
                    ))}
                    <p className="text-[11.5px] whitespace-nowrap text-[#5a6482]">4.9 · Same-day quotes</p>
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col items-start py-[6px]">
                <div className="flex w-full flex-col items-start rounded-[10px] bg-[#f6f7fa] px-[10px] py-[8px] opacity-70">
                  <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">2. Another Roofing Co.</p>
                  <p className="text-[11.5px] whitespace-nowrap text-[#5a6482]">4.5 rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon11,
    title: 'Digital marketing',
    text: 'Ads, social media and email that bring you new leads every month.',
    art: (
      <div className="flex h-[260px] w-full shrink-0 items-center justify-center overflow-clip rounded-[18px] px-[22px]" style={mockBg}>
        <div className="flex w-[356px] flex-col items-start rounded-[14px] bg-white px-[16px] py-[14px] drop-shadow-[0px_20px_20px_rgba(11,26,74,0.4)]">
          <div className="flex w-full items-start gap-[6px]">
            <div className="flex flex-col items-start rounded-[999px] bg-[#e3ecff] px-[10px] py-[4px]">
              <p className="text-[11.5px] font-semibold whitespace-nowrap text-[#2457ff]">All</p>
            </div>
            {['Google Ads', 'Facebook', 'Email'].map((channel) => (
              <div key={channel} className="flex flex-col items-start rounded-[999px] bg-[#f2f5fb] px-[10px] py-[4px]">
                <p className="text-[11.5px] whitespace-nowrap text-[#5a6482]">{channel}</p>
              </div>
            ))}
          </div>
          <div className="flex h-[37px] w-[324px] items-center gap-[10px] pt-[16px] pb-[6px]">
            <div className="flex w-[66px] flex-col items-start">
              <p className="text-[12.5px] font-semibold whitespace-nowrap text-[#0b1430]">Google Ads</p>
            </div>
            <div className="flex w-[47px] flex-col items-start">
              <p className="text-[12.5px] whitespace-nowrap text-[#5a6482]">38 leads</p>
            </div>
            <div className="h-[8px] w-[253px] shrink-0 rounded-[99px] bg-gradient-to-r from-[#8faeff] to-[#4f7bff]" />
          </div>
          <div className="flex w-full items-center gap-[10px] py-[6px]">
            <div className="flex w-[90px] flex-col items-start">
              <p className="text-[12.5px] font-semibold whitespace-nowrap text-[#0b1430]">Facebook</p>
            </div>
            <div className="flex w-[52px] flex-col items-start">
              <p className="text-[12.5px] whitespace-nowrap text-[#5a6482]">21 leads</p>
            </div>
            <div className="h-[8px] w-[149px] shrink-0 rounded-[99px] bg-gradient-to-r from-[#8faeff] to-[#4f7bff]" />
          </div>
          <div className="flex w-full items-center gap-[10px] py-[6px]">
            <div className="flex w-[90px] flex-col items-start">
              <p className="text-[12.5px] font-semibold whitespace-nowrap text-[#0b1430]">Email</p>
            </div>
            <div className="flex w-[52px] flex-col items-start">
              <p className="text-[12.5px] whitespace-nowrap text-[#5a6482]">12 leads</p>
            </div>
            <div className="h-[8px] w-[91px] shrink-0 rounded-[99px] bg-gradient-to-r from-[#8faeff] to-[#4f7bff]" />
          </div>
          <div className="flex w-full flex-col items-center pt-[6px]">
            <div className="flex w-full items-center justify-between border-t-[0.667px] border-dashed border-[#dce3f1] pt-[10px]">
              <p className="text-[12px] whitespace-nowrap text-[#5a6482]">This month</p>
              <p className="text-[15px] font-bold whitespace-nowrap text-[#0b1430]">71 new leads</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon13,
    title: 'Website care',
    text: 'We host your site, keep it safe and updated, and fix problems fast.',
    art: (
      <div className="relative h-[260px] w-full overflow-clip rounded-[18px]" style={mockBg}>
        <div className="absolute top-[25.83px] left-[20px] flex w-[360px] flex-col items-start rounded-[14px] bg-white px-[16px] pt-[14px] pb-[8px] drop-shadow-[0px_20px_20px_rgba(11,26,74,0.5)]">
          <div className="flex w-full items-center justify-between border-b-[0.667px] border-[#eef0f4] pb-[8px]">
            <p className="text-[14.5px] font-bold whitespace-nowrap text-[#0b1430]">Website health</p>
            <div className="flex items-center gap-[6px] rounded-[999px] bg-[#e6f4ea] px-[10px] py-[4px]">
              <div className="size-[7px] rounded-[3.5px] bg-[#188038]" />
              <p className="text-[12px] font-semibold whitespace-nowrap text-[#188038]">All good</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-[12px] border-b-[0.667px] border-[#f1f3f6] py-[9px]">
            <div className="flex size-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#e6f4ea]">
              <div className="relative size-[12px] shrink-0">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none" src={imgIcon12} />
              </div>
            </div>
            <div className="flex w-[141px] shrink-0 flex-col items-start">
              <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">Website is online</p>
              <p className="text-[12px] whitespace-nowrap text-[#5f6368]">99.98% uptime this month</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-[12px] border-b-[0.667px] border-[#f1f3f6] py-[9px]">
            <div className="flex size-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#e6f4ea]">
              <div className="relative size-[12px] shrink-0">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none" src={imgIcon12} />
              </div>
            </div>
            <div className="flex w-[80px] shrink-0 flex-col items-start">
              <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">Backup done</p>
              <p className="text-[12px] whitespace-nowrap text-[#5f6368]">Today, 3:12 AM</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-[12px] border-b-[0.667px] border-[#f1f3f6] py-[9px]">
            <div className="flex size-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#e6f4ea]">
              <div className="relative size-[12px] shrink-0">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none" src={imgIcon12} />
              </div>
            </div>
            <div className="flex w-[104px] shrink-0 flex-col items-start">
              <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">Security scan</p>
              <p className="text-[12px] whitespace-nowrap text-[#5f6368]">No problems found</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-[12px] py-[9px]">
            <div className="flex size-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#e6f4ea]">
              <div className="relative size-[12px] shrink-0">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none" src={imgIcon12} />
              </div>
            </div>
            <div className="flex w-[128px] shrink-0 flex-col items-start">
              <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">Updates</p>
              <p className="text-[12px] whitespace-nowrap text-[#5f6368]">Everything is up to date</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon2,
    title: 'Design and development',
    text: 'Custom design and clean code, built around your brand and your customers.',
    art: (
      <div className="relative h-[260px] w-full overflow-clip rounded-[18px]" style={mockBg}>
        <div className="absolute top-[28px] left-[24px] flex h-[240px] w-[376px] flex-col items-start overflow-clip rounded-[12px] bg-white shadow-[0px_24px_40px_-18px_rgba(11,26,74,0.5)]">
          <div className="relative flex h-[30px] w-full shrink-0 items-center gap-[6px] bg-[#f1f3f8] px-[12px]">
            <div className="size-[9px] rounded-[4.5px] bg-[#ff5f57]" />
            <div className="size-[9px] rounded-[4.5px] bg-[#febc2e]" />
            <div className="size-[9px] rounded-[4.5px] bg-[#28c840]" />
            <div className="flex items-start pl-[12px]">
              <div className="flex flex-col items-start rounded-[6px] bg-white px-[10px] py-[3px]">
                <p className="text-[11px] whitespace-nowrap text-[#6b7280]">packandpackaging.com</p>
              </div>
            </div>
          </div>
          <div className="relative h-[210px] w-full shrink-0">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImageWebsiteDesignedAndBuiltByPixelXero} />
          </div>
        </div>
        <div className="absolute top-[202px] left-[224.97px] flex h-[40px] items-center gap-[10px] rounded-[12px] bg-[#0f1a3d] px-[14px] drop-shadow-[0px_14px_13px_rgba(6,16,46,0.7)]">
          <div className="flex items-start gap-[4px]">
            <div className="size-[14px] rounded-[5px] bg-[#2457ff]" />
            <div className="size-[14px] rounded-[5px] bg-[#25c4ff]" />
            <div className="size-[14px] rounded-[5px] bg-[#bcd0ff]" />
            <div className="size-[14px] rounded-[5px] bg-[#0b1430]" />
          </div>
          <p className="text-[14px] font-bold whitespace-nowrap text-white">Aa</p>
          <p className="text-[13px] font-semibold whitespace-nowrap text-[#7fa3ff]">{`</>`}</p>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon15,
    title: 'Video',
    text: 'Short videos of your work and your team. They build trust before the first call.',
    art: (
      <div className="relative h-[260px] w-full overflow-clip rounded-[18px]" style={mockBg}>
        <div className="absolute top-0 left-0 h-[260px] w-[400px]">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <img loading="lazy" decoding="async" alt="" className="absolute size-full max-w-none object-cover" src={imgContainer} />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,20,48,0.7)] to-[rgba(11,20,48,0.3)]" />
          </div>
          <div className="absolute top-[100px] left-[170px] flex size-[60px] items-center justify-center overflow-clip rounded-[30px] bg-[rgba(79,123,255,0.9)] shadow-[0px_0px_0px_8px_rgba(255,255,255,0.22)]">
            <div className="flex items-start pl-[3px]">
              <div className="relative size-[22px] shrink-0">
                <img loading="lazy" decoding="async" alt="" className="absolute size-full max-w-none" src={imgIcon14} />
              </div>
            </div>
          </div>
          <div className="absolute top-[228.83px] left-[20px] flex w-[360px] items-center gap-[10px]">
            <div className="h-[4px] min-w-px flex-[326_0_0] rounded-[99px] bg-gradient-to-r from-[38%] from-white to-[38%] to-[rgba(255,255,255,0.35)]" />
            <p className="text-[11.5px] whitespace-nowrap text-white">0:24</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: imgIcon16,
    title: 'Mobile apps',
    text: 'Simple apps for booking, jobs and customers. Built for iPhone and Android.',
    art: (
      <div className="flex h-[260px] w-full shrink-0 items-end justify-center gap-[14px] overflow-clip rounded-[18px] px-[22px] pt-[24px]" style={mockBg}>
        <div className="flex h-[226px] w-[150px] flex-col items-start rounded-t-[24px] bg-[#0b1430] px-[7px] pt-[7px]">
          <div className="flex w-full flex-col items-center">
            <div className="h-[5px] w-[44px] rounded-[9px] bg-[#26325e]" />
          </div>
          <div className="flex w-full flex-col items-start pt-[6px]">
            <div className="flex h-[219px] w-full flex-col gap-[8px] rounded-t-[18px] bg-white px-[10px] py-[12px]">
              <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">Book a visit</p>
              <div className="flex w-full items-center gap-[8px] rounded-[10px] bg-[#f2f6ff] px-[8px] py-[7px]">
                <div className="size-[22px] shrink-0 rounded-[7px] bg-[#4f7bff]" />
                <div className="flex w-[70px] shrink-0 flex-col items-start">
                  <p className="text-[11.5px] leading-[14.375px] font-semibold whitespace-nowrap text-[#0b1430]">Roof repair</p>
                  <p className="text-[10.5px] leading-[13.125px] text-[#7a839e]">Tomorrow, 10:00 AM</p>
                </div>
              </div>
              <div className="flex w-full items-center gap-[8px] rounded-[10px] bg-[#f2f6ff] px-[8px] py-[7px]">
                <div className="size-[22px] shrink-0 rounded-[7px] bg-[#25c4ff]" />
                <div className="flex w-[70px] shrink-0 flex-col items-start">
                  <p className="text-[11.5px] leading-[14.375px] font-semibold whitespace-nowrap text-[#0b1430]">Free inspection</p>
                  <p className="text-[10.5px] leading-[13.125px] whitespace-nowrap text-[#7a839e]">Fri, 2:30 PM</p>
                </div>
              </div>
              <div className="flex h-[28px] w-full items-center rounded-[10px] bg-[#4f7bff] px-[14px]">
                <p className="text-[11.5px] font-semibold whitespace-nowrap text-white">Confirm booking</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex h-[196px] w-[150px] flex-col items-start rounded-t-[24px] bg-[#0b1430] px-[7px] pt-[7px]">
          <div className="flex w-full flex-col items-center">
            <div className="h-[5px] w-[44px] rounded-[9px] bg-[#26325e]" />
          </div>
          <div className="flex w-full flex-col items-start pt-[6px]">
            <div className="flex h-[189px] w-full flex-col gap-[8px] rounded-t-[18px] bg-white px-[10px] py-[12px]">
              <p className="text-[13px] font-bold whitespace-nowrap text-[#0b1430]">Your jobs</p>
              <div className="flex w-full items-center gap-[8px] rounded-[10px] bg-[#f2f6ff] px-[8px] py-[7px]">
                <div className="size-[22px] shrink-0 rounded-[7px] bg-[#6db784]" />
                <div className="flex w-[59px] shrink-0 flex-col items-start">
                  <p className="text-[11.5px] leading-[14.375px] font-semibold whitespace-nowrap text-[#0b1430]">Done</p>
                  <p className="text-[10.5px] leading-[13.125px] whitespace-nowrap text-[#7a839e]">Gutter clean</p>
                </div>
              </div>
              <div className="flex w-full items-center gap-[8px] rounded-[10px] bg-[#f2f6ff] px-[8px] py-[7px]">
                <div className="size-[22px] shrink-0 rounded-[7px] bg-[#4f7bff]" />
                <div className="flex w-[60px] shrink-0 flex-col items-start">
                  <p className="text-[11.5px] leading-[14.375px] font-semibold whitespace-nowrap text-[#0b1430]">On the way</p>
                  <p className="text-[10.5px] leading-[13.125px] whitespace-nowrap text-[#7a839e]">ETA 20 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
]

// The most popular services are shown first; the rest appear when "See all services" is pressed.
const featuredTitles = ['Website design', 'Local SEO', 'Landing page design', 'Conversion rate optimization']
const featured = services.filter((service) => featuredTitles.includes(service.title))

export default function ServicesSection() {
  const [showAll, setShowAll] = useState(false)
  const [paused, setPaused] = useState(false)
  const list = showAll ? services : featured
  const { viewportRef, trackRef, step, maxOffset } = useCarousel(list.length)
  const [offset, setOffset] = useState(0)
  const current = Math.min(offset, maxOffset)
  const go = (next) => setOffset(Math.max(0, Math.min(maxOffset, next)))

  // Moves to the next card every 10 seconds and starts again after the last one.
  // Paused while the pointer is over the section or when every service is shown.
  useEffect(() => {
    if (showAll || paused || maxOffset === 0 || prefersReducedMotion()) return undefined
    const timer = setInterval(() => setOffset((value) => (Math.min(value, maxOffset) >= maxOffset ? 0 : value + 1)), 10000)
    return () => clearInterval(timer)
  }, [showAll, paused, maxOffset, offset])

  const toggleAll = () => {
    setShowAll((value) => !value)
    setOffset(0)
  }

  return (
    <section
      id="services"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="relative bg-[#f6f8fc] py-[56px] lg:py-[64px]"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-start">
            <Eyebrow>What we do</Eyebrow>
            <SectionTitle className="pt-4">
              Everything you need to <span className="text-[#2457ff]">get found and get calls.</span>
            </SectionTitle>
          </div>
          {!showAll && (
            <div className="hidden shrink-0 gap-3 md:flex">
              <button
                type="button"
                onClick={() => go(current - 1)}
                disabled={current === 0}
                aria-label="Previous services"
                className={`relative flex size-[50px] items-center justify-center rounded-[14px] border-2 border-solid border-[rgba(0,0,0,0.92)] bg-white ${liftClass} disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-none`}
              >
                <img loading="lazy" decoding="async" alt="" src={imgIcon} className="size-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => go(current + 1)}
                disabled={current >= maxOffset}
                aria-label="Next services"
                className={`flex size-[50px] items-center justify-center rounded-[14px] bg-[#2457ff] ${liftClass} hover:bg-[#1c46d6] disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-none`}
              >
                <img loading="lazy" decoding="async" alt="" src={imgIcon1} className="size-[18px]" />
              </button>
            </div>
          )}
        </div>

        {/* Phones: the services stack as a list of compact cards, as in the mobile design. */}
        <div className="mt-[28px] flex flex-col gap-[14px] md:hidden">
          {list.map((service) => (
            <ServiceRow key={service.title} {...service} />
          ))}
        </div>

        {showAll ? (
          <div className="mt-[44px] hidden gap-[20px] md:grid md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} fluid {...service} />
            ))}
          </div>
        ) : (
          <div ref={viewportRef} className="mt-[44px] hidden overflow-hidden px-[10px] pt-4 pb-10 md:block">
            <div
              ref={trackRef}
              className="flex gap-[20px] transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${-current * step}px)` }}
            >
              {list.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-7 flex justify-center">
          <Button variant="outline" onClick={toggleAll}>
            {showAll ? 'Show fewer services' : 'See all services'}
          </Button>
        </div>
      </Container>
    </section>
  )
}

function ServiceRow({ icon, title, text, art }) {
  return (
    <div className="flex items-center gap-[14px] rounded-[20px] bg-white p-[10px] pr-[16px] drop-shadow-[0px_6px_10px_rgba(11,26,74,0.12)]">
      <div className="w-[118px] shrink-0 overflow-hidden rounded-[14px]">
        <ScaleToFit width={400} height={260} className="rounded-[14px]">
          {art}
        </ScaleToFit>
      </div>
      <div className="flex min-w-0 flex-col items-start">
        <div className="flex items-center gap-[8px]">
          <img loading="lazy" decoding="async" alt="" src={icon} className="size-[20px] shrink-0" />
          <h3 className="text-[17px] leading-[22px] font-semibold tracking-[-0.2px] text-[#0b1430]">{title}</h3>
        </div>
        <p className="pt-[6px] text-[14px] leading-[21px] text-[#5a6378]">{text}</p>
      </div>
    </div>
  )
}

function ServiceCard({ icon, title, text, art, fluid = false, fillArt = false }) {
  return (
    <div className={`relative flex ${fluid ? 'w-full' : 'w-[424px] max-w-[85vw] md:w-[calc((100%-20px)/2)] md:max-w-none xl:w-[calc((100%-40px)/3)]'} shrink-0 flex-col rounded-[24px] bg-white px-[12px] pt-[12px] pb-[28px] shadow-[0px_18px_36px_-18px_rgba(11,26,74,0.35),0px_2px_6px_-2px_rgba(11,26,74,0.12)] transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0px_24px_40px_-18px_rgba(36,87,255,0.4)] hover:ring-1 hover:ring-[rgba(36,87,255,0.35)]`}>
      <ScaleToFit width={400} height={260} centered cover={fillArt} className="rounded-[18px]">
        {art}
      </ScaleToFit>

      <div className="flex flex-col items-start px-[22px] pt-[26px]">
        <div className="relative flex size-[56px] items-center justify-center rounded-[16px]">
          <div aria-hidden className="absolute inset-0 rounded-[16px] bg-[#f2f6ff]" />
          <img loading="lazy" decoding="async" alt="" src={icon} className="relative size-[34px]" />
        </div>
        <h3 className="pt-[18px] text-[22px] font-semibold tracking-[-0.5px] text-[#0b1430] sm:text-[25px]">{title}</h3>
        <p className="pt-[10px] text-[16px] leading-[25.6px] text-[#5a6378]">{text}</p>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
    </div>
  )
}
