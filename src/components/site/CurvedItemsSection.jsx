import Container from '../ui/Container.jsx'
import { Eyebrow } from '../ui/Typography.jsx'

/*
 * Shared curved side-items section (Website Design "Under the hood" design).
 * Soft blue arches, centre heading, three right-aligned items on the left and
 * three items on the right, each with a tilted floating icon tile.
 * Used by Website Design and About so both pages share one design and the
 * same animations (data-fun hooks are driven by useFunMotion on each page).
 * Items: { title, text, icon, indent? } — icon is an imported svg path.
 */

function Tile({ icon, tilt }) {
  return (
    <span data-fun="tile" aria-hidden className="flex size-[62px] shrink-0 items-center justify-center sm:size-[76px]">
      <span data-fun="float" className={`flex size-full cursor-default items-center justify-center rounded-[20px] bg-gradient-to-br from-white to-[#dce8fa] shadow-[0_0_0_1px_rgba(36,87,255,0.14),0_10px_24px_-14px_rgba(36,87,255,0.35)] transition duration-500 hover:scale-110 hover:shadow-[0_0_0_1px_rgba(36,87,255,0.3),0_18px_34px_-12px_rgba(36,87,255,0.55)] sm:rounded-[22px] ${tilt}`}>
        <img src={icon} alt="" className="size-[20px] sm:size-[22px]" />
      </span>
    </span>
  )
}

export default function CurvedItemsSection({ eyebrow, heading, text, left, right }) {
  return (
    <section data-page-reveal className="relative overflow-hidden bg-[#f4f6fb] py-[64px] md:py-[80px] lg:py-[96px]">
      <div aria-hidden data-fun="arch" className="absolute top-0 left-0 hidden h-[760px] w-[29.2%] rounded-tr-[360px] bg-gradient-to-b from-[#cfe0f8] to-[#cfe0f8]/0 lg:block" />
      <div aria-hidden data-fun="arch" className="absolute top-0 right-0 hidden h-[760px] w-[29.2%] rounded-tl-[360px] bg-gradient-to-b from-[#cfe0f8] to-[#cfe0f8]/0 lg:block" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,336px)_minmax(0,560px)_minmax(0,336px)] lg:gap-10">
          <ul data-stagger className="order-2 flex flex-col gap-10 lg:order-1 lg:gap-[46px]">
            {left.map((item) => (
              <li key={item.title} className="flex items-center gap-[18px] transition duration-500 hover:-translate-x-1.5 max-lg:flex-row-reverse max-lg:justify-start lg:justify-end lg:text-right">
                <span className="min-w-0 max-w-[230px]">
                  <span className="block text-[19px] font-bold tracking-[-0.19px] text-[#0b1430]">{item.title}</span>
                  <span className="block pt-1 text-[14.5px] leading-[21px] text-[#5a6378]">{item.text}</span>
                </span>
                <Tile icon={item.icon} tilt="-rotate-7" />
              </li>
            ))}
          </ul>
          <div className="relative order-1 flex flex-col items-center text-center lg:order-2">
            <div aria-hidden data-fun="glow" className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.16),rgba(36,87,255,0))] lg:block" />
            <Eyebrow centered>{eyebrow}</Eyebrow>
            <h2 className="pt-4 text-[32px] leading-[1.1] font-semibold tracking-[-1.2px] text-[#0b1430] min-[400px]:text-[36px] sm:text-[46px] sm:leading-[50px]">
              {heading}
            </h2>
            <p className="max-w-[460px] pt-4 text-[18px] leading-[28.8px] text-[#5a6378]">{text}</p>
          </div>
          <ul data-stagger className="order-3 flex flex-col gap-10 lg:gap-[46px]">
            {right.map((item) => (
              <li key={item.title} className={`flex items-center gap-[18px] transition duration-500 hover:translate-x-1.5 ${item.indent ? 'lg:pl-12' : ''}`}>
                <Tile icon={item.icon} tilt="rotate-7" />
                <span className="min-w-0 max-w-[230px]">
                  <span className="block text-[19px] font-bold tracking-[-0.19px] text-[#0b1430]">{item.title}</span>
                  <span className="block pt-1 text-[14.5px] leading-[21px] text-[#5a6378]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
