
import { lazy, Suspense, useEffect } from 'react'
import HomePage from './pages/HomePage.jsx'
import { findIndustry } from './lib/industries.js'

// Only the page being visited is downloaded: the home page does not load industry code, and vice versa.
// Each page with its own folder (page file + CSS) is routed explicitly; the generic template handles the rest.
const IndustryPage = lazy(() => import('./pages/IndustryPage.jsx'))
const RoofingPage = lazy(() => import('./pages/roofing/RoofingPage.jsx'))
const RealEstatePage = lazy(() => import('./pages/real-estate/RealEstatePage.jsx'))
const ContactPage = lazy(() => import('./pages/contact/ContactPage.jsx'))
const ConstructionPage = lazy(() => import('./pages/industries/construction/ConstructionPage.jsx'))
const DentistsPage = lazy(() => import('./pages/industries/dentists/DentistsPage.jsx'))
const LawFirmPage = lazy(() => import('./pages/industries/law-firm/LawFirmPage.jsx'))
const PlumbingPage = lazy(() => import('./pages/industries/plumbing/PlumbingPage.jsx'))
const RemodelersPage = lazy(() => import('./pages/industries/remodelers/RemodelersPage.jsx'))
const HvacHeatingPage = lazy(() => import('./pages/industries/hvac-heating/HvacHeatingPage.jsx'))
const ServicesPage = lazy(() => import('./pages/services/ServicesPage.jsx'))
const WebsiteDesignPage = lazy(() => import('./pages/services/WebsiteDesignPage.jsx'))
const LocalSeoPage = lazy(() => import('./pages/services/LocalSeoPage.jsx'))
const LandingPagesPage = lazy(() => import('./pages/services/LandingPagesPage.jsx'))
const AboutPage = lazy(() => import('./pages/about/AboutPage.jsx'))
const PricingPage = lazy(() => import('./pages/pricing/PricingPage.jsx'))
const OurWorkPage = lazy(() => import('./pages/our-work/OurWorkPage.jsx'))
const UpEstimatingPage = lazy(() => import('./pages/work/UpEstimatingPage.jsx'))
const IndustriesHubPage = lazy(() => import('./pages/industries/IndustriesHubPage.jsx'))
const BlogPage = lazy(() => import('./pages/blog/BlogPage.jsx'))
const BlogPostPage = lazy(() =>
  import('./pages/blog/BlogPage.jsx').then((module) => ({ default: module.BlogPostPage })),
)
const LegalPage = lazy(() => import('./pages/legal/LegalPage.jsx'))

const SITE = 'https://pixelxero.com'

