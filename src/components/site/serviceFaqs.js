/** FAQ items shared by the service pages. Each page can pass its own list to Faq. */
export const serviceFaqs = [
  {
    question: 'Which service do I need first?',
    answer: 'Most local businesses start with the website, because it is the base for everything else. If you already have a good site, we start with local SEO.',
  },
  {
    question: 'Can I buy only one service?',
    answer: 'Yes. Many clients start with the website only. You can add local SEO or landing pages later, when you are ready.',
  },
  {
    question: 'How much does it cost?',
    answer: 'A website starts at $599, paid once. The Growth Plan is $199 a month and is optional.',
  },
  {
    question: 'Do you work in my industry?',
    answer: 'We build websites for local service businesses such as roofers, plumbers, dentists and law firms. Tell us your trade and we will show you examples.',
  },
  {
    question: 'Who will I talk to?',
    answer: 'You talk to the team that builds your site. Mubashir reads every request personally.',
  },
  {
    question: 'Do I have to sign a long contract?',
    answer: 'No. You pay once for the website and you own it. If you add the Growth Plan, you can stop it at any time.',
  },
]

/**
 * FAQ items shown on the services hub page: the shared service questions plus
 * one question per service. Also used for FAQPage schema in scripts/prerender.mjs.
 */
export const servicesHubFaqs = [
  ...serviceFaqs,
  {
    question: 'What does your website design service include?',
    answer: 'A custom, mobile-first website with a page for every service and town, all copywriting included, SEO set up from day one, and leads sent to your email and WhatsApp. Most sites go live in about 4 weeks.',
  },
  {
    question: 'What is local SEO, and why does my business need it?',
    answer: 'Local SEO helps nearby customers find you on Google Maps, Google Search and AI answers when they search for your service in your town. It is how local businesses get calls without paying for every click.',
  },
  {
    question: 'Do you set up my Google Business Profile?',
    answer: 'Yes, Google Business Profile work is part of the Growth Plan, together with local SEO for every town you serve. Your listing, services and areas are set up so customers can call you straight from Maps.',
  },
  {
    question: 'What is a landing page, and when do I need one?',
    answer: 'A landing page is one focused page built for a single service or offer, with one clear action like calling or requesting a quote. It works well for ads and seasonal offers, and the Growth Plan includes landing pages when you need them.',
  },
  {
    question: 'Can you build an online store for my business?',
    answer: 'Yes. Our e-commerce development covers clear product pages, secure payments and a short checkout, so customers can buy without friction. You get a fixed price in writing before we start.',
  },
  {
    question: 'What does website maintenance cover?',
    answer: 'Updates, backups, security checks and small edits, handled month after month so your site stays fast and safe. Maintenance is included in the Growth Plan, which is $199 a month with the first month free on a new website.',
  },
  {
    question: 'Can you design my logo and branding?',
    answer: 'Yes. Our branding and graphic design service covers your logo, colours and the design your customers see everywhere, so your business looks established and trustworthy from the first look.',
  },
  {
    question: 'What can AI automation do for a local business?',
    answer: 'It can reply to new enquiries in seconds, follow up with people who asked for a quote, and ask happy customers for reviews, even when you are busy on a job.',
  },
  {
    question: 'Do you design apps and dashboards too?',
    answer: 'Yes. Our UI/UX design service covers websites, dashboards and apps designed in Figma, with screens people understand at a glance.',
  },
]
