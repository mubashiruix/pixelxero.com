import menuIcon0 from '../assets/images/figma/033ae.svg'
import menuIcon1 from '../assets/images/figma/f73be.svg'
import menuIcon2 from '../assets/images/figma/c6117.svg'
import menuIcon3 from '../assets/images/figma/49dcf.svg'
import menuIcon4 from '../assets/images/figma/7e073.svg'
import menuIcon5 from '../assets/images/figma/978be.svg'
import menuIcon6 from '../assets/images/figma/18b84.svg'
import menuIcon7 from '../assets/images/figma/22b46.svg'
import menuIcon8 from '../assets/images/figma/27e2f.svg'
import menuIcon9 from '../assets/images/figma/6808e.svg'
import menuIcon10 from '../assets/images/figma/d84b4.svg'
import menuIcon11 from '../assets/images/figma/35a5a.svg'
import menuIcon12 from '../assets/images/figma/c6422.svg'
import menuIcon13 from '../assets/images/figma/70836.svg'
import menuIcon14 from '../assets/images/figma/2a8ab.svg'
import roofingHero from '../assets/images/industries/roofing/hero.webp'
import roofingProblem1 from '../assets/images/industries/roofing/problem-1.webp'
import roofingProblem2 from '../assets/images/industries/roofing/problem-2.webp'
import roofingProblem3 from '../assets/images/industries/roofing/problem-3.webp'
import roofingBuild1 from '../assets/images/industries/roofing/build-1.webp'
import roofingBuild2 from '../assets/images/industries/roofing/build-2.webp'
import roofingBuild3 from '../assets/images/industries/roofing/build-3.webp'
import roofingBuild4 from '../assets/images/industries/roofing/build-4.webp'
import roofingCase from '../assets/images/industries/roofing/case.webp'

/*
 * One entry per industry page. Every page uses the same layout (IndustryPage),
 * so adding an industry means adding its copy and images here.
 */