// Focus keyword, SEO title (50-60 chars) and meta description (140-160 chars) for every page.
const SEO = {
  '/': {
    focusKeyword: 'website design for local businesses',
    title: 'Website Design & Local SEO for Local Businesses | PixelXero',
    description: 'Get a fast website and local SEO that bring more calls. Websites from $599, fixed price in writing. Get your free website and SEO audit today.',
  },
  '/contact': {
    focusKeyword: 'free website audit',
    title: 'Contact PixelXero for a Free Website & SEO Audit Today',
    description: 'Contact PixelXero for a free website and SEO audit. Tell us about your business and we reply within 1 business day with clear next steps. Start today.',
  },
  '/services': {
    focusKeyword: 'website and local SEO services',
    title: 'Website Design, Local SEO & CRO Services | PixelXero',
    description: 'Website design, local SEO and landing pages for local service businesses. One team, one fixed price, live in about 4 weeks. Get a free audit today.',
  },
  '/services/website-design': {
    focusKeyword: 'website design services',
    title: 'Website Design Services for Local Service Businesses',
    description: 'Custom website design services for local businesses: fast pages, clear services and easy calling. From $599 once. Get your free website audit today.',
  },
  '/services/local-seo': {
    focusKeyword: 'local SEO services',
    title: 'Local SEO Services to Rank Higher on Google Maps | PixelXero',
    description: 'Local SEO services that put your business on Google Maps, Google Search and AI answers, so nearby customers call you first. Get a free audit today.',
  },
  '/services/landing-pages': {
    focusKeyword: 'landing page design',
    title: 'Landing Page Design That Turns Clicks Into Calls Fast',
    description: 'Landing page design that turns clicks into booked jobs. One clear offer, one button and a short form. See how we build pages that get more calls.',
  },
  '/about': {
    focusKeyword: 'web design agency for local businesses',
    title: 'About PixelXero: Websites for Local Service Businesses',
    description: 'Meet PixelXero, a small team building websites and local SEO for service businesses. Fixed prices, plain words and a reply within 1 business day.',
  },
  '/pricing': {
    focusKeyword: 'website design cost',
    title: 'Website Design Cost: Clear Pricing From $599 | PixelXero',
    description: 'See clear website design cost: websites from $599 paid once, Growth Plan $199 a month, no long contracts. Fixed price in writing. Get a free audit.',
  },
  '/our-work': {
    focusKeyword: 'website design portfolio',
    title: 'Our Work: Websites for Local Businesses | PixelXero',
    description: 'See our website design portfolio for local and service businesses: clear pages, fast loading and simple forms that help visitors call. View the work.',
  },
  '/work/up-estimating': {
    focusKeyword: 'construction estimating website',
    title: 'Up Estimating Website Design Case Study | PixelXero',
    description: 'See how we built the Up Estimating website around a clear quote form, plan upload and fixed turnaround for construction estimating clients. Read more.',
  },
  '/industries/roofing': {
    focusKeyword: 'roofing website design',
    title: 'Roofing Website Design & Local SEO Services That Work',
    description: 'Roofing website design and local SEO that bring more repair and replacement calls from Google. From $599. Get your free roofing website audit today.',
  },
  '/industries/real-estate': {
    focusKeyword: 'real estate website design',
    title: 'Real Estate Website Design & Local SEO That Gets Leads',
    description: 'Real estate website design and local SEO that help agents win more listings and buyer leads from Google. From $599. Get your free website audit now.',
  },
  '/industries/construction': {
    focusKeyword: 'construction website design',
    title: 'Construction Website Design & Local SEO for Contractors',
    description: 'Construction website design and local SEO that help contractors win more bids and calls from Google. From $599. Get your free website audit today.',
  },
  '/industries/dentists': {
    focusKeyword: 'dental website design',
    title: 'Dental Website Design & Local SEO for More Patients',
    description: 'Dental website design and local SEO that fill your schedule with new patients from Google searches. From $599. Get your free dental website audit.',
  },
  '/industries/law-firm': {
    focusKeyword: 'law firm website design',
    title: 'Law Firm Website Design & Local SEO for More Clients',
    description: 'Law firm website design and local SEO that bring more client calls from Google Maps and search. From $599 once. Get your free website audit today.',
  },
  '/industries/plumbing': {
    focusKeyword: 'plumbing website design',
    title: 'Plumbing Website Design & Local SEO for More Calls',
    description: 'Plumbing website design and local SEO that bring more emergency and repair calls from nearby homeowners. From $599. Get your free website audit now.',
  },
  '/industries/hvac-heating': {
    focusKeyword: 'HVAC website design',
    title: 'HVAC Website Design & Local SEO for More Booked Jobs',
    description: 'HVAC website design and local SEO that fill your schedule with heating and cooling calls in every season. From $599. Get your free website audit.',
  },
  '/industries/remodelers': {
    focusKeyword: 'remodeling website design',
    title: 'Remodeling Website Design & Local SEO for More Leads',
    description: 'Remodeling website design and local SEO that bring more kitchen, bath and addition leads from Google. From $599 once. Get your free website audit.',
  },
  '/industries': {
    focusKeyword: 'websites for local service businesses',
    title: 'Websites for Roofers, Plumbers, HVAC & More Trades',
    description: 'Websites and local SEO for roofers, plumbers, HVAC, dentists, law firms, remodelers, construction and real estate. Pick your trade and see more.',
  },
  '/blog': {
    focusKeyword: 'local SEO tips',
    title: 'Simple Local SEO Tips to Get More Calls | PixelXero',
    description: 'Simple local SEO tips for business owners: better websites, Google Business Profile and pages that bring calls. No jargon, just clear advice. Read now.',
  },
  '/privacy-policy': {
    focusKeyword: 'privacy policy',
    title: 'Privacy Policy: How PixelXero Handles Your Details',
    description: 'Read the PixelXero privacy policy: what we collect when you contact us, why we collect it, and what we never do with your details. Simple and clear.',
  },
  '/terms-of-service': {
    focusKeyword: 'terms of service',
    title: 'Terms of Service: Simple Terms for PixelXero Clients',
    description: 'Read simple terms for working with PixelXero: websites from $599, Growth Plan $199 a month, no long contracts, and you own your website and domain.',
  },
  '/blog/why-local-businesses-lose-calls-on-google': {
    focusKeyword: 'why businesses lose calls on Google',
    title: 'Why Local Businesses Lose Calls on Google Every Day',
    description: 'Learn why local businesses lose calls on Google: weak map results, pages that miss the search, and hidden phone numbers. Fix these three things first.',
  },
  '/blog/what-a-good-local-business-website-needs': {
    focusKeyword: 'what a business website needs',
    title: 'What a Good Local Business Website Really Needs Today',
    description: 'See what a good local business website needs: a clear heading, real proof, a page for every service and easy calling. Use this simple checklist today.',
  },
  '/blog/google-business-profile-basics': {
    focusKeyword: 'Google Business Profile basics',
    title: 'Google Business Profile Basics That Bring More Calls',
    description: 'Learn Google Business Profile basics that bring calls: correct details, fresh reviews, real photos and clear services. Simple steps any owner can follow.',
  },
  '/blog/how-much-should-a-local-business-website-cost': {
    focusKeyword: 'how much does a website cost',
    title: 'How Much Should a Local Business Website Cost Today?',
    description: 'Find out how much a local business website should cost, what the price should include, and which monthly costs to watch before you sign anything at all.',
  },
  '/blog/dentist-website-bookings': {
    focusKeyword: 'dentist website design',
    title: 'How a Dentist Website Turns Searches Into Bookings',
    description: 'See how dentist website design turns Google searches into booked patients: treatment pages, easy booking and real team photos. Read the simple guide.',
  },
  '/blog/hvac-website-seasonal-calls': {
    focusKeyword: 'HVAC website seasonal calls',
    title: 'HVAC Websites: Be Ready Before the Busy Season Hits',
    description: 'HVAC calls come in waves. Learn how to rank before the season, make emergency calling easy, and win work in every town you serve. Read the guide now.',
  },
  '/blog/roofing-website-cost': {
    focusKeyword: 'roofing website cost',
    title: 'Roofing Website Cost: What Roofers Should Pay in 2026',
    description: 'See what a roofing website should cost, what must be included, and what to avoid. PixelXero websites start at $599 with no long contract. Get a free audit.',
  },
  '/blog/rank-higher-on-google-maps': {
    focusKeyword: 'rank higher on Google Maps',
    title: 'How to Rank Higher on Google Maps and Get More Calls',
    description: 'Practical steps to rank higher on Google Maps, get seen by nearby customers, and turn searches into calls. No tricks, just the basics done right.',
  },
  '/blog/website-not-getting-calls': {
    focusKeyword: 'website not getting calls',
    title: 'Website Not Getting Calls? Simple Ways to Fix It Fast',
    description: 'If your website is not getting calls, check these common problems first. Simple fixes for your phone number, pages, trust, speed and Google listing.',
  },
  '/blog/plumber-website-emergency-calls': {
    focusKeyword: 'plumbing website emergency calls',
    title: 'Plumbing Website That Wins More Emergency Calls Fast',
    description: 'Emergency plumbing customers call fast. See what your plumbing website needs so they pick you first, day or night, on their phone. Get a free website audit.',
  },
}

