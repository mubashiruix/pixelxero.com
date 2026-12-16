import imgImageRoofing from '../../assets/images/figma/ffe23.webp'
import imgHvacHeating from '../../assets/images/industries/hvac-heating/season-winter.webp'
import imgPlumbing from '../../assets/images/industries/plumbing/audit-bg.webp'
import imgDentists from '../../assets/images/industries/dentists/season-fall.webp'
import imgMedSpas from '../../assets/images/figma/b4e79.webp'
import imgLawFirms from '../../assets/images/figma/9b6f1.webp'
import imgRemodelers from '../../assets/images/industries/remodelers/season-winter.webp'
import imgSeniorHomeCare from '../../assets/images/figma/094a1.webp'
import imgConstruction from '../../assets/images/figma/1e9bb.webp'
import imgTruckDispatch from '../../assets/images/figma/84cee.webp'
import imgRealEstate from '../../assets/images/figma/8ccea.webp'
import imgHealthCare from '../../assets/images/figma/a2f1b.webp'
import imgFitness from '../../assets/images/figma/b110a.webp'
import imgFoodRestaurants from '../../assets/images/figma/76217.webp'
import imgEcommerce from '../../assets/images/figma/5e0e2.webp'
import imgIcon from '../../assets/images/figma/033ae.svg'
import imgIcon1 from '../../assets/images/figma/f73be.svg'
import imgIcon2 from '../../assets/images/figma/c6117.svg'
import imgIcon3 from '../../assets/images/figma/49dcf.svg'
import imgIcon4 from '../../assets/images/figma/7e073.svg'
import imgIcon5 from '../../assets/images/figma/978be.svg'
import imgIcon6 from '../../assets/images/figma/18b84.svg'
import imgIcon7 from '../../assets/images/figma/22b46.svg'
import imgIcon8 from '../../assets/images/figma/27e2f.svg'
import imgIcon9 from '../../assets/images/figma/6808e.svg'
import imgIcon10 from '../../assets/images/figma/d84b4.svg'
import imgIcon11 from '../../assets/images/figma/35a5a.svg'
import imgIcon12 from '../../assets/images/figma/c6422.svg'
import imgIcon13 from '../../assets/images/figma/70836.svg'
import imgIcon14 from '../../assets/images/figma/2a8ab.svg'
import imgIcon15 from '../../assets/images/figma/43566.svg'
import { useState } from 'react'
import useIsPhone from '../../lib/useIsPhone.js'
import Button, { liftClass } from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../ui/Typography.jsx'

const pills = [
  { icon: imgIcon, label: 'Roofing' },
  { icon: imgIcon1, label: 'HVAC & heating' },
  { icon: imgIcon2, label: 'Plumbing' },
  { icon: imgIcon3, label: 'Dentists' },
  { icon: imgIcon4, label: 'Med spas' },
  { icon: imgIcon5, label: 'Law firms' },
  { icon: imgIcon6, label: 'Remodelers' },
  { icon: imgIcon7, label: 'Senior & home care' },
  { icon: imgIcon8, label: 'Construction' },
  { icon: imgIcon9, label: 'Truck dispatch' },
  { icon: imgIcon10, label: 'Real estate' },
  { icon: imgIcon11, label: 'Health care' },
  { icon: imgIcon12, label: 'Fitness' },
  { icon: imgIcon13, label: 'Food & restaurants' },
  { icon: imgIcon14, label: 'Ecommerce' },
]

