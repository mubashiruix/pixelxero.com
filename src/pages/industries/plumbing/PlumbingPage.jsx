import IndustryLanding from '../../../components/industry/IndustryLanding.jsx'
import hero from '../../../assets/images/industries/plumbing/hero.webp'
import founder from '../../../assets/images/industries/plumbing/founder.webp'
import svcDrainClean from '../../../assets/images/industries/plumbing/svc-drain-clean.webp'
import svcHeaters from '../../../assets/images/industries/plumbing/svc-heaters.webp'
import svcRepiping from '../../../assets/images/industries/plumbing/svc-repiping.webp'
import svcLeaks from '../../../assets/images/industries/plumbing/svc-leaks.webp'
import svcSewer from '../../../assets/images/industries/plumbing/svc-sewer.webp'
import svcEmergency from '../../../assets/images/industries/plumbing/svc-emergency.webp'
import differenceBad from '../../../assets/images/industries/plumbing/difference-bad.webp'
import differenceGood from '../../../assets/images/industries/plumbing/difference-good.webp'
import seasonSpring from '../../../assets/images/industries/plumbing/season-spring.webp'
import seasonSummer from '../../../assets/images/industries/plumbing/season-summer.webp'
import seasonFall from '../../../assets/images/industries/plumbing/season-fall.webp'
import seasonWinter from '../../../assets/images/industries/plumbing/season-winter.webp'
import anatomyPanel from '../../../assets/images/industries/plumbing/anatomy-panel.webp'
import anatomyPhone from '../../../assets/images/industries/plumbing/anatomy-phone.webp'
import townsMap from '../../../assets/images/industries/plumbing/towns-map.webp'
import step1 from '../../../assets/images/industries/plumbing/step-1.webp'
import step2 from '../../../assets/images/industries/plumbing/step-2.webp'
import step3 from '../../../assets/images/industries/plumbing/step-3.webp'
import step4 from '../../../assets/images/industries/plumbing/step-4.webp'
import auditBg from '../../../assets/images/industries/plumbing/audit-bg.webp'

const points = ['Emergency call button on top', 'Hours and service area shown', 'Clear price before we start', 'Real reviews from your customers', 'Own page for Google to find']

