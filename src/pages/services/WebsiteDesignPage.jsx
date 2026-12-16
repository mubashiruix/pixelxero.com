import { useState, useRef } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import useFunMotion from '../../lib/useFunMotion.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Pricing from '../../components/home/Pricing.jsx'
import Reviews from '../../components/home/Reviews.jsx'
import Faq from '../../components/home/Faq.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import Button from '../../components/ui/Button.jsx'
import IndustryGrid from '../../components/site/IndustryGrid.jsx'
import CompareSection from '../../components/site/CompareCards.jsx'
import LogoMarquee from '../../components/site/LogoMarquee.jsx'
import imgHeroTour from '../../assets/images/services/svc-hero-tour.webp'
import imgHeroMembership from '../../assets/images/services/svc-hero-membership.webp'
import imgWebDesign from '../../assets/images/services/svc-web-design.webp'
import imgAnatomy from '../../assets/images/services/svc-anatomy.webp'
import logoArvia from '../../assets/images/services/logo-arvia.webp'
import logoCustomFilters from '../../assets/images/figma/15b37.webp'
import logoEllaMason from '../../assets/images/figma/29f25.webp'
import logoPack from '../../assets/images/services/logo-pack-packaging.webp'
import logoPalmer from '../../assets/images/figma/e5446.webp'
import logoEstimating from '../../assets/images/figma/10a4c.webp'
import iconClock from '../../assets/images/services/icon-clock.svg'
import iconWrench from '../../assets/images/services/icon-wrench.svg'
import iconPin from '../../assets/images/services/icon-pin.svg'
import iconMail from '../../assets/images/services/icon-mail.svg'
import iconCheck from '../../assets/images/services/icon-check.svg'
import iconCalendar from '../../assets/images/services/icon-calendar.svg'
import imgStepFreeCheck from '../../assets/images/services/step-free-check.webp'
import imgStepFixedPrice from '../../assets/images/services/step-fixed-price.webp'
import imgStepBuild from '../../assets/images/services/step-build.webp'
import imgStepGoLive from '../../assets/images/services/step-go-live.webp'

// Pin positions are percentages of the 1312px stage (x) and pixels (y), from the Figma frame.
const anatomy = [
  { no: '01', side: 'right', top: 18, pin: [59.83, 72], title: 'Simple menu', text: 'Four or five links. No maze.' },
  { no: '02', side: 'left', top: 16, pin: [23.09, 119], title: 'Proof near the top', text: 'A trust line where people look first.' },
  { no: '03', side: 'left', top: 192, pin: [23.32, 199], title: 'A clear headline', text: 'Says what you do and who it is for.' },
  { no: '04', side: 'right', top: 216, pin: [76.68, 265], title: 'Short form', text: 'Name, phone, one question. Nothing more.' },
  { no: '05', side: 'left', top: 364, pin: [24.54, 378], title: 'One main button', text: 'One clear next step, always easy to see.' },
  { no: '06', side: 'right', top: 398, pin: [47.71, 444], title: 'Real photos', text: 'Your work and your team. Not stock.' },
]

const logos = [
  { src: logoArvia, alt: '', width: 32 },
  { src: logoCustomFilters, alt: 'Custom Filters Direct', width: 127 },
  { src: logoEllaMason, alt: 'Ella Mason', width: 150 },
  { src: logoPack, alt: 'Pack and Packaging', width: 64 },
  { src: logoPalmer, alt: 'Palmer Estimating', width: 102 },
  { src: logoEstimating, alt: 'Estimating', width: 132 },
]

