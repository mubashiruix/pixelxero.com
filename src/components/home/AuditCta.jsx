import imgImage from '../../assets/images/figma/418f8.png'
import imgIcon from '../../assets/images/figma/db30b.svg'

const checks = ['A list of what to fix on your site and Google listing', 'How you compare with your top 3 competitors', 'A simple plan with one fixed price']

const fields = [
  { label: 'Your name', value: 'John Carter', w: 192, flex: 'flex-[192_0_0]' },
  { label: 'Phone / WhatsApp', value: '(555) 123-4567', w: 192, flex: 'flex-[192_0_0]' },
]

export default function AuditCta() {
  return (
    <div className="content-stretch flex flex-col items-center relative size-full">
      <div className="bg-white content-stretch flex flex-col h-[625px] items-start overflow-clip pb-[112px] pt-[30px] px-[64px] relative shrink-0 w-[1440px]">
        <div className="h-[483px] overflow-clip relative rounded-[36px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(147.47688328795368deg, rgb(23, 52, 142) 7.735%, rgb(15, 35, 104) 54.226%, rgb(8, 18, 63) 92.265%)" }}>
          <div className="absolute h-[483px] left-0 opacity-30 top-0 w-[1312px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
          </div>
          <div className="absolute h-[483px] left-0 top-0 w-[1312px]" style={{ backgroundImage: "linear-gradient(115.5928776816175deg, rgba(23, 52, 142, 0.8) 6.1733%, rgba(17, 37, 108, 0.7) 50%, rgba(8, 18, 63, 0.6) 93.827%)" }} />
          <div className="absolute content-stretch flex flex-col items-start left-[64px] top-[96.93px] w-[600px]">
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <p className="font-semibold leading-[49.68px] relative shrink-0 text-[46px] text-white tracking-[-1.15px] w-[600px]">
                Find out what is costing you customers.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[14px] relative shrink-0">
              <p className="leading-[27.9px] relative shrink-0 text-[18px] text-[rgba(255,255,255,0.82)] w-[480px]">
                Send us your website. We check it against your top competitors and send you a clear, simple plan.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[10px] h-[103px] items-start pt-[26px] relative shrink-0 w-[600px]">
              {checks.map((item) => (
                <div key={item} className="content-stretch flex gap-[8px] items-center relative shrink-0">
                  <div className="relative shrink-0 size-[14px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                  <p className="leading-[normal] relative shrink-0 text-[15.5px] text-[rgba(255,255,255,0.88)] whitespace-nowrap">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bg-white content-stretch drop-shadow-[0px_40px_35px_rgba(6,16,46,0.7)] flex flex-col gap-[12px] h-[363px] items-start left-[728px] p-[30px] rounded-[26px] top-[60px] w-[520px]">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[22px] whitespace-nowrap">Get my free audit</p>
            </div>
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
              {fields.map((field) => (
                <div key={field.label} className={`content-stretch flex ${field.flex} flex-col items-start justify-center min-w-px px-[16px] py-[10px] relative rounded-[14px]`}>
                  <div aria-hidden className="absolute bg-[#f4f7ff] inset-0 pointer-events-none rounded-[14px]" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-semibold leading-[normal] relative shrink-0 text-[#5a6378] text-[11.5px] whitespace-nowrap">{field.label}</p>
                  </div>
                  <div className="content-stretch flex flex-col h-[21.667px] items-start justify-center overflow-clip pt-[3px] relative shrink-0 w-[192px]">
                    <p className="leading-[normal] relative shrink-0 text-[15.5px] text-[rgba(11,20,48,0.38)] w-full">{field.value}</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.1)]" />
                </div>
              ))}
            </div>
            <div className="content-stretch flex flex-[35_0_0] flex-col items-start justify-center min-h-px px-[16px] py-[10px] relative rounded-[14px] w-full">
              <div aria-hidden className="absolute bg-[#f4f7ff] inset-0 pointer-events-none rounded-[14px]" />
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#5a6378] text-[11.5px] whitespace-nowrap">Your website</p>
              </div>
              <div className="content-stretch flex flex-col h-[21.667px] items-start justify-center overflow-clip pt-[3px] relative shrink-0 w-[428px]">
                <p className="leading-[normal] relative shrink-0 text-[15.5px] text-[rgba(11,20,48,0.38)] w-full">yourbusiness.com</p>
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.1)]" />
            </div>
            <div className="content-stretch flex flex-[35_0_0] flex-col items-start justify-center min-h-px px-[16px] py-[10px] relative rounded-[14px] w-full">
              <div aria-hidden className="absolute bg-[#f4f7ff] inset-0 pointer-events-none rounded-[14px]" />
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#5a6378] text-[11.5px] whitespace-nowrap">Email</p>
              </div>
              <div className="content-stretch flex flex-col h-[21.667px] items-start justify-center overflow-clip pt-[3px] relative shrink-0 w-[428px]">
                <p className="leading-[normal] relative shrink-0 text-[15.5px] text-[rgba(11,20,48,0.38)] w-full">you@yourbusiness.com</p>
              </div>
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.1)]" />
            </div>
            <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0">
              <div className="bg-[#2457ff] content-stretch flex h-[58px] items-center justify-center px-[28px] relative rounded-[14px] shrink-0 w-[460px]">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">Send my free audit</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