const content = {
  slug: 'plumbing',
  name: 'Plumbing',
  hero: {
    title: 'Plumber Website Design & Local SEO That',
    accent: 'Fills Your Schedule',
    body: 'We build fast plumber websites and plumbing SEO that get you found on Google Maps, so more homeowners call when a pipe bursts or a drain backs up.',
    cta: 'Free website & SEO audit',
    ctaSecondary: 'See the year plan',
    chips: [
      { icon: 'chart', title: 'Free audit', text: 'See what to fix. No cost.' },
      { icon: 'tag', title: 'Fixed price', text: 'One price, in writing.' },
      { icon: 'clock', title: 'Fast reply', text: 'Within 1 business day.' },
    ],
    photo: hero,
    photoAlt: 'A plumber working under a sink with a wrench',
    searchTag: '“drain cleaning near me”',
    searchTagSub: 'Shown on Google Maps',
    founderImage: founder,
    founderText: 'I review every plumbing site myself.',
  },
  difference: {
    eyebrow: 'The difference',
    title: 'Most plumber websites lose the call.',
    accent: 'Here is why ours do not.',
    badTitle: 'With a typical',
    badSubtitle: 'Plumbing website',
    bad: ['Phone number hidden in the footer', 'One page for every service', 'A generic “Contact us” box', 'Not on Google Maps', 'Slow on a phone', 'Missed emergency calls', 'No pages for your towns'],
    badImage: differenceBad, badAlt: 'Pipes and a meter on a wall',
    goodTitle: 'With a PixelXero',
    goodSubtitle: 'Plumbing website',
    good: ['Tap-to-call on every screen', 'A page for each service', 'Service request with a time slot', 'Google profile set up', 'Fast, mobile-first design', 'Emergency bar on top', 'A page for every town'],
    goodImage: differenceGood, goodAlt: 'A plumber repairing pipes under a sink',
    youllGet: 'You’ll get this:',
  },
  services: {
    eyebrow: 'Pages we build',
    title: 'A page for every',
    accent: 'service you sell.',
    text: 'Each service gets its own page, so Google can match it to what people search.',
    liveLabel: 'Live',
    googleQuery: 'Google · drain cleaning near me',
    googleLine: '★★★★★ Open now · 24/7',
    newCall: { kicker: 'New call', title: 'From the call button', cta: 'Call now' },
    serviceChip: 'Service page',
    items: [
      { label: 'Drain clean', image: svcDrainClean, alt: 'A plumber working on a pipe inside a cabinet', page: '/drain-cleaning', googleTitle: 'Drain Cleaning in Austin | Same-Day Service', progress: 0.2, points },
      { label: 'Heaters', image: svcHeaters, alt: 'Wrenches and tools on a pegboard wall', page: '/water-heaters', googleTitle: 'Drain Cleaning in Austin | Same-Day Service', progress: 0.36, points },
      { label: 'Repiping', image: svcRepiping, alt: 'Water pipes and a meter on a wall', page: '/repiping', googleTitle: 'Drain Cleaning in Austin | Same-Day Service', progress: 0.52, points },
      { label: 'Leaks', image: svcLeaks, alt: 'Water dripping from a brass pipe', page: '/leak-repair', googleTitle: 'Drain Cleaning in Austin | Same-Day Service', progress: 0.68, points },
      { label: 'Sewer', image: svcSewer, alt: 'A plumber working on a toilet', page: '/sewer-line', googleTitle: 'Drain Cleaning in Austin | Same-Day Service', progress: 0.84, points },
      { label: 'Emergency', image: svcEmergency, alt: 'A water faucet attached to a wall', page: '/emergency-plumbing', googleTitle: 'Drain Cleaning in Austin | Same-Day Service', progress: 1, points },
    ],
  },
  seasons: {
    eyebrow: 'The plumbing year',
    title: 'Plumbing calls come in waves.',
    accent: 'Your website should too.',
    text: 'We change the offer on your site with the season, so you always show what people are searching for.',
    onYourSite: 'On your site',
    items: [
      { range: 'Mar to May', icon: 'leaf', image: seasonSpring, alt: 'A plumber working under a sink', title: 'Spring sump check. Book online.', sub: 'Spring check-up', tilt: 'rf-tilt-1' },
      { range: 'Dec to Feb', icon: 'snow', image: seasonWinter, alt: 'Water dripping from a brass pipe', title: 'Frozen pipes? We are on the way.', sub: 'Frozen calls', tilt: 'rf-tilt-2' },
      { range: 'Jun to Aug', icon: 'sun', image: seasonSummer, alt: 'Water pipes and a meter on a wall', title: 'Summer sewer line check.', sub: 'Sewer season', tilt: 'rf-tilt-3' },
      { range: 'Sep to Nov', icon: 'cloud', image: seasonFall, alt: 'Wrenches and tools on a pegboard wall', title: 'Water heater check before winter.', sub: 'Water heater checks', tilt: 'rf-tilt-4' },
    ],
    footerTitle: 'Always showing what people search for',
    footerText: 'Four seasons. Four offers. One website that keeps up.',
  },
  anatomy: {
    eyebrow: 'Anatomy of the page',
    title: 'Six parts of a plumbing site',
    accent: 'that get the call.',
    panelImage: anatomyPanel, panelAlt: 'Water pipes and a meter on a wall',
    phone: {
      bar: '24/7 emergency · Call now',
      brand: 'Your Plumbers',
      callNow: 'Call now',
      heroImage: anatomyPhone, heroAlt: 'A plumber repairing pipes under a sink',
      heroText: 'Pipe leaking? We are on the way.',
      heroCta: 'Request service',
      tiles: ['Drain clean', 'Heaters', 'Repiping', 'Leaks'],
      planText: 'Yearly drain and pipe plan. Save on repairs.',
      planCta: 'See plans',
      trust: ['Licensed & insured', 'Real Google reviews', 'Brands we install'],
      serveLabel: 'We serve:',
      towns: ['Austin', 'Round Rock', 'Cedar Park'],
      tapToCall: 'Tap to call',
    },
    callouts: [
      { n: 1, title: 'Emergency bar', text: 'Phone number and hours at the very top.', tag: 'Calls' },
      { n: 2, title: 'Tap-to-call button', text: 'On every screen, on every phone.', tag: 'Calls' },
      { n: 3, title: 'Service tiles', text: 'Drains, water heaters, leaks and repiping in one tap.', tag: 'Calls' },
      { n: 4, title: 'Maintenance plan offer', text: 'Turns one-time jobs into repeat customers.', tag: 'Revenue' },
      { n: 5, title: 'Trust badges', text: 'Licenses, brands you install and real reviews.', tag: 'Trust' },
      { n: 6, title: 'Towns you serve', text: 'Each one links to its own page.', tag: 'Local SEO' },
    ],
  },
  towns: {
    eyebrow: 'Local SEO',
    title: 'A page for every',
    accent: 'town you serve.',
    text: 'People search “plumber near [town]”. We build a real page for each town, with its own words. No copy and paste.',
    mapImage: townsMap, mapAlt: 'A water faucet attached to a wall',
    pins: [
      { label: 'Georgetown', pos: 'left-[18%] top-[13%]' },
      { label: 'Round Rock', pos: 'left-[58%] top-[25%]' },
      { label: 'Your Plumbers', pos: 'left-[46%] top-[44%]', you: true },
      { label: 'Cedar Park', pos: 'left-[10%] top-[45%]' },
      { label: 'Pflugerville', pos: 'left-[60%] top-[58%]' },
      { label: 'Bee Cave', pos: 'left-[14%] top-[70%]' },
    ],
    mapTitle: 'Your towns, on the map',
    mapText: 'Every town you serve gets its own page and shows up in local search.',
    googleQuery: 'Google Maps · drain cleaning near me',
    brand: 'Your Plumbers',
    brandStatus: 'Open now · 24/7',
    other: 'Another Plumber',
    otherRating: '4.2',
    cardOneTitle: 'Be the first call',
    cardOneText: 'We set up your Google profile so you show up in local results.',
    pagesLabel: 'Pages',
    pagesCount: '4 services × 6 towns',
    pagesTitle: 'Own words for every town',
    urls: [
      ['/drain-cleaning/', 'austin'],
      ['/drain-cleaning/', 'round-rock'],
      ['/water-heaters/', 'cedar-park'],
      ['/repiping/', 'georgetown'],
    ],
    urlsTitle: 'Real URLs',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Four steps.',
    accent: 'You stay on the job.',
    footer: 'About 2 hours of your time in total',
    items: [
      { day: 'Day 1 to 2', chip: { label: 'Audit ready', value: '3 things to fix', kind: 'dot' }, title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', image: step1, alt: 'A plumber working on a toilet' },
      { day: 'Day 3', chip: { label: 'Quote', value: 'Website from $599 · signed', kind: 'check' }, title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: step2, alt: 'A plumber working on a pipe inside a cabinet' },
      { day: 'Weeks 1 to 3', chip: { label: 'Progress', value: 'Pages built: 6 of 9', kind: 'bar', progress: 0.66 }, title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: step3, alt: 'Wrenches and tools on a pegboard wall' },
      { day: 'Week 4', chip: { label: 'Live', value: 'New call just now', kind: 'dot' }, title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: step4, alt: 'A plumber working under a sink' },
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
      { question: 'How much does plumber website design cost?', answer: 'Websites start at $599, one-time, with the domain and hosting free for the first year. You get one fixed price in writing before we start.' },
      { question: 'How long does it take?', answer: 'Most sites go live within about four weeks. We check your site in the first two days, send a fixed price on day three, build over one to three weeks, then launch.' },
      { question: 'Do I own my website?', answer: 'Yes. You own the website and the domain, registered in your name. Nothing is locked to us, so you can take everything with you if you ever leave.' },
      { question: 'Will my plumbing company show up on Google Maps?', answer: 'We set up your Google Business Profile and local SEO from the start, which is how homeowners in your towns find you. No one can promise a top spot, but most local sites start appearing in local searches within a few months.' },
      { question: 'Can an emergency plumber website take urgent calls?', answer: 'Yes. The emergency bar sits at the top of every page, with a tap-to-call button on phones, so a homeowner with a burst pipe can reach you in one tap.' },
      { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for your website and it is yours. The monthly Growth Plan is optional, and you can stop it anytime.' },
    ],
  },
  audit: {
    eyebrow: 'Free website & SEO audit',
    title: 'Let us look at your website.',
    accent: 'It is free.',
    text: 'Tell us about your plumbing business. We check your website, your Google listing and your competitors. Then we show you what to fix.',
    backgroundImage: auditBg, bgAlt: 'A plumber repairing pipes under a sink',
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
      business: 'Carter Plumbing Co.',
      website: 'carterplumbing.com',
      phone: '+92 329 7536841',
      email: 'john@carterplumbing.com',
      need: 'A new website and more calls',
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

export default function PlumbingPage() {
  return <IndustryLanding content={content} />
}
