import imgImageUpEstimating from '../../assets/images/figma/10a4c.webp'
import imgImagePalmerEstimating from '../../assets/images/figma/e5446.webp'
import imgImageCustomFiltersDirect from '../../assets/images/figma/15b37.webp'
import imgImagePackAndPackaging from '../../assets/images/figma/51312.png'
import imgImageEllaMason from '../../assets/images/figma/29f25.webp'
import imgImageArviaIcon from '../../assets/images/figma/cd0d8.png'
import imgImageOpulentSpaces from '../../assets/images/figma/38cd2.webp'
import Container from '../ui/Container.jsx'

// Each logo sits in a fixed-width slot, so the row loops by exactly half the track.
const logos = [
  <LogoImage key="up" name="UP Estimating" src={imgImageUpEstimating} width={132} height={30} />,
  <LogoImage key="palmer" name="Palmer Estimating" src={imgImagePalmerEstimating} width={102} height={30} />,
  <LogoImage key="custom" name="Custom Filters Direct" src={imgImageCustomFiltersDirect} width={127} height={30} />,
  <LogoImage key="pack" name="Pack and Packaging" src={imgImagePackAndPackaging} width={77} height={36} />,
  <LogoImage key="ella" name="Ella Mason" src={imgImageEllaMason} width={144} height={22} />,
  <ArviaLogo key="arvia" />,
  <LogoImage key="opulent" name="Opulent Spaces" src={imgImageOpulentSpaces} width={153} height={16} />,
]

export default function ClientLogos() {
  return (
    <div className="bg-[#e6e9f0] pb-[56px]">
    <Container>
      <div className="relative h-[88px] overflow-hidden rounded-[24px] drop-shadow-[0px_5px_6.5px_rgba(11,26,74,0.07)] sm:h-[104px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-b from-[#fbfcff] to-[#f3f6fd]" />

        <div className="marquee-track absolute inset-y-0 left-0 flex w-max items-center">
          {logos.map((logo, index) => (
            <LogoSlot key={index}>{logo}</LogoSlot>
          ))}
          {/* Second copy so the loop has no gap; hidden from screen readers. */}
          <div aria-hidden className="flex items-center">
            {logos.map((logo, index) => (
              <LogoSlot key={index}>{logo}</LogoSlot>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_2px_0px_0px_white]" />
      </div>
    </Container>
    </div>
  )
}

function LogoSlot({ children }) {
  return (
    <div className="flex h-[56px] w-[188px] shrink-0 items-center justify-center border-r border-[rgba(11,20,48,0.09)]">
      {children}
    </div>
  )
}

function LogoImage({ name, src, width, height }) {
  return <img loading="lazy" decoding="async" alt={`${name} logo`} src={src} style={{ width, height }} className="max-w-none shrink-0 object-contain" />
}

function ArviaLogo() {
  return (
    <div className="flex shrink-0 items-center gap-[8px]">
      <img loading="lazy" decoding="async" alt="" src={imgImageArviaIcon} style={{ width: 36, height: 34 }} className="shrink-0 object-contain" />
      <div className="text-[13px] leading-[14.3px] font-semibold tracking-[1.82px] whitespace-nowrap text-[#4a5066]">
        <p>ARVIA</p>
        <p>TOURS</p>
      </div>
    </div>
  )
}
