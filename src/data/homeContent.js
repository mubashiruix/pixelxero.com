/*
 * All text on the home page lives here, so copy can change
 * without touching components. Copy was read from the design
 * screenshot and should be checked against the Figma file.
 */

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  badge: 'Trusted by local businesses across the country',
  titleLine1: 'We Help Local Businesses',
  titleHighlight: 'Get More Customers',
  description:
    'Websites and local SEO that help your business show up on Google, look trusted, and turn visitors into calls and quote requests.',
  primaryCta: { label: 'Get a free website audit', href: '#audit' },
  secondaryCta: { label: 'See our work', href: '#work' },
  highlights: [
    { title: 'Fast delivery', text: 'Live in 14 days' },
    { title: 'Built to convert', text: 'Clear calls to action' },
    { title: 'Local SEO ready', text: 'Found in your area' },
  ],
}

export const quickCheck = {
  title: 'Get your free website check',
  description: 'Tell us about your business and we will review your site within 24 hours.',
  fields: [
    { name: 'businessName', label: 'Business name', placeholder: 'Your business' },
    { name: 'email', label: 'Email', placeholder: 'you@company.com', type: 'email' },
    { name: 'phone', label: 'Phone', placeholder: '(555) 000-0000', type: 'tel' },
  ],
  submitLabel: 'Get my free check',
}

export const clientLogos = ['Roofing Pro', 'Plumb Co', 'HVAC Works', 'Electric Plus', 'Green Lawn', 'Clean Crew']

export const services = {
  eyebrow: 'What we do',
  title: 'Everything you need to',
  titleHighlight: 'get found and get calls.',
  items: [
    {
      title: 'Website design',
      text: 'A fast, mobile friendly site that explains your services and makes it easy to request a quote.',
      image: 'websiteDesign',
    },
    {
      title: 'Local SEO',
      text: 'We set up your Google Business Profile and local pages so customers nearby can find you.',
      image: 'localSeo',
    },
    {
      title: 'Lead capture',
      text: 'Forms, phone buttons and booking tools placed where visitors are ready to act.',
      image: 'leadCapture',
    },
  ],
  cta: { label: 'See all services', href: '#services' },
}

export const industries = {
  eyebrow: 'Industries',
  title: 'Websites for',
  titleHighlight: 'every kind of local business.',
  tags: [
    'Roofing',
    'Plumbing',
    'Electricians',
    'HVAC',
    'Landscaping',
    'Cleaning',
    'Auto repair',
    'Dentists',
    'Contractors',
    'Real estate',
    'Restaurants',
    'Salons',
    'Fitness',
    'Lawyers',
  ],
  banner: {
    title: 'More roof jobs, from your own town.',
    points: [
      'Show up when people search near you',
      'Get more calls and quote requests',
      'Look trustworthy on every device',
      'Track leads from one dashboard',
    ],
    cta: { label: 'Get a free roofing website', href: '#audit' },
  },
}

export const showcase = {
  eyebrow: 'Our work',
  title: 'Websites made to bring in work,',
  titleHighlight: 'not just look nice.',
  feature: {
    title: 'A homepage that turns visitors into quote requests.',
    points: [
      'Clear headline and service list above the fold',
      'Quote form on every page',
      'Reviews and project photos near the call to action',
    ],
    tags: ['Mobile first', 'Fast loading', 'SEO ready'],
  },
  thumbnails: [
    { label: 'Roofing site', tag: 'Roofing' },
    { label: 'Plumbing site', tag: 'Plumbing' },
    { label: 'Electrician site', tag: 'Electrical' },
    { label: 'Landscaping site', tag: 'Landscaping' },
  ],
}

export const steps = {
  eyebrow: 'How it works',
  title: 'Four simple steps to',
  titleHighlight: 'more customers.',
  subtitle: 'Most projects go live within two weeks of your first call.',
  items: [
    { title: 'Free check', text: 'We review your current site and Google listing for quick wins.' },
    { title: 'Fixed price', text: 'You get one clear price and scope before any work starts.' },
    { title: 'We build it', text: 'We design and build your site, then you review every step.' },
    { title: 'Go live', text: 'We launch, connect your forms and show you how to track leads.' },
  ],
  cta: { label: 'Start with a free check', href: '#audit' },
}

export const auditCta = {
  title: 'Find out what is costing you customers.',
  description:
    'Send us your website and we will show you the issues that keep people from calling you.',
  points: [
    'Slow pages and broken mobile layout',
    'Missing calls to action and contact details',
    'Local search gaps compared to your competitors',
  ],
  fields: [
    { name: 'name', label: 'Your name', placeholder: 'Full name' },
    { name: 'email', label: 'Email', placeholder: 'you@company.com', type: 'email' },
    { name: 'website', label: 'Website', placeholder: 'https://yoursite.com' },
  ],
  submitLabel: 'Send my free audit',
}

