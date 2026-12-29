import { useRef, useState } from 'react'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Faq from '../../components/home/Faq.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'
import CompareSection from '../../components/site/CompareCards.jsx'
import usePageAnimations from '../../lib/usePageAnimations.js'
import imgEcommerce from '../../assets/images/services/svc-ecommerce.svg'
import imgMaintenance from '../../assets/images/services/svc-maintenance.svg'
import imgBranding from '../../assets/images/services/svc-branding-sketch.svg'
import imgAi from '../../assets/images/services/svc-ai-automation.svg'
import imgUiUx from '../../assets/images/services/svc-ui-ux.svg'
import imgStore from '../../assets/images/services/svc-landing.webp'
import imgTeam from '../../assets/images/services/compare-one-team.webp'
import imgMeeting from '../../assets/images/services/compare-separate.webp'
import imgAnatomy from '../../assets/images/services/svc-anatomy.webp'
const cmpEcomBad = 'https://images.pexels.com/photos/12323218/pexels-photo-12323218.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpEcomGood = 'https://images.pexels.com/photos/6169035/pexels-photo-6169035.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpMaintBad = 'https://images.pexels.com/photos/28380001/pexels-photo-28380001.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpMaintGood = 'https://images.pexels.com/photos/5935794/pexels-photo-5935794.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpBrandBad = 'https://images.pexels.com/photos/8485585/pexels-photo-8485585.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpBrandGood = 'https://images.pexels.com/photos/8545637/pexels-photo-8545637.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpAiBad = 'https://images.pexels.com/photos/6694958/pexels-photo-6694958.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpAiGood = 'https://images.pexels.com/photos/190362/pexels-photo-190362.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpUiuxBad = 'https://images.pexels.com/photos/7255703/pexels-photo-7255703.jpeg?auto=compress&cs=tinysrgb&w=1600'
const cmpUiuxGood = 'https://images.pexels.com/photos/3471423/pexels-photo-3471423.jpeg?auto=compress&cs=tinysrgb&w=1600'

const emptyLead = { name: '', phone: '', website: '', email: '' }

