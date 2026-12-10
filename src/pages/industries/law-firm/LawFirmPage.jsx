import IndustryLanding from '../../../components/industry/IndustryLanding.jsx'
import hero from '../../../assets/images/industries/law-firm/hero.webp'
import founder from '../../../assets/images/industries/law-firm/founder.webp'
import svcInjury from '../../../assets/images/industries/law-firm/svc-injury.webp'
import svcFamilyLaw from '../../../assets/images/industries/law-firm/svc-family-law.webp'
import svcCriminal from '../../../assets/images/industries/law-firm/svc-criminal.webp'
import svcEstates from '../../../assets/images/industries/law-firm/svc-estates.webp'
import svcImmigration from '../../../assets/images/industries/law-firm/svc-immigration.webp'
import svcBankruptcy from '../../../assets/images/industries/law-firm/svc-bankruptcy.webp'
import differenceBad from '../../../assets/images/industries/law-firm/difference-bad.webp'
import differenceGood from '../../../assets/images/industries/law-firm/difference-good.webp'
import seasonSpring from '../../../assets/images/industries/law-firm/season-spring.webp'
import seasonSummer from '../../../assets/images/industries/law-firm/season-summer.webp'
import seasonFall from '../../../assets/images/industries/law-firm/season-fall.webp'
import seasonWinter from '../../../assets/images/industries/law-firm/season-winter.webp'
import anatomyPanel from '../../../assets/images/industries/law-firm/anatomy-panel.webp'
import anatomyPhone from '../../../assets/images/industries/law-firm/anatomy-phone.webp'
import townsMap from '../../../assets/images/industries/law-firm/towns-map.webp'
import step1 from '../../../assets/images/industries/law-firm/step-1.webp'
import step2 from '../../../assets/images/industries/law-firm/step-2.webp'
import step3 from '../../../assets/images/industries/law-firm/step-3.webp'
import step4 from '../../../assets/images/industries/law-firm/step-4.webp'
import auditBg from '../../../assets/images/industries/law-firm/audit-bg.webp'

const points = ['Free consult button on top', 'Hours and areas served shown', 'Clear fees before we start', 'Real reviews from your clients', 'Own page for Google to find']

