import IndustryLanding from '../../../components/industry/IndustryLanding.jsx'
import hero from '../../../assets/images/industries/construction/hero-estimating.svg'
import founder from '../../../assets/images/industries/construction/founder.webp'
import svcCommercial from '../../../assets/images/industries/construction/svc-commercial.svg'
import svcNewBuilds from '../../../assets/images/industries/construction/svc-new-builds.webp'
import svcConcrete from '../../../assets/images/industries/construction/svc-concrete.webp'
import svcFraming from '../../../assets/images/industries/construction/svc-framing.webp'
import svcBuildOuts from '../../../assets/images/industries/construction/svc-build-outs.webp'
import svcManagement from '../../../assets/images/industries/construction/svc-management.webp'
import differenceBad from '../../../assets/images/industries/construction/hero-estimating.svg'
import differenceGood from '../../../assets/images/industries/construction/difference-house.svg'
import seasonSpring from '../../../assets/images/industries/construction/season-spring.webp'
import seasonSummer from '../../../assets/images/industries/construction/season-summer.webp'
import seasonFall from '../../../assets/images/industries/construction/season-fall.webp'
import seasonWinter from '../../../assets/images/industries/construction/season-winter.webp'
import anatomyPanel from '../../../assets/images/industries/construction/svc-commercial.svg'
import anatomyPhone from '../../../assets/images/industries/construction/anatomy-phone.webp'
import townsMap from '../../../assets/images/industries/construction/towns-map.webp'
import step1 from '../../../assets/images/industries/construction/step-1.webp'
import step2 from '../../../assets/images/industries/construction/step-2.webp'
import step3 from '../../../assets/images/industries/construction/step-3.webp'
import step4 from '../../../assets/images/industries/construction/step-4.webp'
import auditBg from '../../../assets/images/industries/construction/audit-bg.webp'

const points = ['Request-a-bid button on top', 'Hours and service area shown', 'Clear scope before we start', 'Real reviews from your clients', 'Own page for Google to find']