function applySeo(path) {
  const meta = SEO[path] ?? SEO['/']
  const url = `${SITE}${path === '/' ? '/' : path}`
  document.title = meta.title
  const set = (selector, attr, value) => {
    let el = document.head.querySelector(selector)
    if (!el) {
      el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
      document.head.appendChild(el)
    }
    el.setAttribute(attr, value)
  }
  set('meta[name="description"]', 'name', 'description')
  document.head.querySelector('meta[name="description"]').setAttribute('content', meta.description)
  set('meta[property="og:title"]', 'property', 'og:title')
  document.head.querySelector('meta[property="og:title"]').setAttribute('content', meta.title)
  set('meta[property="og:description"]', 'property', 'og:description')
  document.head.querySelector('meta[property="og:description"]').setAttribute('content', meta.description)
  set('meta[property="og:url"]', 'property', 'og:url')
  document.head.querySelector('meta[property="og:url"]').setAttribute('content', url)
  set('meta[name="twitter:title"]', 'name', 'twitter:title')
  document.head.querySelector('meta[name="twitter:title"]').setAttribute('content', meta.title)
  set('meta[name="twitter:description"]', 'name', 'twitter:description')
  document.head.querySelector('meta[name="twitter:description"]').setAttribute('content', meta.description)
  set('link[rel="canonical"]', 'rel', 'canonical')
  document.head.querySelector('link[rel="canonical"]').setAttribute('href', url)
}

// Industry pages live at /industries/<slug>; everything else is the home page.
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'

  useEffect(() => {
    applySeo(path)
  }, [path])

  let page = <HomePage />
  if (path === '/industries/real-estate') page = <RealEstatePage />
  else if (path === '/contact') page = <ContactPage />
  else if (path === '/services') page = <ServicesPage />
  else if (path === '/services/website-design') page = <WebsiteDesignPage />
  else if (path === '/services/local-seo') page = <LocalSeoPage />
  else if (path === '/services/landing-pages') page = <LandingPagesPage />
  else if (path === '/about') page = <AboutPage />
  else if (path === '/pricing') page = <PricingPage />
  else if (path === '/our-work') page = <OurWorkPage />
  else if (path === '/work/up-estimating') page = <UpEstimatingPage />
  else if (path === '/industries/roofing') page = <RoofingPage />
  else if (path === '/industries/construction') page = <ConstructionPage />
  else if (path === '/industries/dentists') page = <DentistsPage />
  else if (path === '/industries/law-firm') page = <LawFirmPage />
  else if (path === '/industries/plumbing') page = <PlumbingPage />
  else if (path === '/industries/remodelers') page = <RemodelersPage />
  else if (path === '/industries/hvac-heating') page = <HvacHeatingPage />
  else if (path === '/industries') page = <IndustriesHubPage />
  else if (path === '/blog') page = <BlogPage />
  else if (path.startsWith('/blog/')) page = <BlogPostPage slug={path.replace('/blog/', '')} />
  else if (path === '/privacy-policy') page = <LegalPage kind="privacy" />
  else if (path === '/terms-of-service') page = <LegalPage kind="terms" />
  else {
    const industry = findIndustry(window.location.pathname)
    if (industry) page = <IndustryPage industry={industry} />
  }
  return <Suspense fallback={null}>{page}</Suspense>
}
