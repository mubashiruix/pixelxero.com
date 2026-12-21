// Build-time prerender for SEO.
//
// The site is a React SPA, so without this step every URL serves the same
// raw HTML with the homepage title. Crawlers and share previews then see
// homepage SEO on every inner page. This script runs after `vite build`
// and writes one static HTML file per route (dist/<route>/index.html)
// with that route's own title, meta description, canonical, Open Graph /
// Twitter tags, robots directive and JSON-LD schema. The visible page is
// unchanged: the same JS bundle boots and renders the same design.
//
// It also writes dist/404.html so unknown URLs return a real 404 page
// (Vercel serves 404.html with a 404 status when no file or rewrite
// matches; vercel.json therefore has no catch-all rewrite).

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEO, SITE } from '../src/lib/seo-data.js'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const OG_IMAGE = `${SITE}/favicon.png`

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const urlFor = (route) => `${SITE}${route === '/' ? '/' : route}`

// Real FAQ content shown on the generic industry pages (src/lib/industries.js).
// Only routes whose visible page carries these exact questions get FAQ schema.
const FAQ = {
  '/industries/roofing': [
    ['Can my site handle storm season traffic?', 'Yes. Pages are static and fast, and the inspection form works on any phone.'],
    ['Do you write the service pages?', 'Yes, all copy is included. You approve every page.'],
    ['How much does a website cost?', 'Websites start at $599, one-time. You get a fixed price in writing before we start.'],
    ['How long does it take?', 'Most sites go live in about 4 weeks — free check in 2 days, fixed price on Day 3.'],
  ],
  '/industries/electricians': [
    ['How much does a website for electricians cost?', 'Websites start at $599, one-time. You get a fixed price in writing before we start, and the website is yours.'],
    ['How long does it take to go live?', 'Most sites go live in about 4 weeks. Free check in 2 days, fixed price on Day 3, then we build.'],
    ['Can the site bring in emergency calls?', 'It helps people find you and call fast. An emergency page, click-to-call on every page, and a Google listing set up for "emergency electrician" searches in your towns.'],
    ['Do you write the service pages?', 'Yes, all copy is included. Panel upgrades, EV chargers, generators, rewiring and more. You approve every page before it goes live.'],
  ],
  '/industries/med-spas': [
    ['How much does a med spa website cost?', 'Websites start at $599, one-time. You get a fixed price in writing before we start, and the website is yours.'],
    ['How long does it take to go live?', 'Most sites go live in about 4 weeks. Free check in 2 days, fixed price on Day 3, then we build.'],
    ['Can clients book online from the site?', 'Yes. We link the booking buttons to your booking system, so clients can book a treatment or consultation without calling.'],
    ['Will the treatment pages make medical claims?', 'No. We write plain, honest copy about each treatment and what the visit involves. No results are promised, and you approve every page.'],
  ],
  '/industries/landscapers': [
    ['How much does a website for landscapers cost?', 'Websites start at $599, one-time. You get a fixed price in writing before we start, and the website is yours.'],
    ['How long does it take to go live?', 'Most sites go live in about 4 weeks. Free check in 2 days, fixed price on Day 3, then we build.'],
    ['Can you show my before and after photos?', 'Yes. Send us the photos from your phone and we build galleries by service and town. We can add new jobs as you finish them.'],
    ['Can the site target only the towns I serve?', 'Yes. We build a page for each town you cover and set up local SEO for those areas, so quote requests come from close to home.'],
  ],
}

const SERVICES = {
  '/services/website-design': 'Website Design for Local Service Businesses',
  '/services/local-seo': 'Local SEO Services',
  '/services/landing-pages': 'Landing Page Design',
  '/services/ecommerce-development': 'E-commerce Development',
  '/services/website-maintenance': 'Website Maintenance',
  '/services/branding-graphic-design': 'Branding and Graphic Design',
  '/services/ai-automation': 'AI Automation',
  '/services/ui-ux-design': 'UI/UX Design',
}

