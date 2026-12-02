import imgRoofing from '../../assets/images/figma/ffe23.png'
import imgHvacHeating from '../../assets/images/figma/65103.png'
import imgPlumbing from '../../assets/images/figma/b8e0f.png'
import imgDentists from '../../assets/images/figma/87462.png'
import imgMedSpas from '../../assets/images/figma/b4e79.png'
import imgLawFirms from '../../assets/images/figma/9b6f1.png'
import imgRemodelers from '../../assets/images/figma/1c807.png'
import imgSeniorHomeCare from '../../assets/images/figma/094a1.png'
import imgConstruction from '../../assets/images/figma/1e9bb.png'
import imgTruckDispatch from '../../assets/images/figma/84cee.png'
import imgRealEstate from '../../assets/images/figma/8ccea.png'
import imgHealthCare from '../../assets/images/figma/a2f1b.png'
import imgFitness from '../../assets/images/figma/b110a.png'
import imgFoodRestaurants from '../../assets/images/figma/76217.png'
import imgEcommerce from '../../assets/images/figma/5e0e2.png'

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

// The list is rendered twice so the track can loop seamlessly.
// The animation moves the track by exactly one list width (15 × 312px).
export default function IndustryStrip() {
  return (
    <div data-hero="strip" className="absolute top-[686px] left-0 h-[274px] w-[1440px] overflow-hidden">
      <div className="industry-track flex h-full w-max items-center gap-[16px]">
        {[...industries, ...industries].map((industry, index) => (
          <IndustryCard key={index} {...industry} />
        ))}
      </div>
    </div>
  )
}

function IndustryCard({ image, title, tag }) {
  return (
    <div className="group relative h-[214px] w-[296px] shrink-0 overflow-hidden rounded-[18px] shadow-[0px_30px_60px_-20px_black] transition duration-300 ease-out hover:-translate-y-1.5">
      <img
        alt=""
        src={image}
        className="size-full object-cover transition duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[40%] from-[rgba(6,16,46,0)] to-[rgba(6,16,46,0.85)]" />
      <p className="absolute bottom-[16px] left-[18px] text-[19px] font-semibold whitespace-nowrap text-white">
        {title}
      </p>
      <span className="absolute right-[12px] bottom-[13px] flex h-[28px] items-center rounded-full bg-white/16 px-[10px] text-[12px] font-semibold whitespace-nowrap text-white ring-1 ring-white/25 backdrop-blur-sm transition duration-300 group-hover:bg-white/25">
        {tag}
      </span>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/12" />
    </div>
  )
}