const allServices = [
  { label: 'Website Design and Development', href: '/services/website-design' },
  { label: 'Local SEO Services', href: '/services/local-seo' },
  { label: 'Landing Pages and CRO', href: '/services/landing-pages' },
  { label: 'E-commerce Development', href: '/services/ecommerce-development' },
  { label: 'Website Maintenance', href: '/services/website-maintenance' },
  { label: 'Branding and Graphic Design', href: '/services/branding-graphic-design' },
  { label: 'AI Automation', href: '/services/ai-automation' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
]

export const servicePages = {
  ecommerce: {
    crumb: 'Services  ›  E-commerce Development',
    title: 'E-commerce Development',
    accent: 'That Makes Buying Easy.',
    text: 'An online store with clear product pages, a short checkout and payments that just work, built for small businesses that sell products, parts or bookings online.',
    image: imgEcommerce,
    alt: 'Customer paying for an online order with a card at a laptop',
    cardTitle: 'Store ready to sell',
    cardText: 'Products, payments and checkout set up for you',
    chips: [['Fixed price', 'In writing, before we start'], ['Easy checkout', 'Few steps, no confusion'], ['You own it', 'Store and domain in your name']],
    includedTitle: 'Everything your store needs to take orders.',
    included: [
      ['Product pages that sell', 'Clear photos, price, options and delivery details on every product, written in plain words.'],
      ['Payments set up', 'Card payments through a trusted provider, tested with a real order before launch.'],
      ['Short checkout', 'As few steps as possible, so buyers finish instead of leaving at the last screen.'],
      ['Delivery and tax rules', 'Shipping rates, pickup options and tax settings matched to how you actually sell.'],
      ['Mobile-first store', 'Most shoppers are on a phone, so the store is designed for the phone first.'],
      ['Orders in your inbox', 'Every order lands in your email at once, with the details you need to pack and ship.'],
    ],
    compareHeading: <>A store people abandon, or one they buy from? <span className="text-[#2457ff]">Checkout decides.</span></>,
    compareBadPhoto: cmpEcomBad, compareGoodPhoto: cmpEcomGood,
    badBold: 'online store', goodBold: 'e-commerce store',
    bad: ['Confusing product pages', 'Checkout with ten steps', 'Delivery cost shown at the end', 'Slow on a phone', 'No trust marks near payment', 'Hard to update products', 'Orders lost in spam'],
    good: ['Clear product, price and options', 'Short, simple checkout', 'Delivery shown up front', 'Fast, mobile-first store', 'Secure payment, clearly shown', 'Easy product updates', 'Every order in your inbox'],
    steps: [
      ['01', 'Free store check', 'We look at what you sell, how you ship and what your store must do.'],
      ['02', 'Fixed price', 'One price in writing for the store build, before any work starts.'],
      ['03', 'We build it', 'Products, payments, delivery and checkout, tested end to end.'],
      ['04', 'You start selling', 'We launch together and show you how to add products yourself.'],
    ],
    faqs: [
      { question: 'Can you move my products from my old store?', answer: 'Yes. We can bring your products, photos and prices across, and redirect old product links so Google does not lose them.' },
      { question: 'Which platform do you build on?', answer: 'We pick the platform that fits your products and budget, such as Shopify or WooCommerce, and explain the monthly costs before you commit.' },
      { question: 'How much does an online store cost?', answer: 'It depends on how many products and features you need. You get a fixed price in writing after the free audit, with no surprises later.' },
      { question: 'Can I update products myself?', answer: 'Yes. We set the store up so adding a product, changing a price or running a sale takes minutes, and we show you how.' },
      { question: 'Do you help after launch?', answer: 'Yes. Website maintenance and the Growth Plan cover updates, fixes and improvements after your store is live.' },
    ],
    audit: { title: 'Let us look at your store. It is free.', text: 'Tell us what you sell and where buyers drop off. We check your product pages and checkout, then show you what to fix first.', checks: ['What to change on product pages to sell more', 'Where your checkout loses buyers', 'A simple plan with one fixed price'] },
    secondImage: imgStore, secondAlt: 'Example online store homepage with a clear order button',
    secondTitle: 'Built around the buy button.', secondText: 'Every page answers three questions fast: what is it, what does it cost, and how do I get it. That is what turns a visitor into an order.',
  },
  maintenance: {
    crumb: 'Services  ›  Website Maintenance',
    title: 'Website Maintenance',
    accent: 'Handled, Month After Month.',
    text: 'Updates, backups, security checks and small edits done for you, so your website stays fast, safe and up to date while you run the business.',
    image: imgMaintenance,
    alt: 'Laptop with website code open on a desk, ready for updates',
    cardTitle: 'Updated and secure',
    cardText: 'Backups, checks and edits handled for you',
    chips: [['Monthly care', 'No long contract'], ['Fast fixes', 'One inbox, real replies'], ['Plain report', 'What we did, in simple words']],
    includedTitle: 'Your website, looked after properly.',
    included: [
      ['Updates done safely', 'Software and plugin updates applied and checked, so nothing breaks on your live site.'],
      ['Backups you can rely on', 'Regular backups kept off-site, so your website can be restored if anything goes wrong.'],
      ['Security checks', 'We watch for problems, keep logins protected and fix issues before they reach customers.'],
      ['Small edits included', 'New photos, changed hours, a new service or a price update, sent to us and done for you.'],
      ['Speed and uptime watch', 'We check that your site loads fast and stays online, and act when it does not.'],
      ['One simple report', 'A short monthly note: what was updated, what was fixed and what needs your eye.'],
    ],
    compareHeading: <>A website left alone, or one looked after? <span className="text-[#2457ff]">Problems grow quietly.</span></>,
    compareBadPhoto: cmpMaintBad, compareGoodPhoto: cmpMaintGood,
    badBold: 'unmaintained site', goodBold: 'maintenance plan',
    bad: ['Updates skipped for months', 'No backup when it breaks', 'Slow pages nobody notices', 'Old hours and prices online', 'Security holes left open', 'You fix it at midnight', 'Nobody owns the problem'],
    good: ['Updates applied and checked', 'Backups ready to restore', 'Speed watched every month', 'Edits done when you ask', 'Security checked regularly', 'We fix it, you keep working', 'One team owns your site'],
    steps: [
      ['01', 'Free site check', 'We check your current site for updates, backups and security gaps.'],
      ['02', 'Simple monthly plan', 'One clear price in writing. No long contract, stop any month.'],
      ['03', 'We take over care', 'Updates, backups and checks start right away, in the background.'],
      ['04', 'You just ask', 'Need a change? Send it over and we handle it, then report back.'],
    ],
    faqs: [
      { question: 'What if my website was built by someone else?', answer: 'That is fine. We check the site first, fix anything urgent, then take over the monthly care.' },
      { question: 'How much does maintenance cost?', answer: 'It depends on your website and how much help you want each month. You get a fixed monthly price in writing after the free check.' },
      { question: 'Are small content edits included?', answer: 'Yes. Text, photo and price changes are part of the plan. Bigger new pages are quoted separately, in writing, before we start.' },
      { question: 'What happens if my site goes down?', answer: 'We restore it from the latest backup and find the cause, so the same problem does not come back.' },
      { question: 'Can I stop any time?', answer: 'Yes. Maintenance is month to month with no long contract, and your website and domain stay yours.' },
    ],
    audit: { title: 'Let us check your website health. It is free.', text: 'Send us your website address. We check updates, backups, speed and security, then tell you plainly what needs attention.', checks: ['Updates and security gaps we found', 'Whether your backups actually work', 'A simple monthly care plan with one fixed price'] },
    secondImage: imgTeam, secondAlt: 'Team reviewing work together in an office',
    secondTitle: 'One team watching your site.', secondText: 'The same people who build websites look after yours, so fixes are fast and nothing gets lost between vendors.',
  },
  branding: {
    crumb: 'Services  ›  Branding and Graphic Design',
    title: 'Branding and Graphic Design',
    accent: 'That Makes You Look Established.',
    text: 'A clean logo, colours and design for your website, van, cards and social pages, so customers trust you before they even call.',
    image: imgBranding,
    alt: 'Designer sketching logo and layout ideas in a notebook',
    cardTitle: 'One look, everywhere',
    cardText: 'Logo, colours and type that match on every page',
    chips: [['Fixed price', 'In writing, before we start'], ['Full files', 'Every format you need'], ['Yours to keep', 'Use it anywhere, forever']],
    includedTitle: 'A brand kit you can actually use.',
    included: [
      ['Logo design', 'A simple, memorable logo that works on a website, a van, a shirt and a small phone screen.'],
      ['Colours and type', 'A small set of colours and fonts, chosen for trust in your trade and used consistently.'],
      ['Business cards and print', 'Cards, flyers and signage artwork, ready to send to any printer.'],
      ['Social media kit', 'Profile and cover designs for Facebook, Instagram and Google, matched to your brand.'],
      ['Website graphics', 'Banners, icons and page graphics designed to sit inside your website, not fight it.'],
      ['Brand guide', 'One simple page showing your logo, colours and fonts, so anyone can keep the look right.'],
    ],
    compareHeading: <>A logo from a generator, or a real brand? <span className="text-[#2457ff]">Customers can tell.</span></>,
    compareBadPhoto: cmpBrandBad, compareGoodPhoto: cmpBrandGood,
    badBold: 'DIY logo', goodBold: 'brand design',
    bad: ['Same logo as ten competitors', 'Blurry on a van or sign', 'Colours change every page', 'No files for the printer', 'Looks small and new', 'Hard to read on a phone', 'Redone again next year'],
    good: ['Designed for your business', 'Sharp at every size', 'One look everywhere', 'Print-ready files included', 'Looks established and trusted', 'Clear on any screen', 'Built to last for years'],
    steps: [
      ['01', 'We learn your trade', 'Who you serve, who you compete with and the look that wins trust.'],
      ['02', 'Concepts to choose from', 'A small set of strong directions, explained in plain words.'],
      ['03', 'Refine together', 'We polish the chosen direction until it feels right to you.'],
      ['04', 'Files and guide', 'Every format you need, plus a simple guide to keep it consistent.'],
    ],
    faqs: [
      { question: 'I already have a logo. Can you refresh it?', answer: 'Yes. We can clean up your current logo, fix the colours and type, and give you proper files without losing the name people know.' },
      { question: 'What files do I get?', answer: 'You get the logo in every format you need for web, print and signage, including the editable source file. It is yours to keep.' },
      { question: 'How much does branding cost?', answer: 'It depends on whether you need just a logo or a full kit. You get a fixed price in writing after a short free chat about your business.' },
      { question: 'Can branding and website be done together?', answer: 'Yes, and it works better that way. The brand is designed first, then the website is built around it, so everything matches from day one.' },
      { question: 'How long does it take?', answer: 'A logo usually takes one to two weeks including your feedback. A full brand kit takes a little longer, and we agree the timeline up front.' },
    ],
    audit: { title: 'Let us look at your current look. It is free.', text: 'Send us your logo and website. We tell you honestly what looks trustworthy, what looks dated, and what to fix first.', checks: ['What your current logo says to customers', 'Where your look breaks down online', 'A simple plan with one fixed price'] },
    secondImage: imgMeeting, secondAlt: 'Design team planning brand ideas around a table',
    secondTitle: 'Designed with your customers in mind.', secondText: 'We design for the person choosing between you and the competitor above you on Google. Clear, trusted and easy to remember wins that click.',
  },
  ai: {
    crumb: 'Services  ›  AI Automation',
    title: 'AI Automation',
    accent: 'That Saves Hours Every Week.',
    text: 'Simple AI tools wired into your business: instant replies to new leads, review requests, follow-ups and answers to common questions, without hiring more staff.',
    image: imgAi,
    alt: 'Business owner using an AI assistant on a laptop',
    cardTitle: 'Replies in seconds',
    cardText: 'New leads answered before competitors wake up',
    chips: [['Fixed price', 'In writing, before we start'], ['Plain setup', 'No tech skills needed'], ['You stay in control', 'Approve what it sends']],
    includedTitle: 'Automation that fits a small business.',
    included: [
      ['Instant lead replies', 'A new form or message gets a friendly reply in seconds, day or night, in your words.'],
      ['Review requests', 'Happy customers are asked for a Google review at the right moment, automatically.'],
      ['Follow-up messages', 'Quotes that go quiet get a polite follow-up, so good jobs are not lost to silence.'],
      ['Common question answers', 'Hours, prices, areas served and booking steps answered instantly on your website.'],
      ['Booking reminders', 'Appointment reminders that cut no-shows, sent without you lifting a finger.'],
      ['Lead summaries', 'Every inquiry arrives in your inbox with the key details pulled out, ready to act on.'],
    ],
    compareHeading: <>Answering everything by hand, or with help? <span className="text-[#2457ff]">Speed wins jobs.</span></>,
    compareBadPhoto: cmpAiBad, compareGoodPhoto: cmpAiGood,
    badBold: 'manual follow-up', goodBold: 'AI automation',
    bad: ['Leads wait until morning', 'Reviews asked when you remember', 'Quotes forgotten after a week', 'Same questions answered daily', 'No-shows cost you money', 'Messages scattered everywhere', 'Competitor replies first'],
    good: ['Replies sent in seconds', 'Review requests on autopilot', 'Follow-ups never missed', 'Common answers handled instantly', 'Reminders cut no-shows', 'Every lead in one inbox', 'You reply first, every time'],
    steps: [
      ['01', 'Free workflow check', 'We map where your time goes: replies, follow-ups, reviews, reminders.'],
      ['02', 'Pick the quick wins', 'Start with one or two automations that save the most time first.'],
      ['03', 'We set it up', 'Tools connected to your website and inbox, tested with real messages.'],
      ['04', 'You approve and grow', 'You see what it sends, adjust the words, then add more when ready.'],
    ],
    faqs: [
      { question: 'Will it sound like a robot?', answer: 'No. Messages are written in your words and approved by you first. Customers get a fast, friendly reply, and you step in whenever a real conversation starts.' },
      { question: 'Do I need technical skills?', answer: 'None. We set everything up, connect it to your website and inbox, and show you the one place where results arrive.' },
      { question: 'How much does AI automation cost?', answer: 'It depends on which automations you start with. You get a fixed price in writing after the free workflow check, plus any tool costs explained up front.' },
      { question: 'Can it work with my current website?', answer: 'Usually yes. Most automations connect to your existing forms, email and Google profile. If something cannot connect, we tell you before you pay.' },
      { question: 'What if it makes a mistake?', answer: 'You approve the message templates, sensitive replies stay with you, and every automation can be paused in one click.' },
    ],
    audit: { title: 'Let us find your time leaks. It is free.', text: 'Tell us what eats your week: replies, follow-ups, reviews or reminders. We show you which of it AI can safely handle.', checks: ['The tasks automation can take off your plate', 'What it would cost, in plain numbers', 'A simple plan with one fixed price'] },
    secondImage: imgAnatomy, secondAlt: 'Business website with a quote form that automation can answer instantly',
    secondTitle: 'Fast replies win the job.', secondText: 'The business that answers first usually gets the work. Automation makes sure that business is yours, even at 9pm on a Sunday.',
  },
  uiux: {
    crumb: 'Services  ›  UI/UX Design',
    title: 'UI/UX Design',
    accent: 'People Understand at a Glance.',
    text: 'Clean, modern interface design for websites, dashboards and apps, built around one goal: visitors find what they need and take the next step without thinking.',
    image: imgUiUx,
    alt: 'Designer working on website wireframes beside a laptop',
    cardTitle: 'Design with a job to do',
    cardText: 'Every screen built to move people forward',
    chips: [['Figma files', 'Organised and developer-ready'], ['Fixed price', 'In writing, before we start'], ['Real feedback', 'Revisions until it feels right']],
    includedTitle: 'Design that is more than pretty.',
    included: [
      ['User flows first', 'We map the journey before the screens, so the design follows how people actually move.'],
      ['Wireframes to final UI', 'From rough layout to polished screens in Figma, with your brand applied throughout.'],
      ['Mobile and desktop', 'Every screen designed for phone, tablet and desktop, not squeezed down afterwards.'],
      ['Design system', 'Buttons, colours, type and spacing as reusable parts, so future screens stay consistent.'],
      ['Developer-ready handoff', 'Clean Figma files with clear names and specs, so building it is fast and accurate.'],
      ['Conversion thinking', 'Headlines, buttons and forms placed where they earn calls, signups and sales.'],
    ],
    compareHeading: <>Design that looks fine, or design that works? <span className="text-[#2457ff]">Users feel the difference.</span></>,
    compareBadPhoto: cmpUiuxBad, compareGoodPhoto: cmpUiuxGood,
    badBold: 'template design', goodBold: 'UI/UX design',
    bad: ['Pretty screens, unclear next step', 'Same layout as every competitor', 'Phone version squeezed and broken', 'Buttons people do not notice', 'Forms that feel like homework', 'Inconsistent colours and type', 'Developers guess the details'],
    good: ['One clear action per screen', 'Designed for your customers', 'Mobile-first, properly responsive', 'Buttons that stand out', 'Short forms people finish', 'One consistent design system', 'Clean handoff, no guessing'],
    steps: [
      ['01', 'Understand the goal', 'Who uses it, what they must do, and where they currently get stuck.'],
      ['02', 'Flows and wireframes', 'The structure first, agreed with you before any visual design.'],
      ['03', 'Visual design in Figma', 'Polished screens with your brand, reviewed together in rounds.'],
      ['04', 'Handoff and support', 'Developer-ready files, plus answers while it gets built.'],
    ],
    faqs: [
      { question: 'Do you design apps as well as websites?', answer: 'Yes. Websites, dashboards, web apps and mobile app screens, all designed in Figma with the same care for clarity.' },
      { question: 'Can you redesign our current product?', answer: 'Yes. We start by finding where users get stuck, keep what works, and redesign the screens that lose people.' },
      { question: 'How much does UI/UX design cost?', answer: 'It depends on how many screens and how complex the flows are. You get a fixed price in writing after a free look at what you need.' },
      { question: 'What do we receive at the end?', answer: 'Organised Figma files with every screen, a small design system of reusable parts, and notes your developers can build from.' },
      { question: 'Can you also build what you design?', answer: 'Yes. We can take the design into a live website, or hand it to your developers with support during the build.' },
    ],
    audit: { title: 'Let us review your screens. It is free.', text: 'Share your website or app. We point out where users hesitate, what to simplify, and which screens to redesign first.', checks: ['Where users get stuck today', 'The screens worth redesigning first', 'A simple plan with one fixed price'] },
    secondImage: imgStore, secondAlt: 'Example store interface with clear layout and one main action',
    secondTitle: 'Clarity is the design.', secondText: 'Good UI is invisible. People simply get it, tap the right button, and finish. That is the standard every screen is held to.',
  },
}

export default function NewServicePage({ page }) {
  const data = servicePages[page]
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))
  const related = allServices.filter((s) => s.href !== window.location.pathname).slice(0, 4)

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />
      <PageHero
        eyebrow={<><a href="/services" className="hover:text-white">Services</a><span aria-hidden>›</span><span className="text-white">{data.title}</span></>}
        title={data.title}
        accent={data.accent}
        text={data.text}
        primary={{ label: 'Free website & SEO audit', href: '/contact#free-audit' }}
        secondary={{ label: 'See all services', href: '/services' }}
        aside={
          <div className="relative">
            <img src={data.image} alt={data.alt} width="1000" height="750" fetchPriority="high" decoding="async" className="block aspect-[4/3] w-full rounded-[34px] object-cover shadow-[0_40px_70px_-36px_rgba(0,0,0,0.7)]" />
            <div data-hero="card" className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-[18px] bg-white/95 px-4 py-3 shadow-[0_24px_50px_0_rgba(6,16,46,0.5)] backdrop-blur sm:right-6 sm:left-auto">
              <span aria-hidden className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] font-bold text-white">✓</span>
              <span className="flex flex-col">
                <span className="text-[15px] font-bold text-[#0b1430]">{data.cardTitle}</span>
                <span className="text-[12.5px] text-[#5a6378]">{data.cardText}</span>
              </span>
            </div>
          </div>
        }
      >
        <ul className="grid w-full grid-cols-1 gap-3 pt-8 sm:grid-cols-3">
          {data.chips.map(([title, text]) => (
            <li key={title} data-hero="chip" className="flex items-center gap-3 rounded-[16px] bg-white/[0.08] px-4 py-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.14]">
              <span aria-hidden className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[15px] font-bold">✓</span>
              <span className="flex flex-col">
                <span className="text-[15px] font-semibold">{title}</span>
                <span className="text-[12.5px] text-white/65">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </PageHero>

      <section data-page-reveal className="bg-gradient-to-b from-[#f4f7ff] to-white py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div className="flex flex-col items-start">
            <Eyebrow>What is included</Eyebrow>
            <SectionTitle className="max-w-[760px] pt-4">{data.includedTitle}</SectionTitle>
          </div>
          <div data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.included.map(([title, text], index) => (
              <article key={title} className="group rounded-[24px] bg-white p-6 shadow-[0_0_0_1px_rgba(11,26,74,0.07),0_30px_50px_-40px_rgba(11,26,74,0.55)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(36,87,255,0.25),0_36px_60px_-40px_rgba(36,87,255,0.6)]">
                <span aria-hidden className="flex size-[44px] items-center justify-center rounded-[14px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[15px] font-bold text-white transition duration-300 group-hover:scale-110">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="pt-4 text-[20px] font-semibold">{title}</h3>
                <p className="pt-1.5 text-[15px] leading-[23px] text-[#5a6378]">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CompareSection
        heading={data.compareHeading}
        badTitle="With a typical"
        badBold={data.badBold}
        goodTitle="With a PixelXero"
        goodBold={data.goodBold}
        bad={data.bad}
        good={data.good}
        badPhoto={data.compareBadPhoto}
        goodPhoto={data.compareGoodPhoto}
      />

      <section data-page-reveal className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[30px]">
            <img src={data.secondImage} alt={data.secondAlt} width="1300" height="812" loading="lazy" decoding="async" className="block aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.03]" />
          </div>
          <div className="flex flex-col items-start">
            <Eyebrow>Why it matters</Eyebrow>
            <SectionTitle className="pt-4">{data.secondTitle}</SectionTitle>
            <p className="max-w-[560px] pt-4 text-[18px] leading-[29px] text-[#5a6378]">{data.secondText}</p>
            <ol data-stagger className="mt-8 grid w-full gap-3 sm:grid-cols-2">
              {data.steps.map(([no, title, text]) => (
                <li key={no} className="rounded-[18px] bg-[#f4f7ff] p-4 transition duration-300 hover:-translate-y-0.5">
                  <p className="text-[12px] font-bold tracking-[1px] text-[#2457ff]">{no}</p>
                  <h3 className="pt-1 text-[16px] font-semibold">{title}</h3>
                  <p className="pt-1 text-[13.5px] leading-[20px] text-[#5a6378]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section data-page-reveal className="bg-[#f4f7ff] py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <Eyebrow>More services</Eyebrow>
          <SectionTitle className="pt-4">Works well <span className="text-[#2457ff]">together.</span></SectionTitle>
          <div data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((service) => (
              <a key={service.href} href={service.href} className="group rounded-[22px] bg-white p-5 shadow-[0_0_0_1px_rgba(11,26,74,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_50px_-40px_rgba(36,87,255,0.7)]">
                <h3 className="text-[17px] leading-[23px] font-semibold">{service.label}</h3>
                <p className="pt-2 text-[14px] font-semibold text-[#2457ff]">See the service <span aria-hidden className="inline-block transition duration-300 group-hover:translate-x-1">→</span></p>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <Faq items={data.faqs} />
      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={data.audit} />
      </div>
      <Footer />
    </div>
  )
}
