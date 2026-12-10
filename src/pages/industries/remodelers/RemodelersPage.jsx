import IndustryLanding from '../../../components/industry/IndustryLanding.jsx'
import hero from '../../../assets/images/industries/remodelers/hero.webp'
import founder from '../../../assets/images/industries/remodelers/founder.webp'
import svcKitchens from '../../../assets/images/industries/remodelers/svc-kitchens.webp'
import svcBathrooms from '../../../assets/images/industries/remodelers/svc-bathrooms.webp'
import svcBasements from '../../../assets/images/industries/remodelers/svc-basements.webp'
import svcAdditions from '../../../assets/images/industries/remodelers/svc-additions.webp'
import svcWholeHome from '../../../assets/images/industries/remodelers/svc-whole-home.webp'
import differenceBad from '../../../assets/images/industries/remodelers/difference-bad.webp'
import differenceGood from '../../../assets/images/industries/remodelers/difference-good.webp'
import seasonSpring from '../../../assets/images/industries/remodelers/season-spring.webp'
import seasonSummer from '../../../assets/images/industries/remodelers/season-summer.webp'
import seasonFall from '../../../assets/images/industries/remodelers/season-fall.webp'
import seasonWinter from '../../../assets/images/industries/remodelers/season-winter.webp'
import anatomyPanel from '../../../assets/images/industries/remodelers/anatomy-panel.webp'
import anatomyPhone from '../../../assets/images/industries/remodelers/anatomy-phone.webp'
import townsMap from '../../../assets/images/industries/remodelers/towns-map.webp'
import step1 from '../../../assets/images/industries/remodelers/step-1.webp'
import step2 from '../../../assets/images/industries/remodelers/step-2.webp'
import step3 from '../../../assets/images/industries/remodelers/step-3.webp'
import step4 from '../../../assets/images/industries/remodelers/step-4.webp'
import auditBg from '../../../assets/images/industries/remodelers/audit-bg.webp'

const points = ['Free estimate button on top', 'Service area and license shown', 'Clear scope before we start', 'Real reviews from your clients', 'Own page for Google to find']

