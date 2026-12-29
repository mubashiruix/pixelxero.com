import { lazy, Suspense, useEffect, useRef } from 'react'
import HomePage from './pages/HomePage.jsx'
import { findIndustry } from './lib/industries.js'
import ChatWidget from './components/site/ChatWidget.jsx'
import { SEO, SITE } from './lib/seo-data.js'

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
const NewServicePage = lazy(() => import('./pages/services/NewServicePage.jsx'))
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
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
const ThankYouPage = lazy(() => import('./pages/ThankYouPage.jsx'))

function applySeo(path) {
  const meta = SEO[path] ?? {
    title: 'Page Not Found | PixelXero',
    description: 'This page does not exist. See PixelXero website design and local SEO services for local businesses, or get a free website and SEO audit.',
    noindex: true,
  }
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
  set('meta[name="robots"]', 'name', 'robots')
  document.head
    .querySelector('meta[name="robots"]')
    .setAttribute('content', meta.noindex ? 'noindex, nofollow' : 'index, follow')
}

// Sitewide life: a scroll progress bar, and big stat numbers count up
// the first time they scroll into view. Text always lands back on the
// exact original value, and reduced-motion visitors see no movement.
function useSiteMotion(progressRef) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const bar = progressRef.current
        if (!bar) return
        const max = document.documentElement.scrollHeight - window.innerHeight
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const countUp = (el) => {
      const original = el.textContent.trim()
      const match = original.match(/^(\D*?)([\d,]*\.?\d+)(.*)$/)
      if (!match) return
      const target = parseFloat(match[2].replace(/,/g, ''))
      if (!target || target > 100000) return
      const decimals = (match[2].split('.')[1] || '').length
      const grouped = match[2].includes(',')
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1400)
        const eased = 1 - Math.pow(1 - p, 3)
        let value = (target * eased).toFixed(decimals)
        if (grouped) value = Number(value).toLocaleString('en-US', { minimumFractionDigits: decimals })
        el.textContent = `${match[1]}${value}${match[3]}`
        if (p < 1) requestAnimationFrame(tick)
        else el.textContent = original
      }
      requestAnimationFrame(tick)
    }

    const seen = new WeakSet()
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target)
          countUp(entry.target)
        }
      }),
      { threshold: 0.4 },
    )
    const scan = () => {
      document.querySelectorAll('section span, section p, section div, section h2, section h3').forEach((el) => {
        if (seen.has(el) || el.children.length > 0 || el.closest('header, footer, nav, form')) return
        const text = el.textContent.trim()
        if (!/^[$~]?\d[\d,.]*\s*(%|\+|x|k|wks?|days?)?$/i.test(text)) return
        if (parseFloat(getComputedStyle(el).fontSize) < 20) return
        seen.add(el)
        observer.observe(el)
      })
    }
    scan()
    // Lazy sections mount after first paint, so keep scanning briefly.
    const watcher = new MutationObserver(scan)
    watcher.observe(document.body, { childList: true, subtree: true })
    const stopWatching = setTimeout(() => watcher.disconnect(), 8000)

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      watcher.disconnect()
      clearTimeout(stopWatching)
    }
  }, [progressRef])
}

// Industry pages live at /industries/<slug>; everything else is the home page.
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const progressRef = useRef(null)

  useEffect(() => {
    applySeo(path)
  }, [path])

  useSiteMotion(progressRef)

  let page = <HomePage />
  if (path === '/industries/real-estate') page = <RealEstatePage />
  else if (path === '/contact') page = <ContactPage />
  else if (path === '/services') page = <ServicesPage />
  else if (path === '/services/website-design') page = <WebsiteDesignPage />
  else if (path === '/services/local-seo') page = <LocalSeoPage />
  else if (path === '/services/landing-pages') page = <LandingPagesPage />
  else if (path === '/services/ecommerce-development') page = <NewServicePage page="ecommerce" />
  else if (path === '/services/website-maintenance') page = <NewServicePage page="maintenance" />
  else if (path === '/services/branding-graphic-design') page = <NewServicePage page="branding" />
  else if (path === '/services/ai-automation') page = <NewServicePage page="ai" />
  else if (path === '/services/ui-ux-design') page = <NewServicePage page="uiux" />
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
  else if (path === '/thank-you') page = <ThankYouPage />
  else if (path !== '/') {
    const industry = findIndustry(window.location.pathname)
    page = industry ? <IndustryPage industry={industry} /> : <NotFoundPage />
  }
  return (
    <>
      <div ref={progressRef} className="px-progress" aria-hidden="true" />
      <Suspense fallback={null}>{page}</Suspense>
      <ChatWidget />
    </>
  )
}