// Content for each industry shown in the panel below the pills.
const industryDetails = {
  Roofing: {
    image: imgImageRoofing,
    title: 'More roof jobs, from your own town.',
    points: ['Free inspection button on every page', 'Pages for each town you serve', 'Photos of your finished roofs'],
    cta: 'Get a plan for roofing',
    href: '/industries/roofing',
  },
  'HVAC & heating': {
    image: imgHvacHeating,
    title: 'More AC and heating calls, from your own town.',
    points: ['Book-a-service button on every page', 'Pages for each area you cover', 'Seasonal offers and an emergency call button'],
    cta: 'Get a plan for HVAC',
    href: '/industries/hvac-heating',
  },
  Plumbing: {
    image: imgPlumbing,
    title: 'Emergency plumbing calls, from people nearby.',
    points: ['24/7 emergency call button on every page', 'Pages for each service area', 'Reviews and before-and-after photos'],
    cta: 'Get a plan for plumbing',
    href: '/industries/plumbing',
  },
  Dentists: {
    image: imgDentists,
    title: 'More new patients, from your own neighborhood.',
    points: ['Online booking on the first screen', 'Pages for each treatment you offer', 'Patient reviews and team photos'],
    cta: 'Get a plan for your practice',
    href: '/industries/dentists',
  },
  'Med spas': {
    image: imgMedSpas,
    title: 'More bookings for your med spa, from local clients.',
    points: ['Booking button and treatment menu up front', 'Pages for each service and offer', 'Before-and-after gallery with client consent'],
    cta: 'Get a plan for your med spa',
  },
  'Law firms': {
    image: imgLawFirms,
    title: 'More consultations from people who need a lawyer now.',
    points: ['Free consultation form on every page', 'Practice-area pages that rank locally', 'Clear attorney bios and case results'],
    cta: 'Get a plan for your firm',
    href: '/industries/law-firm',
  },
  Remodelers: {
    image: imgRemodelers,
    title: 'More project quotes from homeowners near you.',
    points: ['Quote request form on the first screen', 'Project galleries for each type of job', 'Local pages for every town you serve'],
    cta: 'Get a plan for remodeling',
    href: '/industries/remodelers',
  },
  'Senior & home care': {
    image: imgSeniorHomeCare,
    title: 'More families finding care they can trust.',
    points: ['Call button and care options up front', 'Pages for each care service and area', 'Caregiver profiles and client reviews'],
    cta: 'Get a plan for home care',
  },
  Construction: {
    image: imgConstruction,
    title: 'More bids won from local builders and owners.',
    points: ['Bid request form on every page', 'Project pages that show your work', 'Local search pages for each city'],
    cta: 'Get a plan for construction',
    href: '/industries/construction',
  },
  'Truck dispatch': {
    image: imgTruckDispatch,
    title: 'More dispatch clients from fleets in your area.',
    points: ['Demo request button on every page', 'Service pages for each lane and region', 'Clear pricing and onboarding steps'],
    cta: 'Get a plan for dispatch',
  },
  'Real estate': {
    image: imgRealEstate,
    title: 'More buyer and seller leads from your own market.',
    points: ['Home valuation form on the first screen', 'Neighborhood pages with local listings', 'Agent profiles and sold-home results'],
    cta: 'Get a plan for real estate',
    href: '/industries/real-estate',
  },
  'Health care': {
    image: imgHealthCare,
    title: 'More patients booking appointments online.',
    points: ['Online booking and insurance details up front', 'Pages for each service and location', 'Clear team bios and patient reviews'],
    cta: 'Get a plan for your clinic',
  },
  Fitness: {
    image: imgFitness,
    title: 'More members joining from your neighborhood.',
    points: ['Free trial button on every page', 'Class schedule and pricing pages', 'Trainer profiles and member stories'],
    cta: 'Get a plan for your gym',
  },
  'Food & restaurants': {
    image: imgFoodRestaurants,
    title: 'More diners finding your menu and booking a table.',
    points: ['Online menu and reservation button up front', 'Local pages for ordering and delivery', 'Photos and reviews that make people hungry'],
    cta: 'Get a plan for your restaurant',
  },
  Ecommerce: {
    image: imgEcommerce,
    title: 'More online sales from shoppers ready to buy.',
    points: ['Product pages that answer questions fast', 'Clear checkout and shipping information', 'Collections built to be found in search'],
    cta: 'Get a plan for your store',
  },
}

// The most common industries are shown first; the rest appear when "View more" is pressed.
const featuredCount = 5

// On phones these five lead the row, in this order. The rest follow once "View more" is pressed.
const mobileFeatured = ['Roofing', 'Real estate', 'Plumbing', 'Ecommerce', 'Health care']
const mobilePills = [
  ...mobileFeatured.map((label) => pills.find((pill) => pill.label === label)),
  ...pills.filter((pill) => !mobileFeatured.includes(pill.label)),
]