// Wireframes copied from the Figma frame. Heights are px; `w` is the row width.
const navy = '#0b1a4a'
const line = '#d5def2'
const pageTypes = [
  {
    title: 'Home', text: 'Tells visitors who you are and sends them to the right service.', tags: ['Headline', 'Services', 'Reviews'],
    wire: [
      { h: 12, bg: navy },
      { h: 70, bg: '#2457ff' },
      { h: 9, bg: line, w: '60%' },
      { h: 9, bg: line, w: '40%' },
      { h: 22, cols: [{ bg: '#22c55e' }, { bg: line }] },
      { h: 46, cols: [{ bg: line }, { bg: line }, { bg: line }] },
      { h: 8, bg: line, w: '80%' },
    ],
  },
  {
    title: 'Service page', text: 'Ranks for one service and asks for the call.', tags: ['SEO', 'Price hints', 'Call button'],
    wire: [
      { h: 12, bg: navy },
      { h: 12, bg: line, w: '70%' },
      { h: 8, bg: line, w: '50%' },
      { h: 90, cols: [{ bg: line, flex: 2 }, { bg: '#22c55e', flex: 1 }] },
      { h: 8, bg: line, w: '90%' },
      { h: 8, bg: line, w: '75%' },
      { h: 8, bg: line, w: '85%' },
      { h: 26, bg: '#2457ff' },
    ],
  },
  {
    title: 'Location page', text: 'One real page for each town you serve.', tags: ['Local SEO', 'Map', 'Reviews'],
    wire: [
      { h: 12, bg: navy },
      { h: 12, bg: line, w: '65%' },
      { h: 78, bg: '#bcd0ff' },
      { h: 36, cols: [{ bg: line }, { bg: line }] },
      { h: 8, bg: line, w: '90%' },
      { h: 8, bg: line, w: '70%' },
      { h: 24, bg: '#22c55e' },
    ],
  },
  {
    title: 'About', text: 'Shows the people behind the business.', tags: ['Trust', 'Team', 'Story'],
    wire: [
      { h: 12, bg: navy },
      { h: 84, cols: [{ bg: line, flex: 1 }, { bg: '#eef2fb', flex: 1.4 }] },
      { h: 9, bg: line, w: '80%' },
      { h: 9, bg: line, w: '60%' },
      { h: 40, cols: [{ bg: line, round: true }, { bg: line, round: true }, { bg: line, round: true }] },
      { h: 8, bg: line, w: '70%' },
    ],
  },
  {
    title: 'Contact', text: 'Makes it easy to call, text or send a request.', tags: ['Form', 'Phone', 'Hours'],
    wire: [
      { h: 12, bg: navy },
      { h: 12, bg: line, w: '55%' },
      { h: 28, cols: [{ bg: line }, { bg: line }] },
      { h: 28, bg: line },
      { h: 60, bg: line },
      { h: 28, bg: '#22c55e' },
    ],
  },
]

function Wireframe({ rows }) {
  return (
    <div aria-hidden data-fun="wire" className="flex h-[250px] flex-col gap-[7px] overflow-hidden rounded-[14px] bg-[#f4f7ff] p-2.5">
      {rows.map((row, i) => {
        if (row.cols) {
          return (
            <div key={i} className="flex shrink-0 gap-1.5" style={{ height: row.h }}>
              {row.cols.map((col, j) => (
                <span key={j} className={`min-w-0 rounded-[6px] ${col.round ? 'rounded-full' : ''}`} style={{ flex: col.flex ?? 1, background: col.bg }} />
              ))}
            </div>
          )
        }
        return <span key={i} className="shrink-0 rounded-[6px]" style={{ height: row.h, width: row.w ?? '100%', background: row.bg }} />
      })}
    </div>
  )
}

const compareBad = [
  'A template shared with others',
  'Low price, then add-ons',
  'SEO is an extra cost',
  'Locked to their platform',
  'Changes take weeks',
  'Unclear launch date',
  'Slow on a phone',
]

const compareGood = [
  'Designed for your business',
  'From $599, fixed in writing',
  'Local SEO built in from day one',
  'You own the site and domain',
  'Small edits done fast',
  'Live in about 4 weeks',
  'Phone-first, fast build',
]

