import IndustryLanding from '../../../components/industry/IndustryLanding.jsx'
import hero from '../../../assets/images/industries/dentists/hero.webp'
import founder from '../../../assets/images/industries/dentists/founder.webp'
import svcCleanings from '../../../assets/images/industries/dentists/svc-cleanings.webp'
import svcImplants from '../../../assets/images/industries/dentists/svc-implants.webp'
import svcInvisalign from '../../../assets/images/industries/dentists/svc-invisalign.webp'
import svcEmergency from '../../../assets/images/industries/dentists/svc-emergency.webp'
import svcCosmetic from '../../../assets/images/industries/dentists/svc-cosmetic.webp'
import svcFillings from '../../../assets/images/industries/dentists/svc-fillings.webp'
import differenceBad from '../../../assets/images/industries/dentists/difference-bad.webp'
import differenceGood from '../../../assets/images/industries/dentists/difference-good.webp'
import seasonSpring from '../../../assets/images/industries/dentists/season-spring.webp'
import seasonSummer from '../../../assets/images/industries/dentists/season-summer.webp'
import seasonFall from '../../../assets/images/industries/dentists/season-fall.webp'
import seasonWinter from '../../../assets/images/industries/dentists/season-winter.webp'
import anatomyPanel from '../../../assets/images/industries/dentists/anatomy-panel.webp'
import anatomyPhone from '../../../assets/images/industries/dentists/anatomy-phone.webp'
import townsMap from '../../../assets/images/industries/dentists/towns-map.webp'
import step1 from '../../../assets/images/industries/dentists/step-1.webp'
import step2 from '../../../assets/images/industries/dentists/step-2.webp'
import step3 from '../../../assets/images/industries/dentists/step-3.webp'
import step4 from '../../../assets/images/industries/dentists/step-4.webp'
import auditBg from '../../../assets/images/industries/dentists/audit-bg.webp'

const points = ['Emergency dentist button on top', 'Hours and service area shown', 'Clear fees before we start', 'Real reviews from your patients', 'Own page for Google to find']