export const testimonials = {
  eyebrow: 'Reviews',
  title: 'Local business owners',
  titleHighlight: 'love working with us.',
  subtitle: 'Real feedback from owners we have helped.',
  ratings: [
    { source: 'Google', score: '5.0' },
    { source: 'Trustpilot', score: '4.9' },
  ],
  featured: {
    quote: 'Our phone started ringing the week the new site went live. Best investment we made this year.',
    name: 'Mark Thompson',
    role: 'Owner, Thompson Roofing',
  },
  items: [
    {
      quote: 'They explained everything clearly and delivered on time. The site looks great on phones too.',
      name: 'Sarah Mitchell',
      role: 'Owner, Mitchell Plumbing',
    },
    {
      quote: 'Our local search results improved within a month. We now get quote requests every week.',
      name: 'Daniel Brooks',
      role: 'Manager, Brooks Electric',
    },
  ],
  cta: { label: 'Get a free audit', href: '#audit' },
}

export const team = {
  eyebrow: 'Our team',
  title: 'Meet the people',
  titleHighlight: 'who build your website.',
  members: [
    { name: 'Team member', role: 'Designer' },
    { name: 'Team member', role: 'Developer' },
    { name: 'Team member', role: 'SEO specialist' },
    { name: 'Team member', role: 'Project manager' },
    { name: 'Team member', role: 'Copywriter' },
  ],
}

export const pricing = {
  eyebrow: 'Pricing',
  title: 'Simple pricing.',
  titleHighlight: 'No long contracts.',
  subtitle: 'Pick the plan that fits your business. Cancel any time.',
  plans: [
    {
      name: 'Website',
      badge: 'Most popular',
      price: '$599',
      period: 'one time',
      description: 'A complete business website, ready to bring in calls.',
      features: [
        'Up to 6 pages',
        'Mobile friendly design',
        'Contact and quote forms',
        'Basic local SEO setup',
      ],
      cta: { label: 'Get my website', href: '#audit' },
      highlighted: true,
    },
    {
      name: 'Growth',
      badge: null,
      price: '$199',
      period: 'per month',
      description: 'Ongoing help to keep your site and local rankings growing.',
      features: [
        'Monthly SEO updates',
        'Google Business Profile posts',
        'Monthly reporting',
        'Priority support',
      ],
      cta: { label: 'Start growing', href: '#audit' },
      highlighted: false,
    },
  ],
}

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions owners',
  titleHighlight: 'ask us.',
  subtitle: 'Still have a question? Reach out and we will help.',
  items: [
    {
      question: 'How long does a website take?',
      answer: 'Most local business websites go live within two weeks after we receive your content.',
    },
    {
      question: 'Do I need to write the content?',
      answer: 'No. We help with the copy and ask you for the details only we can provide.',
    },
    {
      question: 'Will my site work on phones?',
      answer: 'Yes. Every site is designed mobile first and tested on common phone sizes.',
    },
    {
      question: 'Do I own my website?',
      answer: 'Yes. You own the site, the domain and the content once the project is paid for.',
    },
    {
      question: 'Do you offer hosting?',
      answer: 'Yes, we can host your site and handle updates, or hand it over to your own host.',
    },
  ],
  contact: {
    title: 'Still have questions?',
    text: 'Chat with our team or book a call.',
    actions: [
      { label: 'Message us', href: '#audit' },
      { label: 'Book a call', href: '#audit' },
    ],
  },
}

export const freeReview = {
  eyebrow: 'Free review',
  title: 'Let us look at your website.',
  titleHighlight: 'It is free.',
  description: 'Share your website and we will send you a short list of fixes you can act on today.',
  contact: [
    { label: 'Email', value: 'hello@pixelxero.com' },
    { label: 'Phone', value: '+1 (555) 000-0000' },
    { label: 'Address', value: '123 Main Street, Your City' },
  ],
  fields: [
    { name: 'name', label: 'Name', placeholder: 'Your name' },
    { name: 'email', label: 'Email', placeholder: 'you@company.com', type: 'email' },
    { name: 'website', label: 'Website URL', placeholder: 'https://yoursite.com' },
    { name: 'phone', label: 'Phone', placeholder: '(555) 000-0000', type: 'tel' },
  ],
  submitLabel: 'Get my free review',
}

export const finalCta = {
  title: 'Ready to be the business customers call first?',
  cta: { label: 'Get your free website audit', href: '#audit' },
}

export const footer = {
  description: 'Websites and local SEO for businesses that want more calls and more customers.',
  columns: [
    {
      title: 'Services',
      links: [
        { label: 'Website design', href: '#services' },
        { label: 'Local SEO', href: '#services' },
        { label: 'Lead capture', href: '#services' },
      ],
    },
    {
      title: 'Industries',
      links: [
        { label: 'Roofing', href: '#industries' },
        { label: 'Plumbing', href: '#industries' },
        { label: 'Electricians', href: '#industries' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Our work', href: '#work' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} pixelxero.com. All rights reserved.`,
  legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
  ],
}
