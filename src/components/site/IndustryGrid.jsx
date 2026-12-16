import Container from '../ui/Container.jsx'
import imgRoofing from '../../assets/images/industries/grid/roofing.webp'
import imgPlumbing from '../../assets/images/industries/grid/plumbing.webp'
import imgDentists from '../../assets/images/industries/grid/dentists.webp'
import imgHvac from '../../assets/images/industries/grid/hvac.webp'
import imgLaw from '../../assets/images/figma/9b6f1.webp'
import imgRemodelers from '../../assets/images/industries/remodelers/season-winter.webp'
import imgConstruction from '../../assets/images/industries/roofing/house-grey.webp'
import imgRealEstate from '../../assets/images/industries/real-estate/photo-keys.webp'
import iconArrow from '../../assets/images/services/icon-arrow.svg'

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
    <section id="industries" className="relative overflow-hidden bg-[#06102e] py-[64px] text-white md:py-[80px] lg:py-[96px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(36,87,255,0.45),rgba(36,87,255,0)_55%),radial-gradient(ellipse_at_100%_100%,rgba(37,196,255,0.2),rgba(37,196,255,0)_50%)]" />
      <style>{`
        .industry-grid-title span{background-size:220% 100%;animation:industry-shimmer 4.5s ease-in-out infinite}
        @keyframes industry-shimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
        .industry-card{transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s ease}
        .industry-card:hover{transform:translateY(-8px);box-shadow:0 34px 60px -24px rgba(37,196,255,.55),0 0 0 1px rgba(143,176,255,.55)}
        .industry-card .industry-arrow{transition:transform .4s cubic-bezier(.34,1.56,.64,1),background .35s ease}
        .industry-card:hover .industry-arrow{transform:translate(3px,-3px) scale(1.12);background:rgba(36,87,255,.85)}
        .industry-card .industry-label{transition:transform .45s cubic-bezier(.22,1,.36,1)}
        .industry-card:hover .industry-label{transform:translateY(-4px)}
        .industry-card::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.22) 48%,transparent 62%);transform:translateX(-130%);transition:transform .85s ease;pointer-events:none;z-index:2}
        .industry-card:hover::after{transform:translateX(130%)}
        .industry-glow{animation:industry-drift 12s ease-in-out infinite alternate}
        @keyframes industry-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-44px,30px,0) scale(1.16)}}
        @media (prefers-reduced-motion: reduce){.industry-grid-title span,.industry-glow{animation:none!important}.industry-card,.industry-card .industry-arrow,.industry-card .industry-label{transition:none!important}}
      `}</style>
      <div aria-hidden className="industry-glow pointer-events-none absolute -left-28 top-0 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(92,211,255,0.28),rgba(92,211,255,0))]" />
      <div aria-hidden className="industry-glow pointer-events-none absolute -right-24 bottom-0 size-[380px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.32),rgba(36,87,255,0))]" />
      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5">
            <span aria-hidden className="h-[2px] w-[18px] rounded-[2px] bg-gradient-to-r from-[#2457ff] to-[#25c4ff]" />
            <p className="text-[13px] font-semibold tracking-[1.17px] whitespace-nowrap text-[#8fb0ff] uppercase">By industry</p>
          </div>
          <h2 className="industry-grid-title pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1.2px] sm:text-[46px] sm:leading-[50px]">
            Websites for your <span className="bg-gradient-to-r from-[#8fb0ff] via-[#5cd3ff] to-[#8fb0ff] bg-clip-text text-transparent">trade.</span>
          </h2>
        </div>

        <ul data-stagger className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-4">
          {industries.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="industry-card group relative flex aspect-[4/3] overflow-hidden rounded-[22px] bg-[#0b1a4a] sm:aspect-[286/210] sm:rounded-[24px]"
              >
                <img src={item.image} alt={`${item.name} business at work, example of an industry we build websites for`} loading="lazy" decoding="async" className="absolute inset-0 size-full origin-center object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.12]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#06102e] via-[#06102e]/30 to-transparent" />
                <span data-fun="arrow" aria-hidden className="industry-arrow absolute top-3 right-3 z-[3] flex size-[34px] items-center justify-center rounded-[19px] bg-white/20 backdrop-blur-md transition group-hover:bg-white/35 sm:top-4 sm:right-4"><img src={iconArrow} alt="" className="size-[14px]" /></span>
                <div className="industry-label relative z-[3] mt-auto flex w-full flex-col p-4 sm:p-5">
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
