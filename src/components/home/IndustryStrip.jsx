import imgRoofing from '../../assets/images/figma/ffe23.webp'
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

const industries = [
  { image: imgRoofing, title: 'Roofing', tag: 'More calls' },
  { image: imgHvacHeating, title: 'HVAC & heating', tag: 'Rank on Maps' },
  { image: imgPlumbing, title: 'Plumbing', tag: 'Emergency calls' },
  { image: imgDentists, title: 'Dentists', tag: 'More bookings' },
  { image: imgMedSpas, title: 'Med spas', tag: 'More bookings' },
  { image: imgLawFirms, title: 'Law firms', tag: 'More consults' },
  { image: imgRemodelers, title: 'Remodelers', tag: 'More quotes' },
  { image: imgSeniorHomeCare, title: 'Senior & home care', tag: 'More inquiries' },
  { image: imgConstruction, title: 'Construction', tag: 'More bids' },
  { image: imgTruckDispatch, title: 'Truck dispatch', tag: 'More carriers' },
  { image: imgRealEstate, title: 'Real estate', tag: 'More leads' },
  { image: imgHealthCare, title: 'Health care', tag: 'More patients' },
  { image: imgFitness, title: 'Fitness', tag: 'More members' },
  { image: imgFoodRestaurants, title: 'Food & restaurants', tag: 'More orders' },
  { image: imgEcommerce, title: 'Ecommerce', tag: 'More sales' },
]

// The list is rendered twice so the track can loop seamlessly (see `.industry-track` in index.css).
export default function IndustryStrip() {
  return (
    <div data-hero="strip" className="relative h-[200px] overflow-hidden sm:h-[244px]">
      <div className="industry-track flex h-full w-max items-center">
        {[...industries, ...industries].map((industry, index) => (
          <IndustryCard key={index} aria-hidden={index >= industries.length} {...industry} />
        ))}
      </div>
    </div>
  )
}

function IndustryCard({ image, title, tag, ...rest }) {
  return (
    <div
      {...rest}
      className="group relative mr-[16px] h-[170px] w-[240px] shrink-0 overflow-hidden rounded-[18px] shadow-[0px_30px_60px_-20px_black] [transform:translateZ(0)] transition duration-300 ease-out hover:-translate-y-1.5 sm:h-[214px] sm:w-[296px]"
    >
      <img loading="lazy" decoding="async" alt="" src={image} className="size-full object-cover transition duration-700 ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-b from-[40%] from-[rgba(6,16,46,0)] to-[rgba(6,16,46,0.85)]" />
      <p className="absolute bottom-[16px] left-[18px] text-[17px] font-semibold whitespace-nowrap text-white sm:text-[19px]">
        {title}
      </p>
      <span className="absolute right-[12px] bottom-[13px] flex h-[28px] items-center rounded-full bg-white/16 px-[10px] text-[12px] font-semibold whitespace-nowrap text-white ring-1 ring-white/25 backdrop-blur-sm transition duration-300 group-hover:bg-white/25">
        {tag}
      </span>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/12" />
    </div>
  )
}