const content = {
  slug: 'law-firm',
  name: 'Law firm',
  hero: {
    title: 'Law Firm Website Design & Local SEO That',
    accent: 'Brings in More Clients',
    body: 'We build fast attorney websites and lawyer marketing that help your firm rank on Google Maps, so more people call when they need a lawyer.',
    cta: 'Free website & SEO audit',
    ctaSecondary: 'See the year plan',
    chips: [
      { icon: 'chart', title: 'Free audit', text: 'See what to fix. No cost.' },
      { icon: 'tag', title: 'Fixed price', text: 'One price, in writing.' },
      { icon: 'clock', title: 'Fast reply', text: 'Within 1 business day.' },
    ],
    photo: hero,
    photoAlt: 'Professionals meeting around a table in a law office',
    searchTag: '“injury lawyer near me”',
    searchTagSub: 'On Google Maps',
    founderImage: founder,
    founderText: 'I review every law firm site myself.',
  },
  difference: {
    eyebrow: 'The difference',
    title: 'Most law firm websites lose the call.',
    accent: 'Here is why ours do not.',
    badTitle: 'With a typical',
    badSubtitle: 'Law firm website',
    bad: ['Phone number hidden in the footer', 'One page per practice area', 'A generic “Contact us” box', 'Not on Google Maps', 'Slow on a phone', 'Missed free consultations', 'No pages for your cities'],
    badImage: differenceBad, badAlt: 'Two people reviewing documents at a white table',
    goodTitle: 'With a PixelXero',
    goodSubtitle: 'Law firm website',
    good: ['Tap-to-call on every screen', 'A page per practice area', 'Free case review request form', 'Google profile set up', 'Fast, mobile-first design', 'Free consult bar on top', 'A page for every city'],
    goodImage: differenceGood, goodAlt: 'Colleagues discussing documents at an office desk',
    youllGet: 'You’ll get this:',
  },
  services: {
    eyebrow: 'Pages we build',
    title: 'A page for every',
    accent: 'service you sell.',
    text: 'Each practice area gets its own page, so Google can match it to what people search for.',
    liveLabel: 'Live',
    googleQuery: 'Google · injury lawyer near me',
    googleLine: '★★★★★ Open · Call today',
    newCall: { kicker: 'New consult', title: 'From the call button', cta: 'Call now' },
    serviceChip: 'Practice page',
    items: [
      { label: 'Injury', image: svcInjury, alt: 'Professionals meeting around a conference table', page: '/personal-injury', googleTitle: 'Injury Lawyer in Austin | Free Consult', progress: 0.2, points },
      { label: 'Family law', image: svcFamilyLaw, alt: 'A group of people discussing around a table', page: '/family-law', googleTitle: 'Injury Lawyer in Austin | Free Consult', progress: 0.36, points },
      { label: 'Criminal', image: svcCriminal, alt: 'Four men looking at documents on a table', page: '/criminal-defense', googleTitle: 'Injury Lawyer in Austin | Free Consult', progress: 0.52, points },
      { label: 'Estates', image: svcEstates, alt: 'Two people reviewing documents at a table', page: '/estate-planning', googleTitle: 'Injury Lawyer in Austin | Free Consult', progress: 0.68, points },
      { label: 'Immigration', image: svcImmigration, alt: 'Business people signing a contract at a table', page: '/immigration', googleTitle: 'Injury Lawyer in Austin | Free Consult', progress: 0.84, points },
      { label: 'Bankruptcy', image: svcBankruptcy, alt: 'Two professionals talking in a modern office', page: '/bankruptcy', googleTitle: 'Injury Lawyer in Austin | Free Consult', progress: 1, points },
    ],
  },
  seasons: {
    eyebrow: 'The legal year',
    title: 'Legal needs come in waves.',
    accent: 'Your website should too.',
    text: 'We change the message on your site with the season, so you always show what people are searching for.',
    onYourSite: 'On your site',
    items: [
      { range: 'Mar to May', icon: 'leaf', image: seasonSpring, alt: 'Professionals meeting in a modern office', title: 'New year. Book a free consult.', sub: 'New year season', tilt: 'rf-tilt-1' },
      { range: 'Dec to Feb', icon: 'snow', image: seasonWinter, alt: 'Two people reviewing documents at a table', title: 'Arrested this holiday? Call now.', sub: 'Holiday cases', tilt: 'rf-tilt-2' },
      { range: 'Jun to Aug', icon: 'sun', image: seasonSummer, alt: 'Colleagues discussing documents at a desk', title: 'Hurt in a crash? Call us.', sub: 'Summer travel', tilt: 'rf-tilt-3' },
      { range: 'Sep to Nov', icon: 'cloud', image: seasonFall, alt: 'People signing a contract at a table', title: 'Tax season? Plan your estate.', sub: 'Estate planning', tilt: 'rf-tilt-4' },
    ],
    footerTitle: 'Always showing what people search for',
    footerText: 'Four seasons. Four offers. One website that keeps up.',
  },
  anatomy: {
    eyebrow: 'Anatomy of the page',
    title: 'Six parts of a law firm site',
    accent: 'that get the call.',
    panelImage: anatomyPanel, panelAlt: 'Two professionals talking in a modern office',
    phone: {
      bar: 'Free consult · Call now',
      brand: 'Your Law Firm',
      callNow: 'Call now',
      heroImage: anatomyPhone, heroAlt: 'Professionals meeting around a conference table',
      heroText: 'Injured? Get a free case review.',
      heroCta: 'Request review',
      tiles: ['Injury', 'Family law', 'Criminal', 'Estates'],
      planText: 'Tell us what happened. We listen first.',
      planCta: 'Our cases',
      trust: ['Bar-licensed attorneys', 'Real Google reviews', 'Free first consult'],
      serveLabel: 'We serve:',
      towns: ['Austin', 'Round Rock', 'Cedar Park'],
      tapToCall: 'Tap to call',
    },
    callouts: [
      { n: 1, title: 'Free consult bar', text: 'Phone number and hours at the very top.', tag: 'Calls' },
      { n: 2, title: 'Tap-to-call button', text: 'On every screen, on every phone.', tag: 'Calls' },
      { n: 3, title: 'Practice tiles', text: 'Injury, family, criminal and estates in one tap.', tag: 'Calls' },
      { n: 4, title: 'Free case review offer', text: 'Turns one visit into a booked consult.', tag: 'Revenue' },
      { n: 5, title: 'Trust badges', text: 'Bar admissions, free consult and real reviews.', tag: 'Trust' },
      { n: 6, title: 'Cities you serve', text: 'Each one links to its own page.', tag: 'Local SEO' },
    ],
  },
  towns: {
    eyebrow: 'Local SEO',
    title: 'A page for every',
    accent: 'city you serve.',
    text: 'People search “injury lawyer in [city]”. We build a real page for each city, with its own words. No copy and paste.',
    mapImage: townsMap, mapAlt: 'Professionals meeting in a modern office',
    pins: [
      { label: 'Georgetown', pos: 'left-[18%] top-[13%]' },
      { label: 'Round Rock', pos: 'left-[58%] top-[25%]' },
      { label: 'Your Law Firm', pos: 'left-[46%] top-[44%]', you: true },
      { label: 'Cedar Park', pos: 'left-[10%] top-[45%]' },
      { label: 'Pflugerville', pos: 'left-[60%] top-[58%]' },
      { label: 'Bee Cave', pos: 'left-[14%] top-[70%]' },
    ],
    mapTitle: 'Your cities, on the map',
    mapText: 'Every city you serve gets its own page and shows up in local search.',
    googleQuery: 'Google Maps · injury lawyer near me',
    brand: 'Your Law Firm',
    brandStatus: 'Open · Free consult',
    other: 'Another Law Firm',
    otherRating: '4.2',
    cardOneTitle: 'Be the first call',
    cardOneText: 'We set up your Google profile so people in your area can find you.',
    pagesLabel: 'Pages',
    pagesCount: '4 services × 6 towns',
    pagesTitle: 'Own words for every city',
    urls: [
      ['/personal-injury/', 'austin'],
      ['/family-law/', 'round-rock'],
      ['/criminal-defense/', 'cedar-park'],
      ['/estate-planning/', 'georgetown'],
    ],
    urlsTitle: 'Real URLs',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Four steps.',
    accent: 'You stay on the job.',
    footer: 'About 2 hours of your time in total',
    items: [
      { day: 'Day 1 to 2', chip: { label: 'Audit ready', value: '3 things to fix', kind: 'dot' }, title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', image: step1, alt: 'Professionals meeting around a conference table' },
      { day: 'Day 3', chip: { label: 'Quote', value: 'Website from $599 · signed', kind: 'check' }, title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: step2, alt: 'Four men looking at documents on a table' },
      { day: 'Weeks 1 to 3', chip: { label: 'Progress', value: 'Pages built: 6 of 9', kind: 'bar', progress: 0.66 }, title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: step3, alt: 'Two professionals talking in a modern office' },
      { day: 'Week 4', chip: { label: 'Live', value: 'New call just now', kind: 'dot' }, title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: step4, alt: 'People signing a contract at a table' },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Simple pricing.',
    accent: 'No long contracts.',
    website: {
      name: 'Website',
      badge: 'Most popular',
      from: 'from',
      price: '$599',
      period: 'one-time',
      text: 'A custom website on your own domain. Domain and hosting free for the first year.',
      points: ['A page for every service and town', 'Custom, mobile-first design', 'All copywriting included', 'SEO set up from day one', 'Leads sent straight to your inbox'],
      cta: 'Get my website',
    },
    growth: {
      name: 'Growth Plan',
      badge: 'Optional',
      price: '$199',
      period: '/ month',
      text: 'Everything that brings in more calls, once your site is live. First month free with a new website.',
      points: ['Google Business Profile and reviews', 'Local SEO in every town you serve', 'AI search optimization', 'Landing pages when you need them', 'Care, backups and a monthly report'],
      cta: 'Start growing',
    },
    notes: ['You own your website', 'No setup fees', 'Stop the monthly plan anytime'],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions owners',
    accent: 'ask us.',
    text: 'Straight answers, no jargon.',
    stillTitle: 'Still have a question?',
    stillText: 'Talk to the team, not a sales rep.',
    whatsApp: 'WhatsApp us',
    email: 'Email us',
    items: [
      { question: 'How much does a personal injury website cost?', answer: 'Websites start at $599, one-time, with the domain and hosting free for the first year. You get one fixed price in writing before we start.' },
      { question: 'How long does it take?', answer: 'Most sites go live within about four weeks. We check your site in the first two days, send a fixed price on day three, build over one to three weeks, then launch.' },
      { question: 'Do I own my website?', answer: 'Yes. You own the website and the domain, registered in your name. Nothing is locked to us, so you can take everything with you if you ever leave.' },
      { question: 'Will attorney SEO put my firm on Google Maps?', answer: 'We set up your Google Business Profile and local SEO from the start, which is how clients in your cities find you. No one can promise a top spot, but most local sites start appearing in local searches within a few months.' },
      { question: 'Can the site handle urgent calls after hours?', answer: 'The free consult bar sits at the top of every page, with a tap-to-call button on phones, so people with urgent problems can reach you quickly.' },
      { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for your website and it is yours. The monthly Growth Plan is optional, and you can stop it anytime.' },
    ],
  },
  audit: {
    eyebrow: 'Free website & SEO audit',
    title: 'Let us look at your website.',
    accent: 'It is free.',
    text: 'Tell us about your law firm. We check your website, your Google listing and your competitors. Then we show you what to fix.',
    backgroundImage: auditBg, bgAlt: 'Professionals meeting in a modern office',
    contacts: {
      emailLabel: 'Email us',
      email: 'mubashir6332@gmail.com',
      whatsAppLabel: 'WhatsApp',
      whatsApp: '+92 329 7536841',
      officeLabel: 'Our office',
      office: '1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA',
    },
    founderLine: 'Mubashir reads every request',
    formTitle: 'Get your free audit',
    free: '100% free',
    formSub: 'Takes 60 seconds. We reply in 1 business day.',
    fields: { name: 'Your name', business: 'Business name', website: 'Website', phone: 'Phone / WhatsApp', email: 'Email', need: 'What do you need?', details: 'Anything else? (optional)' },
    placeholders: {
      name: 'John Carter',
      business: 'Hale & Turner Law',
      website: 'haleturnerlaw.com',
      phone: '+92 329 7536841',
      email: 'jane@haleturnerlaw.com',
      need: 'A new website and more clients',
      details: 'Tell us about your services and the towns you cover',
    },
    submit: 'Send my free audit request',
    trust: ['Reply in 1 business day', 'Your info stays private'],
    thanks: 'Thanks. We reply within 1 business day.',
  },
  finalCta: {
    title: 'Ready to be the business customers call first?',
    cta: 'Free website & SEO audit',
  },
}

export default function LawFirmPage() {
  return <IndustryLanding content={content} />
}
