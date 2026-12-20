import imgWebDesign from '../../assets/images/services/svc-web-design.webp'
import imgLanding from '../../assets/images/services/svc-landing.webp'
import imgLocalSeo from '../../assets/images/services/svc-local-seo.webp'
import imgTour from '../../assets/images/services/svc-hero-tour.webp'
import imgMembership from '../../assets/images/services/svc-hero-membership.webp'
import imgFixedPrice from '../../assets/images/services/step-fixed-price.webp'

// Honest proof cards: real work anyone can open, and what working with
// PixelXero looks like. No client reviews are shown until real ones exist.
export const reviews = [
  {
    name: 'Mockup first',
    role: 'See your new homepage before you pay',
    quote: 'We design your new homepage first. You only pay if you like it. That is how every project starts.',
    href: '/contact#free-audit',
    linkLabel: 'Get a free audit',
    photo: imgWebDesign,
  },
  {
    name: 'XYZ Estimating',
    role: 'Brand and website case study',
    quote: 'A full brand and website case study on Behance, with the live design you can click through.',
    href: 'https://www.behance.net/gallery/260115353/XYZ-Estimating-Brand-Website-Case-Study-by-Mubashir',
    linkLabel: 'Open the case study',
    photo: imgLanding,
  },
  {
    name: 'AI Coach',
    role: 'App design case study',
    quote: 'Nineteen screens of app design work on Behance, with links to the live app and the design file.',
    href: 'https://www.behance.net/gallery/260230885',
    linkLabel: 'Open the case study',
    photo: imgMembership,
  },
  {
    name: 'Palmer Estimating',
    role: 'Live estimating website',
    quote: 'A live estimating services website that asks for a sample quote right up front. Open it and judge for yourself.',
    href: 'https://palmerestimating.com',
    linkLabel: 'Visit the live site',
    photo: imgLocalSeo,
  },
  {
    name: 'Up Estimating',
    role: 'Designed and developed by Mubashir',
    quote: 'A construction estimating site built around a free quote and a plan upload. The live build is open to view.',
    href: 'https://up-estimating-16.vercel.app/',
    linkLabel: 'Visit the live build',
    photo: imgTour,
  },
  {
    name: 'One fixed price',
    role: '$599 website, $199 a month Growth',
    quote: 'Clear price from the start and no pushy sales talk. The full pricing is on one page, in plain words.',
    href: '/pricing',
    linkLabel: 'See pricing',
    photo: imgFixedPrice,
  },
]