const content = {
  slug: 'remodelers',
  name: 'Remodelers',
  hero: {
    title: 'Remodeling Website Design & Local SEO That',
    accent: 'Fills Your Project List',
    body: 'We build fast websites for remodeling contractors and rank them on Google Maps, so more homeowners send you contractor leads for kitchens, baths and additions.',
    cta: 'Free website & SEO audit',
    ctaSecondary: 'See the year plan',
    chips: [
      { icon: 'chart', title: 'Free audit', text: 'See what to fix. No cost.' },
      { icon: 'tag', title: 'Fixed price', text: 'One price, in writing.' },
      { icon: 'clock', title: 'Fast reply', text: 'Within 1 business day.' },
    ],
    photo: hero,
    photoAlt: 'A modern white kitchen with a marble island and bar stools',
    searchTag: '“remodeler near me”',
    searchTagSub: 'Top of Google Maps',
    founderImage: founder,
    founderText: 'I review every remodeling site myself.',
  },
  difference: {
    eyebrow: 'The difference',
    title: 'Most remodeling websites lose jobs.',
    accent: 'Here is why ours do not.',
    badTitle: 'With a typical',
    badSubtitle: 'Typical site',
    bad: ['Phone number hidden in the footer', 'One page for every service', 'A generic “Contact us” box', 'Not on Google Maps', 'Slow on a phone', 'Missed estimate requests', 'No pages for your towns'],
    badImage: differenceBad, badAlt: 'A kitchen with white cabinets and pendant lights',
    goodTitle: 'With a PixelXero',
    goodSubtitle: 'Our website',
    good: ['Tap-to-call on every screen', 'A page for each service', 'Quote request with a time slot', 'Google profile set up', 'Fast, mobile-first design', 'Estimate bar on top', 'A page for every town'],
    goodImage: differenceGood, goodAlt: 'A modern bathroom with double sinks and a freestanding tub',
    youllGet: 'You’ll get this:',
  },
  services: {
    eyebrow: 'Pages we build',
    title: 'A page for every',
    accent: 'service you sell.',
    text: 'Each service gets its own page, so Google can match it to what people search.',
    liveLabel: 'Live',
    googleQuery: 'Google · remodeler near me',
    googleLine: '★★★★★ Open now · Call',
    newCall: { kicker: 'New lead', title: 'From the quote form', cta: 'Call now' },
    serviceChip: 'Service page',
    items: [
      { label: 'Kitchens', image: svcKitchens, alt: 'A modern kitchen island with bar stools', page: '/kitchens', googleTitle: 'Kitchen Remodeling in Austin | Free Quotes', progress: 0.2, points },
      { label: 'Bathrooms', image: svcBathrooms, alt: 'A modern bathroom with a shower and vanity', page: '/bathrooms', googleTitle: 'Kitchen Remodeling in Austin | Free Quotes', progress: 0.4, points },
      { label: 'Basements', image: svcBasements, alt: 'A carpenter framing a wooden structure', page: '/basements', googleTitle: 'Kitchen Remodeling in Austin | Free Quotes', progress: 0.6, points },
      { label: 'Additions', image: svcAdditions, alt: 'A building under construction', page: '/additions', googleTitle: 'Kitchen Remodeling in Austin | Free Quotes', progress: 0.8, points },
      { label: 'Whole-home design', image: svcWholeHome, alt: 'A modern kitchen with a large marble island', page: '/whole-home-design', googleTitle: 'Kitchen Remodeling in Austin | Free Quotes', progress: 1, points },
    ],
  },
  seasons: {
    eyebrow: 'The remodel year',
    title: 'Remodel leads come in waves.',
    accent: 'Your website should too.',
    text: 'We change the offer on your site with the season, so you always show what people are searching for.',
    onYourSite: 'On your site',
    items: [
      { range: 'Mar to May', icon: 'leaf', image: seasonSpring, alt: 'A kitchen with a white marble island', title: 'Spring kitchen plans. Book now.', sub: 'Kitchen season', tilt: 'rf-tilt-1' },
      { range: 'Dec to Feb', icon: 'snow', image: seasonWinter, alt: 'A kitchen with white cabinets and pendant lights', title: 'Basement plans? Book next year.', sub: 'Basement plans', tilt: 'rf-tilt-2' },
      { range: 'Jun to Aug', icon: 'sun', image: seasonSummer, alt: 'A modern bathroom with a freestanding tub and glass shower', title: 'Summer additions. Get a quote.', sub: 'Addition season', tilt: 'rf-tilt-3' },
      { range: 'Sep to Nov', icon: 'cloud', image: seasonFall, alt: 'A modern bathroom with a marble sink and backlit mirror', title: 'Fall bathroom refresh. Book now.', sub: 'Bathroom refresh', tilt: 'rf-tilt-4' },
    ],
    footerTitle: 'Always showing what people search for',
    footerText: 'Four seasons. Four offers. One website that keeps up.',
  },
  anatomy: {
    eyebrow: 'Anatomy of the page',
    title: 'Six parts of a remodeler site',
    accent: 'that win the job.',
    panelImage: anatomyPanel, panelAlt: 'Two workers reviewing plans on a tablet',
    phone: {
      bar: 'Free estimate · Call now',
      brand: 'Your Remodel Co.',
      callNow: 'Call now',
      heroImage: anatomyPhone, heroAlt: 'A modern kitchen island with bar stools',
      heroText: 'Ready for a new kitchen? Talk to us.',
      heroCta: 'Request a quote',
      tiles: ['Kitchens', 'Bathrooms', 'Basements', 'Additions'],
      planText: 'Free design consult. Plan your project.',
      planCta: 'See options',
      trust: ['Licensed & insured', 'Real Google reviews', 'Before & after'],
      serveLabel: 'We serve:',
      towns: ['Austin', 'Round Rock', 'Cedar Park'],
      tapToCall: 'Tap to call',
    },
    callouts: [
      { n: 1, title: 'Estimate bar', text: 'Phone number and quote button at the top.', tag: 'Calls' },
      { n: 2, title: 'Tap-to-call button', text: 'On every screen, on every phone.', tag: 'Calls' },
      { n: 3, title: 'Project tiles', text: 'Kitchens, baths, basements and additions in one tap.', tag: 'Calls' },
      { n: 4, title: 'Design consult offer', text: 'Turns past clients into referrals.', tag: 'Revenue' },
      { n: 5, title: 'Trust badges', text: 'Licenses, before & after photos and reviews.', tag: 'Trust' },
      { n: 6, title: 'Towns you serve', text: 'Each one links to its own page.', tag: 'Local SEO' },
    ],
  },
  towns: {
    eyebrow: 'Local SEO',
    title: 'A page for every',
    accent: 'town you serve.',
    text: 'People search “kitchen remodeler in [town]”. We build a real page for each town, with its own words. No copy and paste.',
    mapImage: townsMap, mapAlt: 'A building under construction',
    pins: [
      { label: 'Georgetown', pos: 'left-[18%] top-[13%]' },
      { label: 'Round Rock', pos: 'left-[58%] top-[25%]' },
      { label: 'Your Remodel Co.', pos: 'left-[46%] top-[44%]', you: true },
      { label: 'Cedar Park', pos: 'left-[10%] top-[45%]' },
      { label: 'Pflugerville', pos: 'left-[60%] top-[58%]' },
      { label: 'Bee Cave', pos: 'left-[14%] top-[70%]' },
    ],
    mapTitle: 'Your towns, on the map',
    mapText: 'Every town you serve gets its own page and shows up in local search.',
    googleQuery: 'Google Maps · remodeler near me',
    brand: 'Your Remodel Co.',
    brandStatus: '★ Open now · Call',
    other: 'Another Remodeler',
    otherRating: '4.2',
    cardOneTitle: 'Be the first lead',
    cardOneText: 'We set up your Google profile so you show up near the top.',
    pagesLabel: 'Pages',
    pagesCount: '4 services × 6 towns',
    pagesTitle: 'Own words for every town',
    urls: [
      ['/kitchens/', 'austin'],
      ['/bathrooms/', 'round-rock'],
      ['/basement-remodel/', 'cedar-park'],
      ['/home-additions/', 'georgetown'],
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
      { day: 'Day 3', chip: { label: 'Quote', value: 'Website from $599 · signed', kind: 'check' }, title: 'Fixed price', text: 'You get one price in writing. Nothing starts until you say yes.', image: step2, alt: 'Workers installing ceiling components' },
      { day: 'Weeks 1 to 3', chip: { label: 'Progress', value: 'Pages built: 6 of 9', kind: 'bar', progress: 0.66 }, title: 'We build it', text: 'We design, write and build your site. You approve every page.', image: step3, alt: 'A construction worker inspecting rebar' },
      { day: 'Week 4', chip: { label: 'Live', value: 'New call just now', kind: 'dot' }, title: 'Go live', text: 'Your site goes live and starts bringing calls. We keep it running.', image: step4, alt: 'A modern kitchen with a large marble island' },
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
      { question: 'How much does a remodeling website cost?', answer: 'Websites start at $599, one-time, with the domain and hosting free for the first year. You get one fixed price in writing before we start.' },
      { question: 'How long does it take?', answer: 'Most sites go live within about four weeks. We check your site in the first two days, send a fixed price on day three, build over one to three weeks, then launch.' },
      { question: 'Do I own my website?', answer: 'Yes. You own the website and the domain, registered in your name. Nothing is locked to us, so you can take everything with you if you ever leave.' },
      { question: 'Will remodeler SEO put my company on Google Maps?', answer: 'We set up your Google Business Profile and local SEO from the start, which is how homeowners in your towns find you. No one can promise a top spot, but most local sites start appearing in local searches within a few months.' },
      { question: 'Can the site handle kitchen and bath estimate requests?', answer: 'Yes. The estimate bar sits at the top of every page, and the quote request form asks for the project type and a time slot, so you can plan your visits.' },
      { question: 'Do I have to sign a long contract?', answer: 'No. You pay once for your website and it is yours. The monthly Growth Plan is optional, and you can stop it anytime.' },
    ],
  },
  audit: {
    eyebrow: 'Free website & SEO audit',
    title: 'Let us look at your website.',
    accent: 'It is free.',
    text: 'Tell us about your remodeling business. We check your website, your Google listing and your competitors. Then we show you what to fix.',
    backgroundImage: auditBg, bgAlt: 'A modern bathroom with double sinks',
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
      business: 'Carter Remodeling & Co.',
      website: 'carterremodeling.com',
      phone: '+92 329 7536841',
      email: 'john@carterremodeling.com',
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

export default function RemodelersPage() {
  return <IndustryLanding content={content} />
}