export default function Industries() {
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState('Roofing')
  const isPhone = useIsPhone()
  const detail = industryDetails[selected]
  const orderedPills = isPhone ? mobilePills : pills
  const visiblePills = showAll ? orderedPills : orderedPills.slice(0, featuredCount)

  return (
    <section id="industries" className="relative bg-white py-[64px] md:py-[80px] lg:py-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>Who we help</Eyebrow>
          <SectionTitle className="max-w-[846px] pt-[18px]">
            Websites for <span className="text-[#2457ff]">every kind of local business.</span>
          </SectionTitle>
          <p className="pt-[14px] text-[18px] leading-[28.8px] text-[#5a6378]">Pick your industry to see how we help.</p>
        </div>

        <div className="mt-5 flex flex-col items-center gap-[16px] rounded-[28px] bg-[rgba(255,255,255,0.72)] px-5 pt-5 pb-5 ring-1 ring-[rgba(255,255,255,0.7)] backdrop-blur-md">
          <div className="flex w-full snap-x snap-mandatory gap-[10px] overflow-x-auto pb-2 [scrollbar-width:none] md:w-auto md:flex-wrap md:justify-center md:gap-x-3 md:gap-y-[10px] md:overflow-visible">
            {visiblePills.map((pill, index) => {
              const entering = showAll && index >= featuredCount
              return (
                <IndustryPill
                  key={pill.label}
                  {...pill}
                  active={pill.label === selected}
                  onSelect={() => setSelected(pill.label)}
                  className={entering ? 'pill-in' : ''}
                  style={entering ? { animationDelay: `${(index - featuredCount) * 70}ms` } : undefined}
                />
              )
            })}
          </div>
          <Button variant="outline" onClick={() => setShowAll((value) => !value)}>
            {showAll ? 'Show fewer industries' : 'View more industries'}
          </Button>
        </div>

        <div
          className="relative mt-9 flex min-h-[520px] overflow-clip rounded-[32px] shadow-[0px_40px_70px_-40px_rgba(11,26,74,0.7)]"
        >
          <img key={selected} loading="lazy" decoding="async" alt="" src={detail.image} className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[20%] from-[rgba(6,16,46,0.05)] to-[82%] to-[rgba(6,16,46,0.9)]" />

          <div className="relative flex w-full flex-col items-start justify-end px-6 pt-[140px] pb-10 sm:px-11">
            <div key={selected} className="panel-in flex flex-col items-start">
              <span className="flex h-[30px] items-center rounded-full bg-[rgba(255,255,255,0.18)] px-[14px] text-[13px] font-semibold text-white">
                {selected}
              </span>
              <h3 className="max-w-[560px] pt-4 text-[32px] leading-[40px] font-semibold tracking-[-1px] text-white sm:text-[40px] sm:leading-[44px]">
                {detail.title}
              </h3>
              <ul className="flex flex-col gap-[10px] pt-[18px] pb-[26px]">
                {detail.points.map((item) => (
                  <li key={item} className="flex items-center gap-[10px] text-[17px] text-white">
                    <img alt="" src={imgIcon15} className="size-[15px] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button href={detail.href ?? '/contact#free-audit'}>{detail.cta}</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function IndustryPill({ icon, label, active = false, className = '', style, onSelect }) {
  return (
    <button
      type="button"
      data-reveal
      aria-pressed={active}
      onClick={onSelect}
      style={style}
      className={`relative flex min-h-[52px] w-auto shrink-0 snap-start items-center gap-[8px] whitespace-nowrap cursor-pointer rounded-full py-[6px] pr-[12px] pl-[6px] md:h-[52px] md:w-auto md:shrink-0 md:gap-[10px] md:py-0 md:pr-[20px] md:pl-[8px] ${liftClass} ${
        active ? 'bg-[#2457ff]' : 'bg-[#ecf0fc]'
      } ${className}`}
    >
      {!active && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0px_-3px_0px_0px_rgba(11,20,48,0.03),inset_0px_0px_0px_0px_rgba(11,20,48,0.09)]"
        />
      )}
      <div
        className={`flex size-[36px] shrink-0 items-center justify-center rounded-[18px] ${
          active ? 'bg-[rgba(255,255,255,0.2)]' : 'bg-[#eaf0ff]'
        }`}
      >
        <img loading="lazy" decoding="async" alt="" src={icon} className={`size-[20px] ${active ? 'brightness-0 invert' : ''}`} />
      </div>
      <p className={`min-w-0 text-[15px] leading-[1.2] font-semibold md:text-[16px] md:whitespace-nowrap ${active ? 'text-white' : 'text-[#3b4460]'}`}>{label}</p>
    </button>
  )
}
