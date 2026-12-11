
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

// Title, description and canonical URL for every page, so search engines see a different page for each route.
const SEO = {
  '/': {
    title: 'PixelXero | Websites & Local SEO for Local Businesses',
    description: 'PixelXero builds websites and local SEO that help local businesses get more customers. Free website and SEO audit, fixed price, reply within 1 business day.',
  },
  '/contact': {
    title: 'Contact PixelXero | Free Website & SEO Audit',
    description: 'Contact PixelXero for a free website and SEO audit. Reply within 1 business day.',
  },
  '/services': {
    title: 'Website Design, Local SEO & CRO Services | PixelXero',
    description: 'Websites, local SEO and landing pages from one team, for one fixed price. Live in about 4 weeks. Free website and SEO audit.',
  },
  '/services/website-design': {
    title: 'Website Design for Local Businesses | PixelXero',
    description: 'Custom website design for local service businesses: clear pages, fast loading and your own domain. Live in about 4 weeks.',
  },
  '/services/local-seo': {
    title: 'Local SEO & AI Search for Local Businesses | PixelXero',
    description: 'Local SEO that puts your business on Google Maps, Google Search and AI answers. Free website and SEO audit.',
  },
  '/services/landing-pages': {
    title: 'Landing Pages & CRO for Local Businesses | PixelXero',
    description: 'Landing pages that turn clicks into booked jobs. One offer, one button, short form. Free website and SEO audit.',
  },
  '/about': {
    title: 'About PixelXero | Websites & Local SEO for Local Businesses',
    description: 'PixelXero is a small in-house team that builds websites and local SEO for service businesses. Fixed prices, plain words, reply within 1 business day.',
  },
  '/pricing': {
    title: 'Pricing: Websites From $599 | PixelXero',
    description: 'Websites from $599, paid once, and a Growth Plan from $199 a month. Fixed prices in writing and no long contracts.',
  },
  '/our-work': {
    title: 'Our Work: Websites for Local & Service Businesses | PixelXero',
    description: 'Recent websites, online stores and lead forms built by PixelXero for local and service businesses.',
  },
  '/work/up-estimating': {
    title: 'Case Study: Up Estimating Website Design | PixelXero',
    description: 'How PixelXero built a construction estimating site around the quote, with a clear form, fixed turnaround and plan upload.',
  },
  '/industries/roofing': {
    title: 'Roofing Website Design & Local SEO | PixelXero',
    description: 'Roofing website design and local SEO that bring in more roofing calls. Free website and SEO audit.',
  },
  '/industries/real-estate': {
    title: 'Real Estate Website Design & Local SEO | PixelXero',
    description: 'Real estate website design and local SEO that help agents get more listings and buyer leads. Free website and SEO audit.',
  },
  '/industries/construction': {
    title: 'Construction Website Design & Local SEO | PixelXero',
    description: 'Construction website design and local SEO that help contractors win more bids. Free website and SEO audit.',
  },
  '/industries/dentists': {
    title: 'Dental Website Design & Local SEO | PixelXero',
    description: 'Dental website design and local SEO that fill your schedule with new patients. Free website and SEO audit.',
  },
  '/industries/law-firm': {
    title: 'Law Firm Website Design & Local SEO | PixelXero',
    description: 'Law firm website design and local SEO that bring in more clients. Free website and SEO audit.',
  },
  '/industries/plumbing': {
    title: 'Plumber Website Design & Local SEO | PixelXero',
    description: 'Plumber website design and local SEO that fill your schedule with homeowner calls. Free website and SEO audit.',
  },
  '/industries/hvac-heating': {
    title: 'HVAC Website Design & Local SEO | PixelXero',
    description: 'HVAC website design and local SEO that fill your schedule with heating and cooling calls. Free website and SEO audit.',
  },
  '/industries/remodelers': {
    title: 'Remodeling Website Design & Local SEO | PixelXero',
    description: 'Remodeler website design and local SEO that fill your project list with kitchen, bath and addition leads. Free website and SEO audit.',
  },
  '/industries': {
    title: 'Industries We Serve | PixelXero',
    description: 'Websites and local SEO for roofers, plumbers, HVAC, dentists, law firms, remodelers, construction and real estate businesses. Free website and SEO audit.',
  },
  '/blog': {
    title: 'Blog: Simple Advice to Get More Calls | PixelXero',
    description: 'Plain, honest advice for local business owners on websites, Google Business Profile and local SEO. No jargon, just what brings in calls.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | PixelXero',
    description: 'What PixelXero collects when you contact us, why we collect it, and what we never do with your details.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | PixelXero',
    description: 'Simple, fair terms for working with PixelXero. Websites from $599, Growth Plan $199 per month, no long contracts, you own your website.',
  },
  '/blog/why-local-businesses-lose-calls-on-google': {
    title: 'Why Local Businesses Lose Calls on Google | PixelXero',
    description: 'Most lost calls come from three simple problems: map results, pages that do not answer the search, and hard to find phone numbers.',
  },
  '/blog/what-a-good-local-business-website-needs': {
    title: 'What a Good Local Business Website Needs | PixelXero',
    description: 'Six simple parts decide if a visitor calls you or leaves. Clear heading, real proof, and a page for every service.',
  },
  '/blog/google-business-profile-basics': {
    title: 'Google Business Profile Basics That Bring Calls | PixelXero',
    description: 'Correct details, fresh reviews and real photos. The Google Business Profile basics that turn searches into calls.',
  },
  '/blog/how-much-should-a-local-business-website-cost': {
    title: 'How Much Should a Local Business Website Cost? | PixelXero',
    description: 'What a local business website price should include, why fixed price in writing matters, and the monthly costs to watch.',
  },
  '/blog/dentist-website-bookings': {
    title: 'How a Dentist Website Turns Searches into Bookings | PixelXero',
    description: 'A page for every treatment, easy booking, and real photos of your team. How dentist websites turn searches into patients.',
  },
  '/blog/hvac-website-seasonal-calls': {
    title: 'HVAC Websites: Be Ready Before the Season Hits | PixelXero',
    description: 'Heating and cooling calls come in waves. Rank before the season, make emergency calling easy, and win each town you serve.',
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