function schemaFor(route, meta) {
  const url = urlFor(route)
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'PixelXero',
      url: `${SITE}/`,
      logo: OG_IMAGE,
      description:
        'PixelXero is a website design and local SEO agency for local service businesses in the US and UK. Affordable small business web design from $599 one-time, with a $199/month Growth Plan (first month free with a new website).',
      email: 'mubashir6332@gmail.com',
      foundingDate: '2022-09',
      founder: { '@type': 'Person', name: 'Mubashir Hussain', jobTitle: 'Founder & CEO' },
      areaServed: ['US', 'GB'],
      knowsAbout: [
        'Website design for local service businesses',
        'Small business web design',
        'Local SEO services',
        'Google Business Profile optimization',
        'Landing page design',
        'E-commerce development',
        'Website maintenance',
        'Branding and graphic design',
        'AI automation',
        'UI/UX design',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'mubashir6332@gmail.com',
        url: `${SITE}/contact`,
        availableLanguage: 'en',
      },
      sameAs: [
        'https://www.linkedin.com/in/mubashiruix',
        'https://www.behance.net/mubashiruix',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'PixelXero',
      url: `${SITE}/`,
      inLanguage: 'en',
      description: meta.description,
      publisher: { '@id': `${SITE}/#organization` },
    },
  ]

  if (route !== '/') {
    const parts = route.split('/').filter(Boolean)
    const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }]
    let acc = ''
    parts.forEach((part, index) => {
      acc += `/${part}`
      const name =
        index === parts.length - 1
          ? meta.title.replace(/\s*\|.*$/, '')
          : part.replaceAll('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      crumbs.push({ '@type': 'ListItem', position: index + 2, name, item: urlFor(acc) })
    })
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs })
  }

  if (route === '/') {
    graph.push({
      '@type': 'Service',
      '@id': `${SITE}/#service`,
      name: 'Affordable Website Design and Local SEO for Local Businesses',
      serviceType: 'Website design and local SEO for small businesses',
      description: meta.description,
      url,
      provider: { '@id': `${SITE}/#organization` },
      areaServed: ['US', 'GB'],
      audience: { '@type': 'BusinessAudience', audienceType: 'Local service businesses' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'PixelXero packages',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Business website',
            description:
              'Custom website for a local service business, fixed price in writing, domain and hosting free in year one, live in about 4 weeks. You own the site and domain.',
            price: '599',
            priceCurrency: 'USD',
            url: `${SITE}/pricing`,
          },
          {
            '@type': 'Offer',
            name: 'Growth Plan (local SEO)',
            description:
              'Monthly local SEO and Google Business Profile work so nearby customers find and call the business. First month free with a new website, month to month.',
            price: '199',
            priceCurrency: 'USD',
            url: `${SITE}/pricing`,
          },
        ],
      },
    })
  }

  if (SERVICES[route]) {
    graph.push({
      '@type': 'Service',
      name: SERVICES[route],
      description: meta.description,
      url,
      provider: { '@id': `${SITE}/#organization` },
      areaServed: ['US', 'GB'],
    })
  }

  if (route.startsWith('/blog/')) {
    graph.push({
      '@type': 'Article',
      headline: meta.title,
      description: meta.description,
      url,
      mainEntityOfPage: url,
      author: { '@id': `${SITE}/#organization` },
      publisher: { '@id': `${SITE}/#organization` },
    })
  }

  if (FAQ[route]) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ[route].map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

function headFor(route, meta) {
  const url = urlFor(route)
  const robots = meta.noindex ? 'noindex, nofollow' : 'index, follow'
  return [
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${route.startsWith('/blog/') ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="PixelXero" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${JSON.stringify(schemaFor(route, meta))}</script>`,
  ].join('\n    ')
}

function render(template, route, meta) {
  let html = template
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${esc(meta.description)}" />`,
  )
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
  )
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
  )
  // Drop shell copies of tags headFor provides, so no route carries duplicates.
  html = html
    .replace(/\s*<link rel="canonical"[^>]*\/>/g, '')
    .replace(/\s*<meta name="robots"[^>]*\/>/g, '')
    .replace(/\s*<meta property="og:(type|site_name|url|image)"[^>]*\/>/g, '')
    .replace(/\s*<meta name="twitter:[^"]*"[^>]*\/>/g, '')
  html = html.replace('</head>', `    ${headFor(route, meta)}\n  </head>`)
  return html
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html does not look like the SPA shell; aborting prerender')
}

const routes = Object.keys(SEO)
for (const route of routes) {
  const html = render(template, route, SEO[route])
  if (route === '/') {
    await writeFile(path.join(dist, 'index.html'), html)
  } else {
    const dir = path.join(dist, route.slice(1))
    await mkdir(dir, { recursive: true })
    await writeFile(path.join(dir, 'index.html'), html)
  }
}

// Real 404 page: same shell (the app renders the NotFound page for unknown
// routes), noindex, no canonical to a fake URL.
const notFound = {
  title: 'Page Not Found | PixelXero',
  description: 'This page does not exist. See PixelXero website design and local SEO services for local businesses, or get a free website and SEO audit.',
  noindex: true,
}
await writeFile(path.join(dist, '404.html'), render(template, '/404', notFound))

console.log(`Prerendered ${routes.length} routes + 404.html`)
