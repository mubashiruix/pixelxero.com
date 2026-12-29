// Single source of truth for page SEO. Used by the app at runtime and by
// scripts/prerender.mjs at build time, so raw HTML and the live page agree.
export const SITE = 'https://pixelxero.com'

// Focus keyword, SEO title (50-60 chars) and meta description (140-160 chars) for every page.
export const SEO = {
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
    title: 'Website Design, Local SEO & More Services | PixelXero',
    description: 'Website design, local SEO, e-commerce, maintenance, branding, AI automation and UI/UX for local businesses. One team, fixed price. Get a free audit.',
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
  '/services/ecommerce-development': {
    focusKeyword: 'e-commerce development services',
    title: 'E-commerce Development Services for Small Businesses',
    description: 'E-commerce development for small businesses: clear product pages, secure payments and a short checkout. Fixed price in writing. Get a free store check.',
  },
  '/services/website-maintenance': {
    focusKeyword: 'website maintenance services',
    title: 'Website Maintenance Services That Keep Your Site Safe',
    description: 'Website maintenance services: updates, backups, security checks and small edits done for you. Month to month, no long contract. Get a free site check.',
  },
  '/services/branding-graphic-design': {
    focusKeyword: 'branding and graphic design services',
    title: 'Branding and Graphic Design Services That Build Trust',
    description: 'Branding and graphic design for local businesses: logo, colours, cards and social kit that make you look established. Fixed price. Get a free brand check.',
  },
  '/services/ai-automation': {
    focusKeyword: 'AI automation services',
    title: 'AI Automation Services for Small Businesses | PixelXero',
    description: 'AI automation for small businesses: instant lead replies, review requests and follow-ups that save hours every week. Fixed price. Get a free workflow check.',
  },
  '/services/ui-ux-design': {
    focusKeyword: 'UI/UX design services',
    title: 'UI/UX Design Services for Websites and Apps | PixelXero',
    description: 'UI/UX design services for websites, dashboards and apps. Clean Figma screens people understand at a glance. Fixed price in writing. Get a free screen review.',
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
  '/industries/electricians': {
    focusKeyword: 'websites for electricians',
    title: 'Websites for Electricians That Get Calls | PixelXero',
    description: 'Websites and local SEO for electricians from $599 one-time. Fixed price in writing, free audit, reply in 1 business day, live in about 4 weeks.',
  },
  '/industries/med-spas': {
    focusKeyword: 'websites for med spas',
    title: 'Websites for Med Spas That Fill the Diary | PixelXero',
    description: 'Websites and local SEO for med spas from $599 one-time. Treatment pages, easy booking and a free audit. Reply in 1 business day, no long contracts.',
  },
  '/industries/landscapers': {
    focusKeyword: 'websites for landscapers',
    title: 'Websites for Landscapers That Get Calls | PixelXero',
    description: 'Websites and local SEO for landscapers from $599 one-time. Before and after galleries, service area pages and a free audit. Reply in 1 business day.',
  },
  '/blog/how-much-does-local-seo-cost': {
    focusKeyword: 'how much does local SEO cost',
    title: 'How Much Does Local SEO Cost for a Small Business?',
    description: 'See what local SEO should cost, what the monthly work should include, and which promises to avoid. PixelXero Growth Plan is $199 a month, no long contract.',
  },
  '/blog/how-to-get-more-google-reviews': {
    focusKeyword: 'how to get more Google reviews',
    title: 'How to Get More Google Reviews Without Breaking Rules',
    description: 'Learn how to get more Google reviews the right way: ask at the right time, send a direct link, and reply to every review. Simple steps for local owners.',
  },
  '/thank-you': {
    focusKeyword: 'thank you',
    title: 'Thank You | PixelXero',
    description: 'Thank you for contacting PixelXero. We reply within 1 business day with clear next steps for your free website and SEO audit.',
    noindex: true,
  },
}

