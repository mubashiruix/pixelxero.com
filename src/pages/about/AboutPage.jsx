
import { useState, useRef, useEffect } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Pricing from '../../components/home/Pricing.jsx'
import Reviews from '../../components/home/Reviews.jsx'
import Faq from '../../components/home/Faq.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'
import HowItWorks from '../../components/site/HowItWorks.jsx'
import IndustryGrid from '../../components/site/IndustryGrid.jsx'
import imgMubashir from '../../assets/images/figma/75395-cutout.webp'
import imgRehan from '../../assets/images/figma/1e987.webp'
import imgMudassir from '../../assets/images/figma/0d21d.webp'
import imgDaniel from '../../assets/images/figma/7e55b.webp'
import imgJessica from '../../assets/images/figma/3fdb4.webp'
import imgLinkedIn from '../../assets/images/figma/263bf.svg'

const team = [
  { photo: imgMubashir, name: 'Mubashir Hussain', role: 'Founder & CEO', text: 'Leads PixelXero and the UI/UX and conversion work. Reviews every site and reads every audit request.', linkedin: 'https://www.linkedin.com/in/mubashiruix/' },
  { photo: imgRehan, name: 'Rehan Bhatti', role: 'Art Director', text: 'Sets the look of every site: layout, type, colour and imagery.', linkedin: 'https://www.linkedin.com/in/rehanchanofficial/' },
  { photo: imgMudassir, name: 'Mudassir Hussain', role: 'Web Developer & SEO', text: 'Builds your site and handles the technical SEO behind it.', linkedin: 'https://www.linkedin.com/in/mudassarwebdeveloper/' },
  { photo: imgDaniel, name: 'Daniel Brooks', role: 'SEO & Content Lead', text: 'Writes your page copy and plans the local SEO for every town.' },
  { photo: imgJessica, name: 'Jessica Miller', role: 'Client Success Manager', text: 'Your day-to-day contact. Keeps the project on time and answers your questions.' },
]

const promises = [
  { title: 'Fixed prices', text: 'One price, in writing, before we start.' },
  { title: 'One team', text: 'Design, writing and SEO under one roof.' },
  { title: 'You own it', text: 'Your site, your domain, your content.' },
  { title: 'Fast replies', text: 'A real answer within 1 business day.' },
  { title: 'No long contracts', text: 'Stop the monthly plan any month.' },
  { title: 'Plain words', text: 'We explain things simply. No jargon, no tricks.' },
]

const typicalAgency = ['You never meet the people', 'Work is passed to freelancers', 'Long contracts, hidden fees', 'Reports full of jargon', 'Replies take days', 'You do not own your site', 'Prices change after you sign']
const withUs = ['You know every name', 'Design and SEO in one team', 'Fixed price, short contract', 'Plain words, plain reports', 'A real answer in 1 business day', 'You own site and domain', 'One fair price in writing']

