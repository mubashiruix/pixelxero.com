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
 * Electricians, med spas and landscapers photos: real Pexels photos
 * (Pexels License, free commercial use, no attribution required).
 * Source IDs are in each image URL: images.pexels.com/photos/<id>/,
 * source page https://www.pexels.com/photo/<id>/.
 *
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
{
    slug: 'electricians',
    name: 'Electricians',
    eyebrow: 'Electricians · Websites & local SEO',
    title: ['Websites for Electricians', 'That Get the Calls'],
    intro: 'When the power goes out or a panel starts buzzing, people search on their phone and call the electrician they find first.',
    heroImage: 'https://images.pexels.com/photos/8005395/pexels-photo-8005395.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroImageAlt: 'Electrician in a yellow hard hat working on an open electrical panel',
    offerChip: 'Free safety check offer',
    offer: { title: 'From $599 one-time', text: 'Fixed price in writing.' },
    trust: [
      { title: 'From $599 one-time', text: 'Fixed price in writing.' },
      { title: 'You own your website', text: 'No long contract.' },
      { title: 'Reply in 1 business day', text: 'Free audit first.' },
    ],
    problems: {
      eyebrow: 'Where electricians lose work online',
      title: 'Three problems only this trade feels',
      items: [
        { image: 'https://images.pexels.com/photos/17842834/pexels-photo-17842834.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Electrician in safety gear diagnosing faults inside an open electrical panel', title: 'Emergency calls go to whoever shows first.', text: 'No power, a sparking outlet, a breaker that keeps tripping. That search happens on a phone, and the job goes to the name in the map results.' },
        { image: 'https://images.pexels.com/photos/27355830/pexels-photo-27355830.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Homeowner plugging an electric car into a wall-mounted home EV charger', title: 'Your licence is buried, or missing.', text: 'Before anyone lets you touch their panel, they check you are licensed and insured. If that proof is hard to find, they call someone else.' },
        { image: 'https://images.pexels.com/photos/4792521/pexels-photo-4792521.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Electrician installing a new ceiling light fitting in a home', title: 'The good jobs have no page.', text: 'Panel upgrades, EV chargers, generators and rewiring are searched by name. One page that says "electrical services" does not answer any of them.' },
      ],
    },
    build: {
      eyebrow: 'What we build',
      title: 'What we build for electricians',
      items: [
        { image: 'https://images.pexels.com/photos/22129776/pexels-photo-22129776.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Portable generator connected to a house for backup power', title: 'A page for every job you want', text: 'Panel upgrades, EV charger installs, generators, lighting and safety checks. Each page answers the exact search, in plain words.' },
        { image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Close-up of a neat residential circuit breaker panel', title: 'Found on Google Maps', text: 'Google Business Profile, reviews and local SEO, so "electrician near me" and "emergency electrician" find you first.' },
        { image: 'https://images.pexels.com/photos/5708710/pexels-photo-5708710.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Homeowner calling an electrician on his mobile phone at home', title: 'Trust, right up front', text: 'Licence, insurance, service area and photos of clean panel work. The proof a homeowner looks for before they call.' },
        { image: 'https://images.pexels.com/photos/8005400/pexels-photo-8005400.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Licensed electrician portrait beside electrical equipment', title: 'Calls, day and night', text: 'Click-to-call that stays visible on phones, a clear emergency option, and a short form for quotes and safety checks.' },
      ],
    },
    work: {
      eyebrow: 'Our work',
      image: 'https://images.pexels.com/photos/7214467/pexels-photo-7214467.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Finished modern living room and kitchen with new lighting installed',
      title: 'Websites built for the trades',
      tags: ['Electricians', 'Websites'],
      text: 'Websites and local SEO for local service businesses. Clear services, clear pricing, and an easy way to call.',
      url: 'pixelxero.com',
      note: 'Ask us about our work on your review call.',
      cta: 'See our work',
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Four simple steps to more customers.',
      intro: 'About 2 hours of your time. We do the rest.',
      items: [
        { day: 'Day 1-2', title: 'Free check', text: 'We review your website, Google Business Profile and top 3 competitors.' },
        { day: 'Day 3', title: 'Fixed price', text: 'One price in writing. Nothing starts until you say yes.' },
        { day: 'Weeks 1-3', title: 'We build it', text: 'We write, design and build every page. You approve each page.' },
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
          sub: 'per month, first month free with a new website.',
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
        { q: 'How much does a website for electricians cost?', a: 'Websites start at $599, one-time. You get a fixed price in writing before we start, and the website is yours.' },
        { q: 'How long does it take to go live?', a: 'Most sites go live in about 4 weeks. Free check in 2 days, fixed price on Day 3, then we build.' },
        { q: 'Can the site bring in emergency calls?', a: 'It helps people find you and call fast. An emergency page, click-to-call on every page, and a Google listing set up for "emergency electrician" searches in your towns.' },
        { q: 'Do you write the service pages?', a: 'Yes, all copy is included. Panel upgrades, EV chargers, generators, rewiring and more. You approve every page before it goes live.' },
      ],
    },
    audit: {
      title: 'Find out what is costing you calls',
      intro: 'We review your website, your Google listing and your top 3 competitors, and reply within 1 business day.',
      formTitle: 'Get your free website check',
      cta: 'Get my free audit',
      note: 'Free · No obligation · Reply in 1 business day · Your details stay private',
    },
  },
  {
    slug: 'med-spas',
    name: 'Med Spas',
    eyebrow: 'Med Spas · Websites & local SEO',
    title: ['Websites for Med Spas', 'That Fill the Diary'],
    intro: 'People search for a treatment, compare two or three clinics, and book with the one that feels clean, clear and easy.',
    heroImage: 'https://images.pexels.com/photos/6628520/pexels-photo-6628520.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroImageAlt: 'Calm med spa treatment room with a treatment bed by a large window',
    offerChip: 'New client consultation offer',
    offer: { title: 'From $599 one-time', text: 'Fixed price in writing.' },
    trust: [
      { title: 'From $599 one-time', text: 'Fixed price in writing.' },
      { title: 'You own your website', text: 'No long contract.' },
      { title: 'Reply in 1 business day', text: 'Free audit first.' },
    ],
    problems: {
      eyebrow: 'Where med spas lose bookings online',
      title: 'Three problems only this trade feels',
      items: [
        { image: 'https://images.pexels.com/photos/3985361/pexels-photo-3985361.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Client receiving a facial treatment in a bright med spa clinic', title: 'Quiet days, while others take the bookings.', text: 'A client searches for a treatment in your town and books with the clinic that shows a clear price guide and a booking button. If yours does not, the diary stays empty.' },
        { image: 'https://images.pexels.com/photos/7195809/pexels-photo-7195809.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Clean modern med spa reception desk and waiting area', title: 'Every treatment is buried in one list.', text: 'Injectables, facials and laser treatments are each searched by name. One long services page cannot answer all of those searches.' },
        { image: 'https://images.pexels.com/photos/3985294/pexels-photo-3985294.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Aesthetician consulting with a client in a modern treatment clinic', title: 'Trust decides, and stock photos do not build it.', text: 'Clients want to see your real clinic, your team and their credentials. A site full of stock images asks them to take a risk.' },
      ],
    },
    build: {
      eyebrow: 'What we build',
      title: 'What we build for med spas',
      items: [
        { image: 'https://images.pexels.com/photos/4491493/pexels-photo-4491493.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Woman booking a med spa appointment on her phone', title: 'A page for every treatment', text: 'What the treatment is, who it suits, what the visit involves, and how to book. Plain, honest copy with no medical claims.' },
        { image: 'https://images.pexels.com/photos/4586727/pexels-photo-4586727.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Practitioner performing a laser facial treatment on a client', title: 'Booking without phone tag', text: 'A booking button on every page, linked to your booking system, plus a simple consultation form for new clients.' },
        { image: 'https://images.pexels.com/photos/7031707/pexels-photo-7031707.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Premium spa relaxation lounge with white chaise loungers', title: 'Found on Google Maps', text: 'Google Business Profile, reviews and local SEO, so treatment searches in your town find your clinic first.' },
        { image: 'https://images.pexels.com/photos/7796990/pexels-photo-7796990.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Amber glass skincare product bottles arranged on a light surface', title: 'A calm, premium look', text: 'Real photos of your clinic and team, clear offers, and gift cards or memberships if you sell them. Clean design that matches your prices.' },
      ],
    },
    work: {
      eyebrow: 'Our work',
      image: 'https://images.pexels.com/photos/3765034/pexels-photo-3765034.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Happy med spa client in a white robe smiling after her treatment',
      title: 'Websites built for local clinics',
      tags: ['Med Spas', 'Websites'],
      text: 'Websites and local SEO for local service businesses. Clear services, clear pricing, and an easy way to book.',
      url: 'pixelxero.com',
      note: 'Ask us about our work on your review call.',
      cta: 'See our work',
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Four simple steps to more customers.',
      intro: 'About 2 hours of your time. We do the rest.',
      items: [
        { day: 'Day 1-2', title: 'Free check', text: 'We review your website, Google Business Profile and top 3 competitors.' },
        { day: 'Day 3', title: 'Fixed price', text: 'One price in writing. Nothing starts until you say yes.' },
        { day: 'Weeks 1-3', title: 'We build it', text: 'We write, design and build every page. You approve each page.' },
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
          sub: 'per month, first month free with a new website.',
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
        { q: 'How much does a med spa website cost?', a: 'Websites start at $599, one-time. You get a fixed price in writing before we start, and the website is yours.' },
        { q: 'How long does it take to go live?', a: 'Most sites go live in about 4 weeks. Free check in 2 days, fixed price on Day 3, then we build.' },
        { q: 'Can clients book online from the site?', a: 'Yes. We link the booking buttons to your booking system, so clients can book a treatment or consultation without calling.' },
        { q: 'Will the treatment pages make medical claims?', a: 'No. We write plain, honest copy about each treatment and what the visit involves. No results are promised, and you approve every page.' },
      ],
    },
    audit: {
      title: 'Find out what is costing you bookings',
      intro: 'We review your website, your Google listing and your top 3 competitors, and reply within 1 business day.',
      formTitle: 'Get your free website check',
      cta: 'Get my free audit',
      note: 'Free · No obligation · Reply in 1 business day · Your details stay private',
    },
  },
  {
    slug: 'landscapers',
    name: 'Landscapers',
    eyebrow: 'Landscapers · Websites & local SEO',
    title: ['Websites for Landscapers', 'That Get the Calls'],
    intro: 'Homeowners judge a landscaper by the yards and gardens they can see. If your best work is only on your phone, it is not selling the next job.',
    heroImage: 'https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroImageAlt: 'Luxury home with professionally landscaped garden and lawn',
    offerChip: 'Free quote offer',
    offer: { title: 'From $599 one-time', text: 'Fixed price in writing.' },
    trust: [
      { title: 'From $599 one-time', text: 'Fixed price in writing.' },
      { title: 'You own your website', text: 'No long contract.' },
      { title: 'Reply in 1 business day', text: 'Free audit first.' },
    ],
    problems: {
      eyebrow: 'Where landscapers lose work online',
      title: 'Three problems only this trade feels',
      items: [
        { image: 'https://images.pexels.com/photos/5163432/pexels-photo-5163432.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Landscaper pushing a lawn mower across a sunny residential lawn', title: 'Busy in spring, quiet the rest of the year.', text: 'Cleanups, mowing, planting, leaf removal. Each season is searched by name. A site that only talks about one season misses the other three.' },
        { image: 'https://images.pexels.com/photos/4207910/pexels-photo-4207910.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Hands planting a young seedling into garden soil', title: 'No before and after proof.', text: 'This trade sells on pictures. Without a gallery of finished work, a homeowner has no reason to pick you over the next name.' },
        { image: 'https://images.pexels.com/photos/14096715/pexels-photo-14096715.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Plant-filled backyard patio with outdoor lounge seating', title: 'Calls from too far away.', text: 'Drive time eats your profit. Without clear service area pages, you get quotes an hour away and miss the streets near you.' },
      ],
    },
    build: {
      eyebrow: 'What we build',
      title: 'What we build for landscapers',
      items: [
        { image: 'https://images.pexels.com/photos/9620215/pexels-photo-9620215.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Worker clearing fallen autumn leaves from a yard with a leaf blower', title: 'Before and after galleries', text: 'Your best work, organised by service and town. The proof a homeowner checks before they ask for a quote.' },
        { image: 'https://images.pexels.com/photos/7587877/pexels-photo-7587877.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Finished landscaped backyard with manicured lawn and mature trees', title: 'A page for every service and season', text: 'Lawn care, planting, patios, cleanups and seasonal work. Each page answers the exact search, all year round.' },
        { image: 'https://images.pexels.com/photos/24595771/pexels-photo-24595771.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Landscaper trimming a dense green hedge with an electric hedge trimmer', title: 'Service area pages that rank', text: 'A page for every town you serve, plus Google Business Profile and local SEO, so "landscaper near me" finds you first.' },
        { image: 'https://images.pexels.com/photos/4079768/pexels-photo-4079768.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Landscaper in uniform edging grass with a string trimmer', title: 'Quote requests made easy', text: 'Click-to-call on phones, and a short form that asks for the address, the job, and photos of the yard or garden.' },
      ],
    },
    work: {
      eyebrow: 'Our work',
      image: 'https://images.pexels.com/photos/5524167/pexels-photo-5524167.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Suburban home exterior with lush green lawn and landscaped front yard at dusk',
      title: 'Websites built for the trades',
      tags: ['Landscapers', 'Websites'],
      text: 'Websites and local SEO for local service businesses. Clear services, clear pricing, and an easy way to ask for a quote.',
      url: 'pixelxero.com',
      note: 'Ask us about our work on your review call.',
      cta: 'See our work',
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Four simple steps to more customers.',
      intro: 'About 2 hours of your time. We do the rest.',
      items: [
        { day: 'Day 1-2', title: 'Free check', text: 'We review your website, Google Business Profile and top 3 competitors.' },
        { day: 'Day 3', title: 'Fixed price', text: 'One price in writing. Nothing starts until you say yes.' },
        { day: 'Weeks 1-3', title: 'We build it', text: 'We write, design and build every page. You approve each page.' },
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
          sub: 'per month, first month free with a new website.',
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
        { q: 'How much does a website for landscapers cost?', a: 'Websites start at $599, one-time. You get a fixed price in writing before we start, and the website is yours.' },
        { q: 'How long does it take to go live?', a: 'Most sites go live in about 4 weeks. Free check in 2 days, fixed price on Day 3, then we build.' },
        { q: 'Can you show my before and after photos?', a: 'Yes. Send us the photos from your phone and we build galleries by service and town. We can add new jobs as you finish them.' },
        { q: 'Can the site target only the towns I serve?', a: 'Yes. We build a page for each town you cover and set up local SEO for those areas, so quote requests come from close to home.' },
      ],
    },
    audit: {
      title: 'Find out what is costing you customers',
      intro: 'We review your website, your Google listing and your top 3 competitors, and reply within 1 business day.',
      formTitle: 'Get your free website check',
      cta: 'Get my free audit',
      note: 'Free · No obligation · Reply in 1 business day · Your details stay private',
    },
  },,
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