const content = {
  slug: 'dentists',
  name: 'Dentists',
  hero: {
    title: 'Dental Website Design & Local SEO That',
    accent: 'Fills Your Schedule',
    body: 'We build fast new patient websites for dental practices and rank them on Google Maps, so more people book when they need a dentist.',
    cta: 'Free website & SEO audit',
    ctaSecondary: 'See the year plan',
    chips: [
      { icon: 'chart', title: 'Free audit', text: 'See what to fix. No cost.' },
      { icon: 'tag', title: 'Fixed price', text: 'One price, in writing.' },
      { icon: 'clock', title: 'Fast reply', text: 'Within 1 business day.' },
    ],
    photo: hero,
    photoAlt: 'A dentist talking with a patient in a modern dental office',
    searchTag: '“dentist near me”',
    searchTagSub: 'Top of Google Maps',
    founderImage: founder,
    founderText: 'I review every dental site myself.',
  },
  difference: {
    eyebrow: 'The difference',
    title: 'Most dental websites lose the booking.',
    accent: 'Here is why ours do not.',
    badTitle: 'With a typical',
    badSubtitle: 'Dental website',
    bad: ['Phone number hidden in the footer', 'One page for every service', 'A generic “Contact us” box', 'Not on Google Maps', 'Slow on a phone', 'No online booking', 'No pages for your towns'],
    badImage: differenceBad, badAlt: 'A dental treatment room with chairs and equipment',
    goodTitle: 'With a PixelXero',
    goodSubtitle: 'Dental website',
    good: ['Tap-to-call on every screen', 'A page for each service', 'Book online with a time slot', 'Google profile set up', 'Fast, mobile-first design', 'Emergency bar on top', 'A page for every town'],
    goodImage: differenceGood, goodAlt: 'A bright dental office with an orange treatment chair',
    youllGet: 'You’ll get this:',
  },
  services: {
    eyebrow: 'Pages we build',
    title: 'A page for every',
    accent: 'service you sell.',
    text: 'Each service gets its own page, so Google can match it to what people search.',
    liveLabel: 'Live',
    googleQuery: 'Google · dentist near me',
    googleLine: 'Open now · Book',
    newCall: { kicker: 'New patient', title: 'From the booking button', cta: 'Call now' },
    serviceChip: 'Service page',
    items: [
      { label: 'Cleanings', image: svcCleanings, alt: 'A dentist examining a patient during a routine cleaning', page: '/cleanings', googleTitle: 'Dentist in Austin | New Patients Welcome', progress: 0.2, points },
      { label: 'Implants', image: svcImplants, alt: 'A dentist working on a patient in a dental chair', page: '/implants', googleTitle: 'Dentist in Austin | New Patients Welcome', progress: 0.36, points },
      { label: 'Invisalign', image: svcInvisalign, alt: 'A modern dental office with a monitor and treatment chair', page: '/invisalign', googleTitle: 'Dentist in Austin | New Patients Welcome', progress: 0.52, points },
      { label: 'Emergency', image: svcEmergency, alt: 'A dentist with a patient in an examination chair', page: '/emergency-dentist', googleTitle: 'Dentist in Austin | New Patients Welcome', progress: 0.68, points },
      { label: 'Cosmetic', image: svcCosmetic, alt: 'Two dentists in protective gear treating a patient', page: '/cosmetic-dentistry', googleTitle: 'Dentist in Austin | New Patients Welcome', progress: 0.84, points },
      { label: 'Fillings', image: svcFillings, alt: 'A dental clinic treatment room with an orange chair', page: '/fillings', googleTitle: 'Dentist in Austin | New Patients Welcome', progress: 1, points },
    ],
  },
  seasons: {
    eyebrow: 'The dental year',
    title: 'Dental visits come in waves.',
    accent: 'Your website should too.',
    text: 'We change the offer on your site with the season, so you always show what people are searching for.',
    onYourSite: 'On your site',
    items: [
      { range: 'Mar to May', icon: 'leaf', image: seasonSpring, alt: 'A dental treatment room with soft light', title: 'Back-to-school checkup. Book now.', sub: 'Back-to-school', tilt: 'rf-tilt-1' },
      { range: 'Jun to Aug', icon: 'sun', image: seasonSummer, alt: 'A bright dental clinic with an orange chair', title: 'Use your benefits by Dec 31.', sub: 'Year-end benefits', tilt: 'rf-tilt-2' },
      { range: 'Sep to Nov', icon: 'cloud', image: seasonFall, alt: 'A dental office with a monitor and chair', title: 'Summer whitening? Book a visit.', sub: 'Summer whitening', tilt: 'rf-tilt-3' },
      { range: 'Dec to Feb', icon: 'snow', image: seasonWinter, alt: 'A dentist in a clinic checking a patient', title: 'Toothache? Book an urgent visit.', sub: 'Emergency visits', tilt: 'rf-tilt-4' },
    ],
    footerTitle: 'Always showing what people search for',
    footerText: 'Four seasons. Four offers. One website that keeps up.',
  },
  anatomy: {
    eyebrow: 'Anatomy of the page',
    title: 'Six parts of a dental site',
    accent: 'that get new patients.',
    panelImage: anatomyPanel, panelAlt: 'A dentist talking with a patient in a dental office',
    phone: {
      bar: 'Emergency dentist · Call now',
      brand: 'Your Dental Office',
      callNow: 'Call now',
      heroImage: anatomyPhone, heroAlt: 'A dentist examining a patient',
      heroText: 'Tooth pain? Request an urgent visit.',
      heroCta: 'Book appointment',
      tiles: ['Cleanings', 'Implants', 'Invisalign', 'Emergency'],
      planText: 'Membership plan. Save on cleanings.',
      planCta: 'See plans',
      trust: ['Licensed dentists', 'Real Google reviews', 'Insurance accepted'],
      serveLabel: 'We serve:',
      towns: ['Austin', 'Round Rock', 'Cedar Park'],
      tapToCall: 'Tap to call',
    },
    callouts: [
      { n: 1, title: 'Emergency bar', text: 'Phone number and hours at the very top.', tag: 'Calls' },
      { n: 2, title: 'Tap-to-call button', text: 'On every screen, on every phone.', tag: 'Calls' },
      { n: 3, title: 'Service tiles', text: 'Implants, Invisalign, cleanings and more in one tap.', tag: 'Calls' },
      { n: 4, title: 'Membership plan offer', text: 'Turns one-time visits into regular patients.', tag: 'Revenue' },
      { n: 5, title: 'Trust badges', text: 'Credentials, insurance accepted and real reviews.', tag: 'Trust' },
      { n: 6, title: 'Towns you serve', text: 'Each one links to its own page.', tag: 'Local SEO' },
    ],
  },
  towns: {
    eyebrow: 'Local SEO',
    title: 'A page for every',
    accent: 'town you serve.',
    text: 'People search “dentist in [town]”. We build a real page for each town, with its own words. No copy and paste.',
    mapImage: townsMap, mapAlt: 'A dental treatment room',
    pins: [
      { label: 'Georgetown', pos: 'left-[18%] top-[13%]' },
      { label: 'Round Rock', pos: 'left-[58%] top-[25%]' },
      { label: 'Your Dental Office', pos: 'left-[46%] top-[44%]', you: true },
      { label: 'Cedar Park', pos: 'left-[10%] top-[45%]' },
      { label: 'Pflugerville', pos: 'left-[60%] top-[58%]' },
      { label: 'Bee Cave', pos: 'left-[14%] top-[70%]' },
    ],
    mapTitle: 'Your towns, on the map',
    mapText: 'Every town you serve gets its own page and shows up in local search.',
    googleQuery: 'Google Maps · dentist near me',
    brand: 'Your Dental Office',
    brandStatus: 'Open now · Book',
    other: 'Another Dental Office',
    otherRating: '4.2',
    cardOneTitle: 'Be the first to book',
    cardOneText: 'We set up your Google profile so you show up near the top.',
    pagesLabel: 'Pages',
    pagesCount: '4 services × 6 towns',
    pagesTitle: 'Own words for every town',
    urls: [
      ['/dental-implants/', 'austin'],
      ['/invisalign/', 'round-rock'],
      ['/cleanings/', 'cedar-park'],
      ['/emergency-dentist/', 'georgetown'],
    ],
    urlsTitle: 'Real URLs',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Four steps.',
    accent: 'You stay on the job.',
    footer: 'About 2 hours of your time in total',
    items: [
      { day: 'Day 1 to 2', chip: { label: 'Audit ready', value: '3 things to fix', kind: 'dot' }, title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', image: step1, alt: 'A dentist examining a patient' },
      { day: 'Day 3', chip: { label: 'Quote', value: 'Website from $599 · signed', kind: 'check' }, title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: step2, alt: 'Two dentists treating a patient' },
      { day: 'Weeks 1 to 3', chip: { label: 'Progress', value: 'Pages built: 6 of 9', kind: 'bar', progress: 0.66 }, title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: step3, alt: 'A dentist working on a patient' },
      { day: 'Week 4', chip: { label: 'Live', value: 'New call just now', kind: 'dot' }, title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: step4, alt: 'A dentist talking with a patient' },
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
      { question: 'How much does a dental website cost?', answer: 'Websites start at $599, one-time, with the domain and hosting free for the first year. You get one fixed price in writing before we start.' },
      { question: 'How long does it take?', answer: 'Most sites go live within about four weeks. We check your site in the first two days, send a fixed price on day three, build over one to three weeks, then launch.' },
      { question: 'Do I own my website?', answer: 'Yes. You own the website and the domain, registered in your name. Nothing is locked to us, so you can take everything with you if you ever leave.' },
      { question: 'Will my dental practice show up on Google Maps?', answer: 'We set up your Google Business Profile and local SEO from the start, which is how patients in your towns find you. No one can promise a top spot, but most local sites start appearing in local searches within a few months.' },
      { question: 'Can the site take emergency and new patient bookings?', answer: 'Yes. The emergency bar sits at the top of every page, with a tap-to-call button on phones. Booking pages are built to answer urgent and new patient searches fast.' },
      { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for your website and it is yours. The monthly Growth Plan is optional, and you can stop it anytime.' },
    ],
  },
  audit: {
    eyebrow: 'Free website & SEO audit',
    title: 'Let us look at your website.',
    accent: 'It is free.',
    text: 'Tell us about your dental practice. We check your website, your Google listing and your competitors. Then we show you what to fix.',
    backgroundImage: auditBg, bgAlt: 'A bright dental clinic with an orange chair',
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
      business: 'Harbor Oak Dental',
      website: 'harboroakdental.com',
      phone: '+92 329 7536841',
      email: 'john@harboroakdental.com',
      need: 'A new website and more new patients',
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

export default function DentistsPage() {
  return <IndustryLanding content={content} />
}
