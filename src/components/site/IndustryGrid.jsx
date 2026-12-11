import Container from '../ui/Container.jsx'
import { Eyebrow } from '../ui/Typography.jsx'
import imgRoofing from '../../assets/images/industries/roofing/hero.webp'
import imgPlumbing from '../../assets/images/industries/plumbing/hero.webp'
import imgDentists from '../../assets/images/industries/dentists/hero.webp'
import imgHvac from '../../assets/images/industries/hvac-heating/hero.webp'
import imgLaw from '../../assets/images/industries/law-firm/hero.webp'
import imgRemodelers from '../../assets/images/industries/remodelers/hero.webp'
import imgConstruction from '../../assets/images/industries/construction/hero.webp'
import imgRealEstate from '../../assets/images/industries/real-estate/pro-sale.webp'

const industries = [
  { name: 'Roofing', text: 'Repairs, storms, replacements', image: imgRoofing, href: '/industries/roofing' },
  { name: 'Plumbing', text: 'Emergency and routine calls', image: imgPlumbing, href: '/industries/plumbing' },
  { name: 'Dentists', text: 'New patient bookings', image: imgDentists, href: '/industries/dentists' },
  { name: 'HVAC', text: 'Heating and cooling jobs', image: imgHvac, href: '/industries/hvac-heating' },
  { name: 'Law firms', text: 'Consult requests', image: imgLaw, href: '/industries/law-firm' },
  { name: 'Remodelers', text: 'Estimate requests', image: imgRemodelers, href: '/industries/remodelers' },
  { name: 'Construction', text: 'Bids and projects', image: imgConstruction, href: '/industries/construction' },
  { name: 'Real estate', text: 'Buyers and sellers', image: imgRealEstate, href: '/industries/real-estate' },
]

export default function IndustryGrid() {
  return (
    <section id="industries" className="bg-[#06102e] pb-[80px] text-white lg:pb-[96px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>By industry</Eyebrow>
          <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] sm:text-[46px]">
            Websites for your <span className="text-[#8fb0ff]">trade.</span>
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {industries.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="group relative flex aspect-[4/3] overflow-hidden rounded-[22px] bg-[#0b1a4a] sm:aspect-[286/210] sm:rounded-[24px]"
              >
                <img src={item.image} alt={`${item.name} business at work, example of an industry we build websites for`} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e] via-[#06102e]/30 to-transparent" />
                <div className="relative mt-auto flex w-full flex-col p-4 sm:p-5">
                  <p className="text-[17px] font-semibold sm:text-[22px]">{item.name}</p>
                  <p className="text-[12.5px] text-white/75 sm:text-[13.5px]">{item.text}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