const steps = [
  { label: 'Day 1 to 2', chipTitle: 'Audit ready', chipText: '3 things to fix', icon: 'dot', title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', image: imgStepFreeCheck },
  { label: 'Day 3', chipTitle: 'Quote', chipText: 'Website from $599 · signed', icon: 'check', title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: imgStepFixedPrice },
  { label: 'Weeks 1 to 3', chipTitle: 'Progress', chipText: 'Pages built: 6 of 9', icon: 'bar', title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: imgStepBuild },
  { label: 'Week 4', chipTitle: 'Live', chipText: 'New call just now', icon: 'dot', title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: imgStepGoLive },
]

const hoodLeft = [
  { title: 'Fast loading', text: 'Light images, clean code. Pages open quickly on a phone.', icon: iconClock, tilt: '-rotate-7' },
  { title: 'Clean structure', text: 'One main heading per page and clear sections.', icon: iconWrench, tilt: '-rotate-7' },
  { title: 'Schema markup', text: 'Tells Google who you are and where.', icon: iconPin, tilt: '-rotate-7' },
]

const hoodRight = [
  { title: 'Forms that reach you', text: 'Email and WhatsApp, at once.', icon: iconMail, tilt: 'rotate-7' },
  { title: 'Secure by default', text: 'HTTPS on every page.', icon: iconCheck, tilt: 'rotate-7', indent: true },
  { title: 'Easy to update', text: 'Change hours, prices and photos yourself.', icon: iconCalendar, tilt: 'rotate-7' },
]

const websiteFaqs = [
  { question: 'How much does a website cost?', answer: 'Websites start at $599, one-time, with the domain and hosting free for the first year. You get one fixed price in writing before we start.' },
  { question: 'How long does it take?', answer: 'Most websites go live in about 4 weeks. We need about 2 hours of your time in total.' },
  { question: 'Do I own my website?', answer: 'Yes. The site and the domain are in your name, and you keep them even if you stop working with us.' },
  { question: 'Do you use templates?', answer: 'No. Every site is designed for your business, your services and your towns. Nothing is copied from another business.' },
  { question: 'Will my site show up on Google?', answer: 'Local SEO is built in from day one, with a page for every service and town you serve, so Google can match you to local searches.' },
  { question: 'Can I edit the site myself?', answer: 'Yes. You can change hours, prices and photos yourself, and small edits are done fast if you would rather we handle them.' },
  { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for the website and you own it. The Growth Plan is optional and you can stop it at any time.' },
]

const auditCopy = {
  title: 'Let us look at your website. It is free.',
  text: 'Tell us about your business. We check your website and Google listing, then show you what to fix.',
  checks: [
    'A list of what to fix on your site and Google listing',
    'How you compare with your top 3 competitors',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

const heroIcons = {
  chart: <path d="M3 21h18M6 17v-5M11 17V7M16 17v-8" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  tag: <><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
}

function HeroIcon({ name, className = 'size-[18px]' }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {heroIcons[name]}
    </svg>
  )
}

function HeroAside() {
  const mocks = [
    { image: imgHeroTour, label: 'arviatours.com', className: 'right-0 top-0 z-10', delay: '0.15s', float: 'wd-mock-a' },
    { image: imgHeroMembership, label: 'ellamason.com', className: 'left-0 top-[27%] z-20', delay: '0.3s', float: 'wd-mock-b' },
    { image: imgWebDesign, label: 'customfiltersdirect.com', className: 'right-[2%] top-[54%] z-30', delay: '0.45s', float: 'wd-mock-c' },
  ]
  const chips = [
    { title: 'Mobile-first', text: 'Designed for the phone first', icon: 'check', tone: 'bg-[#22c55e]', className: 'left-0 top-[3%] z-40', delay: '0.65s' },
    { title: 'Tap-to-call', text: 'On every screen', icon: 'phone', tone: 'bg-[#2457ff]', className: 'right-0 top-[44%] z-40', delay: '0.8s' },
    { title: 'Live in 4 weeks', text: 'Fixed price, in writing', icon: 'calendar', tone: 'bg-[#f59e0b]', className: 'left-[3%] bottom-0 z-40', delay: '0.95s' },
  ]
  return (
    <div className="relative mx-auto aspect-[4/4.6] w-full max-w-[620px] sm:aspect-[560/620] lg:max-w-none">
      {mocks.map((mock) => (
        <figure
          key={mock.label}
          className={`${mock.float} absolute w-[70%] sm:w-[68%] overflow-hidden rounded-[12px] bg-white shadow-[0_30px_55px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/20 transition-shadow duration-500 hover:shadow-[0_38px_70px_-22px_rgba(37,196,255,0.45)] sm:rounded-[14px] ${mock.className}`}
          style={{ '--d': mock.delay }}
        >
            <div aria-hidden className="flex h-[24px] items-center gap-2 bg-[#eef1f7] px-3 sm:h-[30px]">
              <span className="flex gap-1.5">
                <span className="size-[6px] rounded-full bg-[#c9cfdc] sm:size-[7px]" />
                <span className="size-[6px] rounded-full bg-[#c9cfdc] sm:size-[7px]" />
                <span className="size-[6px] rounded-full bg-[#c9cfdc] sm:size-[7px]" />
              </span>
              <span className="ml-1 flex h-[15px] min-w-0 flex-1 items-center truncate rounded-full bg-white px-2.5 text-[9px] text-[#6b7690] sm:ml-2 sm:h-[18px] sm:text-[10px]">{mock.label}</span>
            </div>
          <img src={mock.image} alt={`${mock.label} website designed by PixelXero`} width="1200" height="750" loading="eager" fetchPriority="high" decoding="async" className="block aspect-[1200/750] w-full object-cover object-top" />
        </figure>
      ))}
      {chips.map((chip) => (
        <div
          key={chip.title}
          className={`wd-pill absolute flex items-center gap-2 rounded-[12px] border border-white/10 bg-[#0c1a4a]/90 px-2.5 py-2 shadow-[0_24px_40px_0_rgba(0,0,0,0.5)] backdrop-blur-md sm:gap-2.5 sm:rounded-[14px] sm:px-3.5 sm:py-2.5 ${chip.className}`}
          style={{ animationDelay: chip.delay }}
        >
          <span aria-hidden className={`flex size-[24px] shrink-0 items-center justify-center rounded-[7px] text-white sm:size-[30px] sm:rounded-[9px] ${chip.tone}`}>
            {chip.icon === 'check' ? <span className="text-[11px] font-bold sm:text-[13px]">✓</span> : <HeroIcon name={chip.icon} className="size-[13px] sm:size-[16px]" />}
          </span>
          <span className="flex flex-col whitespace-nowrap">
            <span className="text-[11.5px] leading-[15px] font-semibold text-white sm:text-[13.5px] sm:leading-[18px]">{chip.title}</span>
            <span className="hidden text-[11px] leading-[15px] text-white/65 min-[420px]:block">{chip.text}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

function AnatomyLabel({ item, index, active, onActive }) {
  const right = item.side === 'right'
  return (
    <div
      tabIndex={0}
      onMouseEnter={() => onActive(item.no)}
      onMouseLeave={() => onActive(null)}
      onFocus={() => onActive(item.no)}
      onBlur={() => onActive(null)}
      className={`anat-label absolute w-[18.29%] min-w-[200px] cursor-default rounded-[18px] p-4 outline-none transition duration-300 ${right ? 'left-[81.71%]' : 'left-0'} ${active ? '-translate-y-1 bg-white shadow-[0_18px_36px_-18px_rgba(36,87,255,0.45),0_0_0_1px_rgba(36,87,255,0.35)]' : 'bg-white/55 shadow-[0_0_0_1px_rgba(11,26,74,0.06)]'}`}
      style={{ top: item.top, animationDelay: `${index * 0.12}s` }}
    >
      {/* Short tick pointing toward the mockup — no long crossing lines */}
      <span aria-hidden className={`absolute top-1/2 h-[2px] w-[26px] -translate-y-1/2 rounded-full transition duration-300 ${right ? '-left-[30px]' : '-right-[30px]'} ${active ? 'bg-[#2457ff]' : 'bg-[#b9c9ee]'}`} />
      <span aria-hidden className={`absolute top-1/2 size-[7px] -translate-y-1/2 rounded-full transition duration-300 ${right ? '-left-[34px]' : '-right-[34px]'} ${active ? 'bg-[#2457ff]' : 'bg-[#b9c9ee]'}`} />
      <span className={`inline-flex size-[34px] items-center justify-center rounded-full font-mono text-[13px] font-bold transition duration-300 ${active ? 'scale-110 bg-[#2457ff] text-white' : 'bg-[#2457ff]/12 text-[#1d4ed8]'}`}>{item.no}</span>
      <span className="block pt-2.5 text-[19px] font-bold tracking-[-0.2px] text-[#0b1430]">{item.title}</span>
      <span className="block pt-1 text-[14px] leading-[20px] text-[#5a6378]">{item.text}</span>
    </div>
  )
}

function HoodTile({ icon, tilt }) {
  return (
    <span data-fun="tile" aria-hidden className="flex size-[76px] shrink-0 items-center justify-center">
      <span data-fun="float" className={`flex size-full cursor-default items-center justify-center rounded-[22px] bg-gradient-to-br from-white to-[#dce8fa] shadow-[0_0_0_1px_rgba(36,87,255,0.14),0_10px_24px_-14px_rgba(36,87,255,0.35)] transition duration-500 hover:scale-110 hover:shadow-[0_0_0_1px_rgba(36,87,255,0.3),0_18px_34px_-12px_rgba(36,87,255,0.55)] ${tilt}`}>
        <img src={icon} alt="" className="size-[22px]" />
      </span>
    </span>
  )
}

export default function WebsiteDesignPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  useFunMotion(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const [activeAnatomy, setActiveAnatomy] = useState(null)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <section className="relative overflow-hidden rounded-b-[36px] bg-[#06102e] pt-[118px] pb-[64px] text-white sm:rounded-b-[56px] lg:pt-[176px] lg:pb-[96px]">
        <style>{`
          @keyframes wd-line-in{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:translateY(0)}}
          @keyframes wd-fade-in{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
          @keyframes wd-mock-in{from{opacity:0;transform:translateY(46px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
          @keyframes wd-pill-in{from{opacity:0;transform:translateY(16px) scale(.92)}to{opacity:1;transform:translateY(0) scale(1)}}
          @keyframes wd-float-a{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
          @keyframes wd-float-b{0%,100%{transform:translateY(0)}50%{transform:translateY(8px)}}
          @keyframes wd-float-c{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
          @keyframes wd-glow-drift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(46px,-30px) scale(1.12)}}
          @keyframes wd-shimmer{to{background-position:200% center}}
          @keyframes wd-dot-twinkle{0%,100%{opacity:.25;transform:scale(1)}50%{opacity:1;transform:scale(1.5)}}
          .wd-line{display:block;animation:wd-line-in .95s cubic-bezier(.22,1,.36,1) both}
          .wd-fade{animation:wd-fade-in .9s cubic-bezier(.22,1,.36,1) both}
          .wd-mock-a{animation:wd-mock-in 1.05s cubic-bezier(.22,1,.36,1) var(--d,0s) both,wd-float-a 6.5s ease-in-out 1.5s infinite}
          .wd-mock-b{animation:wd-mock-in 1.05s cubic-bezier(.22,1,.36,1) var(--d,0s) both,wd-float-b 7.5s ease-in-out 1.7s infinite}
          .wd-mock-c{animation:wd-mock-in 1.05s cubic-bezier(.22,1,.36,1) var(--d,0s) both,wd-float-c 7s ease-in-out 1.9s infinite}
          .wd-mock-a:hover,.wd-mock-b:hover,.wd-mock-c:hover{z-index:35}
          .wd-pill{animation:wd-pill-in .8s cubic-bezier(.22,1,.36,1) both}
          .wd-glow{animation:wd-glow-drift 11s ease-in-out infinite}
          .wd-dot{animation:wd-dot-twinkle 3.4s ease-in-out infinite}
          .wd-accent{display:block;background:linear-gradient(100deg,#8fb0ff,#5cd3ff 45%,#8fb0ff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:wd-line-in .95s cubic-bezier(.22,1,.36,1) both,wd-shimmer 4.5s linear infinite}
          @media (prefers-reduced-motion:reduce){.wd-line,.wd-fade,.wd-mock-a,.wd-mock-b,.wd-mock-c,.wd-pill,.wd-glow,.wd-dot,.wd-accent{animation:none}}
        `}</style>
        <div aria-hidden className="wd-glow pointer-events-none absolute -left-[260px] top-[160px] size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.5),rgba(36,87,255,0))]" />
        <div aria-hidden className="wd-glow pointer-events-none absolute -right-[200px] top-[-120px] size-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(37,196,255,0.32),rgba(37,196,255,0))]" style={{ animationDelay: '-5s' }} />
        {[[6, 22], [44, 12], [58, 82], [92, 30], [36, 90]].map(([left, top], i) => (
          <span key={i} aria-hidden className="wd-dot pointer-events-none absolute size-[5px] rounded-full bg-[#8fb0ff]" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * 0.55}s` }} />
        ))}
        <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
          <div className="flex min-w-0 flex-col items-start">
            <nav data-hero="crumb" aria-label="Breadcrumb" className="inline-flex h-[36px] items-center gap-2 rounded-full bg-white/10 px-[14px] text-[13.5px] font-medium whitespace-nowrap text-white/75">
              <a href="/services" className="hover:text-white">Services</a>
              <span aria-hidden>→</span>
              <span className="font-semibold text-white">Website Design</span>
            </nav>
            <h1 data-hero="title" className="pt-6 text-[clamp(29px,9vw,54px)] leading-[1.13] font-semibold tracking-[-1.4px] lg:tracking-[-1.9px]">
              <span className="wd-line" style={{ animationDelay: '0.1s' }}>Website Design for</span>
              <span className="wd-line" style={{ animationDelay: '0.22s' }}>Local Businesses That</span>
              <span className="wd-accent" style={{ animationDelay: '0.34s,0s' }}>Turns Visitors Into</span>
              <span className="wd-accent" style={{ animationDelay: '0.46s,0s' }}>Calls</span>
            </h1>
            <p className="wd-fade max-w-[600px] pt-5 text-[17px] leading-[28px] text-white/80 sm:text-[19px] sm:leading-[29.5px]" style={{ animationDelay: '0.55s' }}>
              We design and build fast, clear websites for local service businesses. Every page has one job: get the visitor to call you or send a request.
            </p>
            <div className="wd-fade flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row" style={{ animationDelay: '0.68s' }}>
              <Button arrow href="/contact#free-audit" className="w-full sm:w-auto">Free website &amp; SEO audit</Button>
              <a href="/our-work" className="inline-flex min-h-[52px] shrink-0 items-center justify-center rounded-[14px] bg-white/10 px-6 text-[15px] font-semibold whitespace-nowrap text-white ring-1 ring-inset ring-white/15 transition duration-300 hover:-translate-y-0.5 hover:bg-white/20 sm:px-[28px] sm:text-[16px]">See our work</a>
            </div>
            <ul className="grid w-full grid-cols-1 gap-3 pt-8 min-[560px]:grid-cols-3">
              {[
                ['chart', 'From $599', 'One-time, fixed price.'],
                ['clock', 'Live in 4 weeks', 'About 2 hours of your time.'],
                ['tag', 'You own it', 'Site and domain, in your name.'],
              ].map(([icon, title, text], i) => (
                <li key={title} className="wd-fade flex items-center gap-3 rounded-[14px] border border-white/[0.06] bg-white/[0.06] px-3.5 py-3.5 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]" style={{ animationDelay: `${0.8 + i * 0.12}s` }}>
                  <span aria-hidden className="flex size-[40px] shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#4f7bff] to-[#2457ff] text-white">
                    <HeroIcon name={icon} className="size-[20px]" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[15px] font-semibold whitespace-nowrap">{title}</span>
                    <span className="text-[12.5px] leading-[17px] text-white/60">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-w-0">
            <HeroAside />
          </div>
        </Container>
      </section>

      <section data-page-reveal className="bg-[#f4f7ff] pt-[56px]">
        <LogoMarquee label={<>Websites we<br />have built</>} logos={logos} />
      </section>

      <section data-page-reveal className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Anatomy of a website</Eyebrow>
            <SectionTitle className="pt-4 max-w-[820px] lg:max-w-none">
              Six things every page needs <span className="text-[#2457ff]">to turn a visit into a call.</span>
            </SectionTitle>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-[#5a6378]">
              This is how we build the top of every page. Each part has a job.
            </p>
          </div>

          {/* Desktop: the screenshot with pins and labels, laid out on a 1312px stage */}
          <div className="relative mx-auto mt-14 hidden h-[540px] w-full max-w-[1312px] lg:block">
            <figure data-clip-reveal className="absolute top-0 left-[21.04%] w-[57.93%] overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(11,26,74,0.14),0_14px_30px_-24px_rgba(11,26,74,0.45)]">
              <div aria-hidden className="flex h-[30px] items-center gap-1.5 bg-[#edf1fa] px-3">
                <span className="size-[9px] rounded-full bg-[#c9d2e6]" />
                <span className="size-[9px] rounded-full bg-[#c9d2e6]" />
                <span className="size-[9px] rounded-full bg-[#c9d2e6]" />
                <span className="ml-2.5 flex h-4 flex-1 items-center rounded-full bg-white px-2.5 text-[10px] text-[#6b7690]">yourbusiness.com</span>
              </div>
              <img src={imgAnatomy} alt="Example local service business website built by PixelXero, with the six parts marked" width="1300" height="805" loading="lazy" decoding="async" className="block h-[470px] w-full object-cover object-top" />
            </figure>

            {/* One clean dashed connector, shown only for the hovered callout */}
            <style>{`
              @keyframes anat-label-in{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
              @keyframes anat-pin-in{from{opacity:0;scale:.4}to{opacity:1;scale:1}}
              @keyframes anat-dash{to{stroke-dashoffset:-14}}
              .anat-label{animation:anat-label-in .7s cubic-bezier(.22,1,.36,1) both}
              .anat-pin{animation:anat-pin-in .55s cubic-bezier(.22,1.4,.36,1) both}
              .anat-link{stroke-dasharray:5 5;animation:anat-dash .7s linear infinite}
              @media (prefers-reduced-motion:reduce){.anat-label,.anat-pin,.anat-link{animation:none}}
            `}</style>
            <svg aria-hidden viewBox="0 0 100 540" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible">
              {anatomy.filter((item) => item.no === activeAnatomy).map((item) => {
                const [x1, y1] = item.pin
                const x0 = item.side === 'right' ? 79.2 : 20.8
                const y0 = item.top + 62
                return <path key={item.no} d={`M ${x0} ${y0} L ${x1} ${y1}`} fill="none" stroke="#2457ff" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="anat-link" />
              })}
            </svg>

            {anatomy.map((item, index) => {
              const [x, y] = item.pin
              const active = item.no === activeAnatomy
              return (
                <button
                  key={item.no}
                  type="button"
                  aria-label={`${item.no} ${item.title}`}
                  onMouseEnter={() => setActiveAnatomy(item.no)}
                  onMouseLeave={() => setActiveAnatomy(null)}
                  onFocus={() => setActiveAnatomy(item.no)}
                  onBlur={() => setActiveAnatomy(null)}
                  className="anat-pin absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ left: `${x}%`, top: y, animationDelay: `${0.15 + index * 0.12}s` }}
                >
                  <span className={`flex items-center justify-center rounded-full font-mono font-bold text-white transition duration-300 ${active ? 'size-[38px] bg-[#06102e] text-[13px] shadow-[0_0_0_4px_#fff,0_10px_24px_rgba(36,87,255,0.55)]' : 'size-[28px] bg-[#2457ff] text-[11px] shadow-[0_0_0_3px_#fff,0_6px_16px_rgba(36,87,255,0.45)]'}`}>{item.no}</span>
                </button>
              )
            })}
            {anatomy.map((item, index) => (
              <AnatomyLabel key={`label-${item.no}`} item={item} index={index} active={item.no === activeAnatomy} onActive={setActiveAnatomy} />
            ))}
          </div>

          {/* Tablet and phone: list of the six parts */}
          <div className="mt-12 lg:hidden">
            <figure className="overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(11,26,74,0.14),0_14px_30px_-24px_rgba(11,26,74,0.45)]">
              <img src={imgAnatomy} alt="" aria-hidden width="1300" height="805" loading="lazy" decoding="async" className="block aspect-[1300/805] w-full object-cover object-top" />
            </figure>
            <ol data-stagger className="mt-8 grid gap-5 sm:grid-cols-2">
              {anatomy.map((item) => (
                <li key={item.no} className="flex gap-4 rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_rgba(11,26,74,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(36,87,255,0.45)]">
                  <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#2457ff] font-mono text-[13px] font-bold text-white">{item.no}</span>
                  <span className="flex flex-col">
                    <span className="text-[17px] font-bold">{item.title}</span>
                    <span className="pt-1 text-[15px] leading-[23px] text-[#5a6378]">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section data-page-reveal className="relative overflow-hidden bg-[#06102e] py-[80px] text-white lg:py-[96px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(36,87,255,0.45),rgba(36,87,255,0)_55%),radial-gradient(ellipse_at_100%_100%,rgba(37,196,255,0.2),rgba(37,196,255,0)_50%)]" />
        <Container className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="h-[2px] w-[18px] rounded-[2px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
              <p className="text-[13px] font-semibold tracking-[1.17px] whitespace-nowrap text-[#8fb0ff] uppercase">Pages we design</p>
            </div>
            <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1.2px] sm:text-[46px] sm:leading-[50px]">
              Every page has <span className="bg-gradient-to-r from-[#8fb0ff] to-[#5cd3ff] bg-clip-text text-transparent">one clear job.</span>
            </h2>
            <p className="pt-4 max-w-[640px] text-[18px] leading-[28.8px] text-white/75 lg:max-w-none">
              A website is not one page. We plan each type of page around what the visitor wants next.
            </p>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {pageTypes.map((item) => (
              <li key={item.title} className="flex flex-col rounded-[24px] bg-white/[0.07] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] transition duration-300 hover:-translate-y-1.5">
                <Wireframe rows={item.wire} />
                <p className="px-1 pt-4 text-[20px] font-bold">{item.title}</p>
                <p className="px-1 pt-1.5 text-[14px] leading-[19.6px] text-white/75">{item.text}</p>
                <p className="flex flex-wrap gap-1.5 px-1 pt-3">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/[0.12] px-2.5 py-1 text-[11px] font-semibold text-white">{tag}</span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CompareSection
        heading={<>Builder, freelancer or big agency? <span className="text-[#2457ff]">Here is what you really get.</span></>}
        badTitle="With a builder, freelancer"
        badBold="or typical agency"
        goodTitle="With a PixelXero"
        goodBold="custom website"
        bad={compareBad}
        good={compareGood}
      />

<section data-page-reveal className="relative overflow-hidden bg-[#06102e] py-[80px] text-white lg:py-[96px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(36,87,255,0.45),rgba(36,87,255,0)_55%),radial-gradient(ellipse_at_100%_100%,rgba(37,196,255,0.2),rgba(37,196,255,0)_50%)]" />
        <Container className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="h-[2px] w-[18px] rounded-[2px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
              <p className="text-[13px] font-semibold tracking-[1.17px] whitespace-nowrap text-[#8fb0ff] uppercase">How it works</p>
            </div>
            <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1.2px] sm:text-[46px] sm:leading-[50px]">
              Four steps. <span className="bg-gradient-to-r from-[#8fb0ff] to-[#5cd3ff] bg-clip-text text-transparent">You stay on the job.</span>
            </h2>
          </div>

          <div className="relative mt-16 lg:mt-[84px]">
            {/* Desktop timeline: numbered circles over the card centres, joined by a line */}
            <div aria-hidden data-fun="draw" className="absolute top-[24px] left-[12.04%] right-[12.04%] hidden h-[3px] rounded-[3px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff] lg:block" />
            <ul aria-hidden className="absolute inset-x-0 top-0 hidden grid-cols-4 gap-4 lg:grid">
              {steps.map((step, index) => (
                <li key={step.title} className="flex justify-center">
                  <span data-fun="pop" className="flex size-[48px] items-center justify-center rounded-[24px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[18px] font-bold text-white shadow-[0_0_0_8px_rgba(36,87,255,0.25)]">{index + 1}</span>
                </li>
              ))}
            </ul>

            <ol data-stagger className="grid gap-5 pt-0 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:pt-[64px]">
              {steps.map((step, index) => (
                <li key={step.title} className="relative h-[460px] overflow-hidden rounded-[30px] shadow-[0_40px_60px_-40px_#000] lg:h-[540px]">
                  <img data-parallax src={step.image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 size-full scale-110 object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#06102e]/30 via-[#06102e]/0 via-30% to-[#06102e]/95 to-70%" />
                  <span className="absolute top-[18px] left-[18px] flex h-[34px] items-center rounded-full bg-[#06102e]/60 px-3.5 text-[12.5px] font-bold tracking-[0.75px] whitespace-nowrap text-white uppercase backdrop-blur-[8px]">{step.label}</span>
                  <span aria-hidden className="absolute top-[18px] right-[18px] flex size-[34px] items-center justify-center rounded-full bg-[#2457ff] text-[15px] font-bold lg:hidden">{index + 1}</span>

                  <div data-fun="bob" className="absolute top-[70px] right-4 left-4 rounded-[20px] bg-white/90 px-4 py-3.5 text-[#0b1430] shadow-[0_24px_50px_0_rgba(6,16,46,0.55)] backdrop-blur-[14px]">
                    <div className="flex items-center gap-2.5">
                      {step.icon === 'dot' && <span aria-hidden className="size-[9px] shrink-0 rounded-full bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,0.22)]" />}
                      {step.icon === 'check' && (
                        <span aria-hidden className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px] bg-[#22c55e]">
                          <svg viewBox="0 0 24 24" className="size-[12px]" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                        </span>
                      )}
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[11px] font-bold tracking-[0.88px] text-[#5a6378] uppercase">{step.chipTitle}</span>
                        <span className="pt-0.5 text-[15.5px] font-bold whitespace-nowrap">{step.chipText}</span>
                      </span>
                    </div>
                    {step.icon === 'bar' && (
                      <span className="mt-2 block h-[7px] overflow-hidden rounded-full bg-[#e4ecff]">
                        <span data-fun="fill" className="block h-full w-2/3 rounded-full bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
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

          <p className="pt-9 text-center">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-[22px] py-3.5 text-[15px] font-semibold ring-1 ring-inset ring-white/[0.22] backdrop-blur-[14px]">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="#8fb0ff" strokeWidth="2" strokeLinecap="round" className="size-[20px]"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              About 2 hours of your time in total
            </span>
          </p>
        </Container>
      </section>

<section data-page-reveal className="relative overflow-hidden bg-[#f4f6fb] py-[80px] lg:py-[96px]">
        <div aria-hidden data-fun="arch" className="absolute top-0 left-0 hidden h-[760px] w-[29.2%] rounded-tr-[360px] bg-gradient-to-b from-[#cfe0f8] to-[#cfe0f8]/0 lg:block" />
        <div aria-hidden data-fun="arch" className="absolute top-0 right-0 hidden h-[760px] w-[29.2%] rounded-tl-[360px] bg-gradient-to-b from-[#cfe0f8] to-[#cfe0f8]/0 lg:block" />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,336px)_minmax(0,560px)_minmax(0,336px)] lg:gap-10">
            <ul data-stagger className="flex flex-col gap-10 lg:gap-[46px]">
              {hoodLeft.map((item) => (
                <li key={item.title} className="flex items-center justify-end gap-[18px] text-right transition duration-500 hover:-translate-x-1.5">
                  <span className="max-w-[230px]">
                    <span className="block text-[19px] font-bold tracking-[-0.19px] text-[#0b1430]">{item.title}</span>
                    <span className="block pt-1 text-[14.5px] leading-[21px] text-[#5a6378]">{item.text}</span>
                  </span>
                  <HoodTile icon={item.icon} tilt={item.tilt} />
                </li>
              ))}
            </ul>
            <div className="relative flex flex-col items-center text-center">
              <div aria-hidden data-fun="glow" className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.16),rgba(36,87,255,0))] lg:block" />
              <Eyebrow centered>Under the hood</Eyebrow>
              <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1.2px] text-[#0b1430] sm:text-[46px] sm:leading-[50px]">
                Built right, <span className="text-shimmer">not just built pretty.</span>
              </h2>
              <p className="pt-4 max-w-[460px] text-[18px] leading-[28.8px] text-[#5a6378]">
                The parts you cannot see matter just as much to Google, and to the person tapping your number.
              </p>
            </div>
            <ul data-stagger className="flex flex-col gap-10 lg:gap-[46px]">
              {hoodRight.map((item) => (
                <li key={item.title} className={`flex items-center gap-[18px] transition duration-500 hover:translate-x-1.5 ${item.indent ? 'lg:pl-12' : ''}`}>
                  <HoodTile icon={item.icon} tilt={item.tilt} />
                  <span className="max-w-[230px]">
                    <span className="block text-[19px] font-bold tracking-[-0.19px] text-[#0b1430]">{item.title}</span>
                    <span className="block pt-1 text-[14.5px] leading-[21px] text-[#5a6378]">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <IndustryGrid />
      <Reviews />
      <Pricing />
      <div id="faq">
        <Faq items={websiteFaqs} />
      </div>
      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={auditCopy} />
      </div>

      <Footer />
    </div>
  )
}