const content = {
  slug: 'construction',
  name: 'Construction',
  hero: {
    title: 'Construction Website Design & Local SEO That',
    accent: 'Wins More Bids',
    body: 'We build fast websites for general contractors and construction companies and rank them on Google Maps, so more property owners call you for a bid.',
    cta: 'Free website & SEO audit',
    ctaSecondary: 'See the year plan',
    chips: [
      { icon: 'chart', title: 'Free audit', text: 'See what to fix. No cost.' },
      { icon: 'tag', title: 'Fixed price', text: 'One price, in writing.' },
      { icon: 'clock', title: 'Fast reply', text: 'Within 1 business day.' },
    ],
    photo: hero,
    photoAlt: 'A construction estimating website that wins bids and protects the bottom line',
    searchTag: '“general contractor near me”',
    searchTagSub: 'Top of Google Maps',
    founderImage: founder,
    founderText: 'I review every construction site myself.',
  },
  difference: {
    eyebrow: 'The difference',
    title: 'Most contractor websites lose the bid.',
    accent: 'Here is why ours do not.',
    badTitle: 'With a typical',
    badSubtitle: 'Contractor website',
    bad: ['Phone number hidden in the footer', 'One page for every trade', 'A generic “Contact us” box', 'Not on Google Maps', 'Slow on a phone', 'Missed bid requests', 'No pages for your towns'],
    badImage: differenceBad, badAlt: 'A construction estimating website with a quote form',
    goodTitle: 'With a PixelXero',
    goodSubtitle: 'Construction website',
    good: ['Tap-to-call on every screen', 'A page for each trade', 'Bid request with a site visit slot', 'Google profile set up', 'Fast, mobile-first design', 'Request-a-bid bar on top', 'A page for every town'],
    goodImage: differenceGood, goodAlt: 'A finished suburban house with a green lawn',
    youllGet: 'You’ll get this:',
  },
  services: {
    eyebrow: 'Pages we build',
    title: 'A page for every',
    accent: 'service you sell.',
    text: 'Each trade gets its own page, so Google can match it to what people search.',
    liveLabel: 'Live',
    stageImage: hero,
    stageAlt: 'A construction estimating website that wins bids and protects the bottom line',
    stageBlurred: true,
    overlayWide: true,
    googleWrap: true,
    googleQuery: 'Google · general contractor near me',
    googleLine: 'Open now · Mon-Fri',
    newCall: { kicker: 'New bid', title: 'From the bid button', cta: 'Call now', wide: true, phoneIcon: true },
    serviceChip: 'Service page',
    items: [
      { label: 'Commercial', image: svcCommercial, thumb: svcCommercial, alt: 'A construction worker inspecting rebar on a commercial site', page: '/concrete-work', pageLabel: '/concrete-work page', googleTitle: 'Commercial Builder in Austin | Request a Bid', progress: 1, points },
      { label: 'New builds', image: svcNewBuilds, thumb: svcNewBuilds, alt: 'A building under construction', page: '/new-builds', pageLabel: '/new-builds page', googleTitle: 'Commercial Builder in Austin | Request a Bid', progress: 0.36, points },
      { label: 'Concrete', image: svcConcrete, thumb: svcConcrete, alt: 'A worker shoveling concrete on a job site', page: '/concrete-work', pageLabel: '/concrete-work page', googleTitle: 'Commercial Builder in Austin | Request a Bid', progress: 0.52, points },
      { label: 'Framing', image: svcFraming, thumb: svcFraming, alt: 'A carpenter framing a wooden structure', page: '/framing', pageLabel: '/framing page', googleTitle: 'Commercial Builder in Austin | Request a Bid', progress: 0.68, points },
      { label: 'Build-outs', image: svcBuildOuts, thumb: svcBuildOuts, alt: 'A worker installing ceiling components from a lift', page: '/build-outs', pageLabel: '/build-outs page', googleTitle: 'Commercial Builder in Austin | Request a Bid', progress: 0.84, points },
      { label: 'Management', image: svcManagement, thumb: svcManagement, alt: 'Two workers reviewing plans on a tablet', page: '/project-management', pageLabel: '/project-management page', googleTitle: 'Commercial Builder in Austin | Request a Bid', progress: 1, points },
    ],
  },
  seasons: {
    eyebrow: 'The construction year',
    title: 'Construction work comes in waves.',
    accent: 'Your website should too.',
    text: 'We change the offer on your site with the build season, so you always show what people are searching for.',
    onYourSite: 'On your site',
    items: [
      { range: 'Mar to May', icon: 'leaf', image: seasonSpring, alt: 'A worker on a metal grate at a job site', title: 'Bids for spring jobs. Request one now.', sub: 'Bid season', tilt: 'rf-tilt-1' },
      { range: 'Jun to Aug', icon: 'sun', image: seasonSummer, alt: 'A worker shoveling concrete', title: 'Breaking ground? Bid today.', sub: 'Spring starts', tilt: 'rf-tilt-2' },
      { range: 'Sep to Nov', icon: 'cloud', image: seasonFall, alt: 'A worker in a reflective vest on a walkway', title: 'Peak build season. Book crews.', sub: 'Build peak', tilt: 'rf-tilt-3' },
      { range: 'Dec to Feb', icon: 'snow', image: seasonWinter, alt: 'A building under construction', title: 'Finish before winter. Book now.', sub: 'Close-outs', tilt: 'rf-tilt-4' },
    ],
    footerTitle: 'Always showing what people search for',
    footerText: 'Four seasons. Four offers. One website that keeps up.',
  },
  anatomy: {
    eyebrow: 'Anatomy of the page',
    title: 'Six parts of a contractor site',
    accent: 'that win the bid.',
    panelImage: anatomyPanel, panelAlt: 'A construction worker inspecting rebar',
    phone: {
      bar: 'Request a bid · Call now',
      brand: 'Your Build Co.',
      callNow: 'Call now',
      heroImage: anatomyPhone, heroAlt: 'Two workers reviewing plans on a tablet',
      heroText: 'Planning a build? Request a bid.',
      heroCta: 'Request a bid',
      tiles: ['Commercial', 'New builds', 'Concrete', 'Framing'],
      planText: 'See recent projects. Photos and scope.',
      planCta: 'View projects',
      trust: ['Licensed & insured', 'Real Google reviews', 'Project photos'],
      serveLabel: 'We serve:',
      towns: ['Austin', 'Round Rock', 'Cedar Park'],
      tapToCall: 'Tap to call',
    },
    callouts: [
      { n: 1, title: 'Request-a-bid bar', text: 'Phone number and hours at the very top.', tag: 'Calls' },
      { n: 2, title: 'Tap-to-call button', text: 'On every screen, on every phone.', tag: 'Calls' },
      { n: 3, title: 'Service tiles', text: 'Commercial, concrete, framing and more in one tap.', tag: 'Calls' },
      { n: 4, title: 'Project portfolio offer', text: 'Shows past work and builds trust with owners.', tag: 'Revenue' },
      { n: 5, title: 'Trust badges', text: 'Licenses, insurance, project photos and reviews.', tag: 'Trust' },
      { n: 6, title: 'Towns you serve', text: 'Each one links to its own page.', tag: 'Local SEO' },
    ],
  },
  towns: {
    eyebrow: 'Local SEO',
    title: 'A page for every',
    accent: 'town you serve.',
    text: 'People search “general contractor in [town]”. We build a real page for each town, in its own words. No copy and paste.',
    mapImage: townsMap, mapAlt: 'A building under construction',
    pins: [
      { label: 'Georgetown', pos: 'left-[18%] top-[13%]' },
      { label: 'Round Rock', pos: 'left-[58%] top-[25%]' },
      { label: 'Your Build Co.', pos: 'left-[46%] top-[44%]', you: true },
      { label: 'Cedar Park', pos: 'left-[10%] top-[45%]' },
      { label: 'Pflugerville', pos: 'left-[60%] top-[58%]' },
      { label: 'Bee Cave', pos: 'left-[14%] top-[70%]' },
    ],
    mapTitle: 'Your towns, on the map',
    mapText: 'Every town you serve gets its own page and shows up in local search.',
    googleQuery: 'Google Maps · general contractor near me',
    brand: 'Your Build Co.',
    brandStatus: 'Open now · Mon-Fri',
    other: 'Another Builder Co.',
    otherRating: '4.2',
    cardOneTitle: 'Be the first bid',
    cardOneText: 'We set up your Google profile so you show up near the top.',
    pagesLabel: 'Pages',
    pagesCount: '4 services × 6 towns',
    pagesTitle: 'Own words for every town',
    urls: [
      ['/commercial-construction/', 'austin'],
      ['/concrete-work/', 'round-rock'],
      ['/framing/', 'cedar-park'],
      ['/new-builds/', 'georgetown'],
    ],
    urlsTitle: 'Real URLs',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Four steps.',
    accent: 'You stay on the job.',
    footer: 'About 2 hours of your time in total',
    items: [
      { day: 'Day 1 to 2', chip: { label: 'Audit ready', value: '3 things to fix', kind: 'dot' }, title: 'Free check', text: 'We look at your website and Google listing, and tell you what to fix.', image: step1, alt: 'Two workers reviewing plans on a tablet' },
      { day: 'Day 3', chip: { label: 'Quote', value: 'Website from $599 · signed', kind: 'check' }, title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: step2, alt: 'A worker shoveling concrete' },
      { day: 'Weeks 1 to 3', chip: { label: 'Progress', value: 'Pages built: 6 of 9', kind: 'bar', progress: 0.66 }, title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: step3, alt: 'A carpenter framing a wooden structure' },
      { day: 'Week 4', chip: { label: 'Live', value: 'New call just now', kind: 'dot' }, title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: step4, alt: 'A worker installing ceiling components' },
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
      { question: 'How much does a construction website cost?', answer: 'Websites start at $599, one-time, with the domain and hosting free for the first year. You get one fixed price in writing before we start.' },
      { question: 'How long does it take?', answer: 'Most sites go live within about four weeks. We check your site in the first two days, send a fixed price on day three, build over one to three weeks, then launch.' },
      { question: 'Do I own my website?', answer: 'Yes. You own the website and the domain, registered in your name. Nothing is locked to us, so you can take everything with you if you ever leave.' },
      { question: 'Will my construction company show up on Google Maps?', answer: 'We set up your Google Business Profile and local SEO from the start, which is how property owners in your towns find you. No one can promise a top spot, but most local sites start appearing in local searches within a few months.' },
      { question: 'Can the site handle bid requests and project inquiries?', answer: 'Yes. The request-a-bid button sits at the top of every page, with a tap-to-call button on phones. Bid request pages are built to answer the exact search for each service and town.' },
      { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for your website and it is yours. The monthly Growth Plan is optional, and you can stop it anytime.' },
    ],
  },
  audit: {
    eyebrow: 'Free website & SEO audit',
    title: 'Let us look at your website.',
    accent: 'It is free.',
    text: 'Tell us about your construction business. We check your website, your Google listing and your competitors. Then we show you what to fix.',
    backgroundImage: auditBg, bgAlt: 'A construction worker inspecting rebar',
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
      business: 'Mason Ridge Contracting',
      website: 'masonridgecontracting.com',
      phone: '+92 329 7536841',
      email: 'john@masonridgecontracting.com',
      need: 'A new website and more bid requests',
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

export default function ConstructionPage() {
  return <IndustryLanding content={content} />
}