export const industries = [
  {
    slug: 'roofing',
    name: 'Roofing',
    eyebrow: 'Roofing · Websites & local SEO',
    title: ['Websites for Roofers', 'That Get the Calls'],
    intro: 'When a homeowner needs a roofer, they call the business they find first — and trust most.',
    heroImage: roofingHero,
    heroImageAlt: 'A roofer working on a shingle roof',
    offerChip: 'Free roof inspection offer',
    offer: { title: 'From $599 one-time', text: 'Fixed price in writing.' },
    trust: [
      { title: 'From $599 one-time', text: 'Fixed price in writing.' },
      { title: 'You own your website', text: 'No long contract.' },
      { title: 'Reply in 1 business day', text: 'Free audit first.' },
    ],
    problems: {
      eyebrow: 'Where roofers lose work online',
      title: 'Three problems only this trade feels',
      items: [
        { image: roofingProblem1, title: 'Storm work goes to whoever ranks.', text: 'After a storm, everyone searches at once. If you are not in the map results, the busiest week of your year goes to someone else.' },
        { image: roofingProblem2, title: 'Your photos are on your phone, not your site.', text: 'Finished roofs sell the next job. A site with no gallery asks strangers to trust words alone.' },
        { image: roofingProblem3, title: 'Quote requests get lost.', text: 'No simple form, no click-to-call — and the homeowner picks the next name on the list.' },
      ],
    },
    build: {
      eyebrow: 'What we build',
      title: 'What we build for roofers',
      items: [
        { image: roofingBuild1, title: 'A website that sells the roof', text: 'Free inspection offer on every page. Service and town pages that answer the exact search.' },
        { image: roofingBuild2, title: 'Found on Google Maps', text: 'Google Business Profile, reviews and local SEO — so “roofer near me” finds you first.' },
        { image: roofingBuild3, title: 'A gallery of finished roofs', text: 'Your best work, organised by town. Proof a homeowner can see in seconds.' },
        { image: roofingBuild4, title: 'Calls, not just clicks', text: 'Click-to-call that stays visible on phones, and a quote form that takes 30 seconds.' },
      ],
    },
    work: {
      eyebrow: 'Our work',
      image: roofingCase,
      title: 'Sunray Roofing & Solar',
      tags: ['Roofing', 'Florida'],
      text: 'Shingle, tile and metal roofing. Storm damage. Tesla and Enphase solar — one site for the whole business.',
      url: 'sunrayroofs.com',
      note: 'Results are tracked with the client. Ask us about this project on your review call.',
      cta: 'See our work',
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Four simple steps to more customers.',
      intro: 'About 2 hours of your time. We do the rest.',
      items: [
        { day: 'Day 1–2', title: 'Free check', text: 'We review your website, Google Business Profile and top 3 competitors.' },
        { day: 'Day 3', title: 'Fixed price', text: 'One price in writing. Nothing starts until you say yes.' },
        { day: 'Weeks 1–3', title: 'We build it', text: 'We write, design and build every page. You approve each page.' },
        { day: 'Week 4', title: 'Go live', text: 'Your site goes live, set up to rank from day one.' },
      ],
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'Simple pricing. No long contracts.',
      intro: 'Pay once for your website and it is yours. Add the Growth Plan when you are ready.',
      plans: [
        {
          label: 'Website',
          title: 'Website',
          price: 'from $599',
          sub: 'One-time. You own it.',
          points: ['Custom website on your own domain', 'Domain and hosting free for year one', 'A page for every service and town', 'All copywriting included', 'SEO set up from day one'],
          cta: 'Get my website',
          featured: true,
        },
        {
          label: 'Optional',
          title: 'Growth Plan',
          price: '$199',
          sub: 'per month — first month free with a new website.',
          points: ['Google Business Profile and reviews', 'Local SEO in every town you serve', 'Service page SEO', 'AI search optimisation', 'Website care, backups, monthly report'],
          cta: 'Start growing',
          featured: false,
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions owners ask us.',
      items: [
        { q: 'Can my site handle storm season traffic?', a: 'Yes. Pages are static and fast, and the inspection form works on any phone.' },
        { q: 'Do you write the service pages?', a: 'Yes, all copy is included. You approve every page.' },
        { q: 'How much does a website cost?', a: 'Websites start at $599, one-time. You get a fixed price in writing before we start.' },
        { q: 'How long does it take?', a: 'Most sites go live in about 4 weeks — free check in 2 days, fixed price on Day 3.' },
      ],
    },
    audit: {
      title: 'Find out what is costing you customers',
      intro: 'We review your website, your Google listing and your top 3 competitors — and reply within 1 business day.',
      formTitle: 'Get your free website check',
      cta: 'Get my free audit',
      note: 'Free · No obligation · Reply in 1 business day · Your details stay private',
    },
  },
]

// Industry pages are addressed as /industries/<slug>.
export function findIndustry(pathname) {
  const match = /^\/industries\/([^/]+)\/?$/.exec(pathname)
  if (!match) return null
  return industries.find((industry) => industry.slug === match[1]) ?? null
}

/*
 * Every industry shown in the header dropdown, in the same order as the home
 * Industries section. `slug` is set only once that industry has its own page;
 * the others link to the home Industries section until their page is built.
 */
// Pages built outside the generic template (their own file) are listed here too.
const customPageSlugs = ['real-estate', 'construction', 'dentists', 'law-firm', 'plumbing', 'hvac-heating', 'remodelers']
const pageSlugs = new Set([...industries.map((item) => item.slug), ...customPageSlugs])

// Every industry on the home page. Industries without their own page link to the home Industries section.
export const industryMenu = [
  { label: 'Roofing', slug: 'roofing', icon: menuIcon0 },
  { label: 'HVAC & heating', slug: 'hvac-heating', icon: menuIcon1 },
  { label: 'Plumbing', slug: 'plumbing', icon: menuIcon2 },
  { label: 'Dentists', slug: 'dentists', icon: menuIcon3 },
  { label: 'Med spas', slug: 'med-spas', icon: menuIcon4 },
  { label: 'Law firms', slug: 'law-firm', icon: menuIcon5 },
  { label: 'Remodelers', slug: 'remodelers', icon: menuIcon6 },
  { label: 'Senior & home care', slug: 'senior-home-care', icon: menuIcon7 },
  { label: 'Construction', slug: 'construction', icon: menuIcon8 },
  { label: 'Truck dispatch', slug: 'truck-dispatch', icon: menuIcon9 },
  { label: 'Real estate', slug: 'real-estate', icon: menuIcon10 },
  { label: 'Health care', slug: 'health-care', icon: menuIcon11 },
  { label: 'Fitness', slug: 'fitness', icon: menuIcon12 },
  { label: 'Food & restaurants', slug: 'food-restaurants', icon: menuIcon13 },
  { label: 'Ecommerce', slug: 'ecommerce', icon: menuIcon14 },
].map((item) => ({
  ...item,
  href: pageSlugs.has(item.slug) ? `/industries/${item.slug}` : '/#industries',
}))