const aboutFaqs = [
  { question: 'Where is PixelXero based?', answer: 'Our office is in Sheridan, Wyoming, USA. We work with local businesses across the country.' },
  { question: 'Do you outsource the work?', answer: 'No. Design, writing and SEO are done by our in-house team.' },
  { question: 'Who will I talk to?', answer: 'You talk to the same people from start to finish. Jessica is your day-to-day contact and Mubashir reads every request.' },
  { question: 'How much does a website cost?', answer: 'A website starts at $599, paid once. The Growth Plan is $199 a month and is optional.' },
  { question: 'How long does it take?', answer: 'Most sites go live in about 4 weeks. Your part takes about 2 hours in total.' },
  { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for the website and you own it. The Growth Plan can be stopped at any time.' },
  { question: 'Do you really have a team, or just freelancers?', answer: 'A small in-house team. You can see every name on this page and talk to them directly.' },
]

const auditCopy = {
  title: 'Let us look at your website. It is free.',
  text: 'Tell us about your business and we will take a look at your site and Google listing. Then we show you what to fix.',
  checks: [
    'A list of what to fix on your site and Google listing',
    'How you compare with your top 3 competitors',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }


function CountUp({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(to); return undefined }
    let raf
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1400)
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{prefix}{value}{suffix}</span>
}

export default function AboutPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const onHeroMove = (e) => { const el = heroRef.current; if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 1024) return; const r = el.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); el.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)) }
  const onHeroLeave = () => { const el = heroRef.current; if (el) { el.style.setProperty('--mx', '0'); el.style.setProperty('--my', '0') } }
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <style>{`
        .about-hero-wrap [data-hero="title"]{animation:about-line-in 1s cubic-bezier(.22,1,.36,1) both}
        .about-hero-wrap [data-hero="title"] span{background-size:220% 100%;animation:about-shimmer 4.5s ease-in-out infinite}
        .about-hero-wrap [data-hero="copy"]{animation:about-line-in 1s .15s cubic-bezier(.22,1,.36,1) both}
        .about-hero-wrap [data-hero="crumb"]{animation:about-line-in .8s cubic-bezier(.22,1,.36,1) both}
        .about-hero-wrap [data-hero="cta-item"]{position:relative;overflow:hidden;animation:about-line-in .9s .28s cubic-bezier(.22,1,.36,1) both}
        .about-hero-wrap [data-hero="cta-item"]::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);transform:translateX(-130%);transition:transform .7s ease;pointer-events:none}
        .about-hero-wrap [data-hero="cta-item"]:hover::after{transform:translateX(130%)}
        @keyframes about-line-in{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
        @keyframes about-shimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
        .about-hero-stage{--mx:0;--my:0;perspective:1200px}
        .about-hero-parallax{transform:translate3d(calc(var(--mx)*var(--depth,10px)),calc(var(--my)*var(--depth,10px)),0) rotateY(calc(var(--mx)*5deg)) rotateX(calc(var(--my)*-5deg));transition:transform .35s cubic-bezier(.22,1,.36,1);will-change:transform}
        .about-hero-card{animation:about-hero-in 1.05s cubic-bezier(.22,1,.36,1) both}
        .about-hero-float{animation:about-hero-float 6s ease-in-out infinite}
        .about-hero-float-slow{animation:about-hero-float 7.5s ease-in-out -2s infinite}
        .about-hero-float-fast{animation:about-hero-float 5.2s ease-in-out -1s infinite}
        @keyframes about-hero-in{from{opacity:0;transform:translateY(56px) scale(.92) rotate(2deg)}to{opacity:1;transform:none}}
        @keyframes about-hero-float{0%,100%{transform:translateY(0) rotate(-.4deg)}50%{transform:translateY(-13px) rotate(.4deg)}}
        .about-hero-photo{transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s ease}
        .about-hero-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.28) 48%,transparent 62%);transform:translateX(-130%);transition:transform .8s ease;pointer-events:none;z-index:2}
        .about-hero-card:hover{z-index:30}
        .about-hero-card:hover .about-hero-photo{transform:rotate(0deg) translateY(-10px) scale(1.045);box-shadow:0 38px 70px -22px rgba(37,196,255,.6),0 0 0 1px rgba(143,176,255,.55)}
        .about-hero-card:hover .about-hero-photo::after{transform:translateX(130%)}
        .about-hero-card:hover .about-hero-img{transform:scale(1.08)}
        .about-hero-img{transition:transform .65s cubic-bezier(.22,1,.36,1)}
        .about-hero-team{animation:about-hero-in .95s .6s cubic-bezier(.22,1,.36,1) both;transition:transform .4s ease,box-shadow .4s ease}
        .about-hero-team:hover{transform:translateY(-7px) scale(1.02);box-shadow:0 32px 58px -20px rgba(37,196,255,.55)}
        .about-hero-avatar{animation:about-pop .6s cubic-bezier(.34,1.56,.64,1) both}
        @keyframes about-pop{from{opacity:0;transform:scale(.3) translateY(10px)}to{opacity:1;transform:none}}
        .about-hero-glow{animation:about-hero-drift 11s ease-in-out infinite alternate}
        .about-hero-glow-2{animation:about-hero-drift 14s ease-in-out infinite alternate-reverse}
        @keyframes about-hero-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-48px,32px,0) scale(1.18)}}
        .about-hero-dot{position:absolute;border-radius:9999px;background:#7dd7ff;box-shadow:0 0 12px 2px rgba(92,211,255,.75);animation:about-twinkle 3.4s ease-in-out infinite;pointer-events:none}
        @keyframes about-twinkle{0%,100%{opacity:.15;transform:translateY(0) scale(.7)}50%{opacity:.95;transform:translateY(-16px) scale(1.15)}}
        .about-chip{animation:about-line-in .85s cubic-bezier(.22,1,.36,1) both}
        .about-chip-icon{animation:about-pop .65s cubic-bezier(.34,1.56,.64,1) both}

        .about-story-photo{animation:about-hero-float 7s ease-in-out infinite;transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s ease}
        .about-story-photo:hover{transform:translateY(-8px) scale(1.015);box-shadow:0 44px 80px -28px rgba(36,87,255,.65)}
        .about-story-photo:hover .about-story-img{transform:scale(1.06)}
        .about-story-img{transition:transform .7s cubic-bezier(.22,1,.36,1)}
        .about-story-glow{animation:about-hero-drift 12s ease-in-out infinite alternate}
        .about-stat{transition:transform .35s ease,background .35s ease}
        .about-stat:hover{transform:translateY(-5px)}
        .about-stat:hover .about-stat-num{color:#2457ff}
        .about-stat-num{transition:color .35s ease}
        .about-team-card{transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .45s ease}
        .about-team-card:hover{transform:translateY(-10px);box-shadow:0 36px 64px -24px rgba(37,196,255,.55),0 0 0 1px rgba(143,176,255,.5)}
        .about-team-photo{transition:transform .65s cubic-bezier(.22,1,.36,1)}
        .about-team-card:hover .about-team-photo{transform:scale(1.07)}
        .about-team-shine::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.26) 48%,transparent 62%);transform:translateX(-130%);transition:transform .8s ease;pointer-events:none;z-index:2}
        .about-team-card:hover .about-team-shine::after{transform:translateX(130%)}
        .about-team-linkedin{transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .35s ease}
        .about-team-card:hover .about-team-linkedin{transform:scale(1.14) rotate(-4deg)}
        .about-team-linkedin:hover{transform:scale(1.22) rotate(0deg)!important;box-shadow:0 10px 24px -8px rgba(10,102,194,.9)}
        .about-team-glow{animation:about-hero-drift 12s ease-in-out infinite alternate}
        .about-team-title span{background-size:220% 100%;animation:about-shimmer 4.5s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.about-team-card,.about-team-photo,.about-team-linkedin{transition:none!important}.about-team-glow,.about-team-title span{animation:none!important}.about-story-photo,.about-story-glow{animation:none!important}.about-hero-wrap *, .about-hero-card,.about-hero-float,.about-hero-float-slow,.about-hero-float-fast,.about-hero-team,.about-hero-glow,.about-hero-glow-2,.about-hero-dot,.about-hero-avatar,.about-chip,.about-chip-icon{animation:none!important}.about-hero-parallax{transform:none!important}.about-hero-photo,.about-hero-img,.about-hero-team{transition:none!important}}
      `}</style>
      <div className="about-hero-wrap">
      <PageHero
        eyebrow={<><span>Home</span><span aria-hidden className="text-[#5cd3ff]">→</span><span className="font-semibold text-white">About us</span></>}
        title="A Small Team That"
        accent="Answers the Phone"
        text="PixelXero builds websites and local SEO for service businesses. One in-house team, one plan and one fair price."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'Meet the team', href: '#team' }}
        aside={
          <div ref={heroRef} onMouseMove={onHeroMove} onMouseLeave={onHeroLeave} className="about-hero-stage relative mx-auto h-[560px] w-full max-w-[560px] sm:h-[620px] lg:ml-auto lg:h-[660px]">
            <div aria-hidden className="about-hero-glow pointer-events-none absolute right-[6%] top-[12%] size-[400px] rounded-full bg-[radial-gradient(closest-side,rgba(37,196,255,0.38),rgba(37,196,255,0))]" />
            <div aria-hidden className="about-hero-glow-2 pointer-events-none absolute bottom-[4%] left-[2%] size-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.45),rgba(36,87,255,0))]" />
            {[['8%','6%',5,'0s'],['52%','3%',4,'.7s'],['94%','38%',5,'1.2s'],['46%','52%',4,'.4s'],['6%','72%',4,'1.6s'],['88%','88%',5,'.9s'],['38%','94%',4,'2s']].map(([left,top,size,delay],i)=>(<span key={i} aria-hidden className="about-hero-dot" style={{left,top,width:size,height:size,animationDelay:delay}} />))}
            {[
              { photo: imgMubashir, name: 'Mubashir Hussain', role: 'Founder & CEO', wrap: 'left-[1%] top-0 w-[42%] z-10', tilt: '-rotate-[3deg]', float: 'about-hero-float', delay: '.1s', depth: '16px', cutout: true },
              { photo: imgRehan, name: 'Rehan Bhatti', role: 'Art Director', wrap: 'right-0 top-[8%] w-[42%]', tilt: 'rotate-[3deg]', float: 'about-hero-float-slow', delay: '.25s', depth: '24px' },
              { photo: imgMudassir, name: 'Mudassir Hussain', role: 'Web Developer & SEO', wrap: 'bottom-0 left-[13%] w-[43%] z-20', tilt: '-rotate-[2deg]', float: 'about-hero-float-fast', delay: '.4s', depth: '12px' },
            ].map((person) => (
              <div key={person.name} className={`about-hero-card absolute ${person.wrap}`} style={{ animationDelay: person.delay }}>
                <div className="about-hero-parallax" style={{ '--depth': person.depth }}>
                <div className={person.float}>
                  <figure className={`about-hero-photo relative aspect-[3/4.15] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#5cd3ff] via-[#2457ff] to-[#12257a] shadow-[0_28px_54px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/20 ${person.tilt}`}>
                    <img src={person.photo} alt={`${person.name}, ${person.role} at PixelXero`} fetchPriority="high" className={`about-hero-img absolute inset-0 h-full w-full ${person.cutout ? 'object-cover object-top' : 'object-cover object-top'}`} />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06102e]/85 via-[#06102e]/35 to-transparent px-5 pb-4 pt-12">
                      <p className="text-[16px] font-semibold leading-tight text-white">{person.name}</p>
                      <p className="pt-0.5 text-[12.5px] text-white/75">{person.role}</p>
                    </figcaption>
                  </figure>
                </div>
                </div>
              </div>
            ))}
            <div className="about-hero-team absolute bottom-[11%] right-0 z-30 w-[min(228px,44%)] rounded-[20px] bg-white p-4 text-[#0b1430] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)]">
              <p className="text-[10.5px] font-bold tracking-[1.6px] text-[#5a6378]">THE WHOLE TEAM</p>
              <div className="flex pt-2.5">
                {[imgMubashir, imgRehan, imgMudassir, imgDaniel, imgJessica].map((photo, index) => (
                  <img key={index} src={photo} alt="" loading="lazy" className={`about-hero-avatar size-[38px] rounded-full object-cover object-top ring-2 ring-white ${index > 0 ? '-ml-2.5' : ''}`} style={{ animationDelay: `${0.85 + index * 0.12}s` }} />
                ))}
              </div>
              <p className="pt-2.5 text-[14.5px] font-semibold">5 people, all in-house</p>
            </div>
          </div>
        }
      >
        <div className="grid w-full grid-cols-1 gap-3 pt-8 sm:grid-cols-3">
          {[
            ['From $599', 'One-time, fixed price.', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
            ['Live in 4 weeks', 'About 2 hours of your time.', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2'],
            ['You own it', 'Site and domain, in your name.', 'M20.6 13.4 11 3H4v7l9.6 10.4a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8ZM7.5 7.5h.01'],
          ].map(([title, text, path], chipIndex) => (
            <div key={title} data-hero="chip" style={{ animationDelay: `${0.45 + chipIndex * 0.14}s` }} className="about-chip flex items-center gap-3 rounded-[16px] bg-white/[0.07] px-4 py-3.5 ring-1 ring-inset ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.12]">
              <span aria-hidden style={{ animationDelay: `${0.6 + chipIndex * 0.14}s` }} className="about-chip-icon flex size-[38px] shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#3c6cff] to-[#2457ff] shadow-[0_10px_22px_-8px_rgba(36,87,255,.8)]">
                <svg viewBox="0 0 24 24" className="size-[19px]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[14.5px] font-semibold leading-tight">{title}</span>
                <span className="pt-0.5 text-[12px] leading-[15px] text-white/65">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </PageHero>
      </div>

      <section data-page-reveal className="relative overflow-hidden bg-gradient-to-b from-[#f4f7ff] via-white to-[#eef6ff] py-[64px] sm:py-[80px] lg:py-[96px]">
        <div aria-hidden className="about-story-glow pointer-events-none absolute -left-24 top-10 size-[340px] rounded-full bg-[radial-gradient(closest-side,rgba(92,211,255,0.28),rgba(92,211,255,0))]" />
        <div aria-hidden className="about-story-glow pointer-events-none absolute -right-20 bottom-24 size-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.18),rgba(36,87,255,0))]" />
        <Container className="relative">
          <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
            <figure data-clip-reveal className="about-story-photo group relative mx-auto aspect-[4/4.4] w-full max-w-[520px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#5cd3ff] via-[#2457ff] to-[#12257a] shadow-[0_36px_70px_-30px_rgba(18,37,122,0.65)] sm:aspect-[4/3.9] lg:mx-0">
              <img src={imgMubashir} alt="Mubashir Hussain, founder and CEO of PixelXero" loading="lazy" decoding="async" className="about-story-img absolute inset-0 h-full w-full object-cover object-top" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e]/35 via-transparent to-white/10" />
            </figure>
            <div data-stagger className="min-w-0">
              <Eyebrow>Our story</Eyebrow>
              <h2 className="pt-4 text-[28px] font-semibold leading-[1.18] tracking-[-0.7px] text-[#0b1430] sm:text-[36px] lg:text-[40px]">
                &ldquo;Local business owners deserve a website that works as hard as they do.&rdquo;
              </h2>
              <p className="pt-6 text-[16px] leading-[27px] text-[#5a6378] sm:text-[17px] sm:leading-[28px]">
                PixelXero started with a simple idea: small service businesses should not need a big agency budget to look good and get found. So we built a small team that does the whole job, from design and writing to local SEO.
              </p>
              <p className="pt-4 text-[16px] leading-[27px] text-[#5a6378] sm:text-[17px] sm:leading-[28px]">
                We keep our prices fixed, our words plain and our contracts short. You own your website. You stay in charge.
              </p>
              <div className="pt-7">
                <p className="text-[16px] font-bold text-[#0b1430]">Mubashir Hussain</p>
                <p className="pt-0.5 text-[13.5px] text-[#5a6378]">Founder &amp; CEO, PixelXero</p>
              </div>
            </div>
          </div>
          <dl data-stagger className="mt-14 grid grid-cols-2 border-t border-[#0b1a4a]/10 sm:mt-16 lg:grid-cols-4">
            {[
              { num: <CountUp to={5} />, label: 'people, all in-house' },
              { num: <CountUp to={8} />, label: 'industries we focus on' },
              { num: <><CountUp to={4} prefix="~" /> <span className="text-[#2457ff]">wks</span></>, label: 'from start to live site' },
              { num: <><CountUp to={1} /> <span className="text-[#2457ff]">day</span></>, label: 'to get a real reply' },
            ].map((stat, i) => (
              <div key={stat.label} className={`about-stat flex flex-col px-4 py-7 sm:px-6 sm:py-8 ${i % 2 === 1 ? 'border-l border-[#0b1a4a]/10' : ''} ${i >= 2 ? 'border-t border-[#0b1a4a]/10 lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l lg:border-[#0b1a4a]/10' : ''}`}>
                <dt className="order-2 pt-1.5 text-[13.5px] leading-snug text-[#5a6378]">{stat.label}</dt>
                <dd className="about-stat-num order-1 text-[38px] font-bold leading-none tracking-[-1px] text-[#0b1430] sm:text-[46px]">{stat.num}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section data-page-reveal id="team" className="relative overflow-hidden bg-[radial-gradient(1100px_560px_at_18%_-10%,#1d46e0_0%,transparent_55%),linear-gradient(160deg,#12257a_0%,#0b1a4a_46%,#06102e_100%)] py-[72px] sm:py-[88px] lg:py-[104px]">
        <div aria-hidden className="about-team-glow pointer-events-none absolute -right-28 top-0 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(92,211,255,0.30),rgba(92,211,255,0))]" />
        <div aria-hidden className="about-team-glow pointer-events-none absolute -left-24 bottom-0 size-[360px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.35),rgba(36,87,255,0))]" />
        <Container className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden className="h-[2px] w-[18px] shrink-0 rounded-[2px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
              <p className="text-[13px] font-semibold tracking-[1.04px] whitespace-nowrap text-[#8fb0ff] uppercase">The team</p>
            </div>
            <h2 className="about-team-title pt-4 text-[32px] leading-[1.12] font-semibold tracking-[-0.9px] text-white sm:text-[42px] lg:text-[48px] lg:leading-[1.08] lg:tracking-[-1.2px]">
              The people <span className="bg-gradient-to-r from-[#7fa6ff] via-[#5cd3ff] to-[#7fa6ff] bg-clip-text text-transparent">behind your site.</span>
            </h2>
            <p className="max-w-[640px] pt-4 text-[16px] leading-[26px] text-white/70 sm:text-[18px] sm:leading-[28.8px]">
              A small in-house team. You talk to the same people from start to finish.
            </p>
          </div>
          <ul data-stagger className="mx-auto mt-12 grid max-w-[420px] gap-5 min-[560px]:max-w-none min-[560px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {team.map((member) => (
              <li key={member.name} className="about-team-card group flex min-w-0 flex-col overflow-hidden rounded-[22px] bg-[#0d1f4d] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.65),0_0_0_1px_rgba(143,176,255,0.16)]">
                <div className="about-team-shine relative aspect-[4/4.35] shrink-0 overflow-hidden bg-gradient-to-br from-[#5cd3ff] via-[#2457ff] to-[#12257a]">
                  <img src={member.photo} alt={`${member.name}, ${member.role} at PixelXero`} loading="lazy" decoding="async" className="about-team-photo absolute inset-0 h-full w-full object-cover object-top" />
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d1f4d]/55 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[17px] leading-snug font-bold text-white">{member.name}</p>
                      <p className="pt-1 text-[12.5px] font-semibold text-[#5cd3ff]">{member.role}</p>
                    </div>
                    {member.linkedin ? (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="about-team-linkedin shrink-0 rounded-[8px]"
                      >
                        <img loading="lazy" decoding="async" alt="" src={imgLinkedIn} className="size-[30px]" />
                      </a>
                    ) : null}
                  </div>
                  <p className="pt-3 text-[13.5px] leading-[20px] text-white/65">{member.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-page-reveal className="bg-white py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>How we work</Eyebrow>
            <SectionTitle className="pt-4">
              Six promises <span className="text-[#2457ff]">we keep on every project.</span>
            </SectionTitle>
          </div>
          <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-[#f4f7ff] p-6">
                <p className="text-[19px] font-bold">{item.title}</p>
                <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <HowItWorks />

      <section data-page-reveal className="bg-[#f4f7ff] py-[80px] lg:py-[96px]">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Eyebrow centered>Compare your options</Eyebrow>
            <SectionTitle className="pt-4 max-w-[900px]">
              A faceless agency, or <span className="text-[#2457ff]">a team you can name?</span>
            </SectionTitle>
          </div>
          <div data-stagger className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-[26px] bg-gradient-to-br from-[#5b1d22] to-[#2a0d10] p-8 text-white">
              <p className="text-[24px] font-light">With a typical <span className="font-bold">agency</span></p>
              <ul className="mt-6 flex flex-col gap-3">
                {typicalAgency.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15.5px] text-white/85">
                    <span aria-hidden className="flex size-[20px] items-center justify-center rounded-full bg-[#dc2626] text-[11px]">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[26px] bg-gradient-to-br from-[#1f3fbf] to-[#0b1a4a] p-8 text-white">
              <p className="text-[24px] font-light">With PixelXero <span className="font-bold">a small team</span></p>
              <ul className="mt-6 flex flex-col gap-3">
                {withUs.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15.5px] text-white/90">
                    <span aria-hidden className="flex size-[20px] items-center justify-center rounded-full bg-[#22c55e] text-[11px]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <IndustryGrid />
      <Reviews />
      <Pricing />
      <div id="faq">
        <Faq items={aboutFaqs} />
      </div>
      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={auditCopy} />
      </div>

      <Footer />
    </div>
  )
}
