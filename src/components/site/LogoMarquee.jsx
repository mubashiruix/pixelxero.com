import Container from '../ui/Container.jsx'

/**
 * Client logos in a looping strip, the same motion as the home page strip.
 * The track holds two copies, so moving it by half its width loops seamlessly.
 * `label` stays fixed on the left; the logos scroll past it.
 */
export default function LogoMarquee({ label, logos }) {
  return (
    <Container>
      <div className="flex items-stretch overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_20px_40px_-30px_rgba(11,26,74,0.35)]">
        <span className="relative z-10 flex w-[170px] shrink-0 items-center bg-white pl-9 pr-4 text-[13px] leading-[17px] font-semibold tracking-[0.78px] text-[#5a6378] uppercase sm:w-[210px]">
          {label}
        </span>
        <div className="relative min-w-0 flex-1 overflow-hidden py-[26px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex items-center">
                {logos.map((logo) => (
                  <div key={`${copy}-${logo.src}`} className="flex h-[30px] w-[188px] shrink-0 items-center justify-center">
                    <img src={logo.src} alt={copy === 0 ? logo.alt : ''} width={logo.width} height="30" loading="lazy" decoding="async" style={{ width: logo.width, height: 30 }} className="max-w-none object-contain opacity-80" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}
