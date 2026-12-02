import { useState } from 'react'
import imgWhatsApp from '../../assets/images/figma/371ea.svg'
import imgEmail from '../../assets/images/figma/562d5.svg'
import imgPlus from '../../assets/images/figma/63c7f.svg'
import imgArrow from '../../assets/images/figma/c46e0.svg'

const faqs = [
  {
    question: 'How much does a website cost?',
    answer: 'Websites start at $599, one-time. The final price depends on how many pages and towns you need. You get a fixed price in writing before we start.',
  },
  { question: 'How long does it take?' },
  { question: 'Do I own my website?' },
  { question: 'Will my website show up on Google?' },
  { question: 'Do I have to write the content?' },
  { question: 'Do I have to sign a long contract?' },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="content-stretch flex flex-col items-center relative size-full">
      <div className="bg-[#f6f8fc] h-[806.792px] overflow-clip relative shrink-0 w-[1440px]">
        <div className="absolute bottom-[112px] left-[64px] top-[112px] w-[430px]">
          <div className="absolute h-[22.334px] left-0 right-0 top-0">
            <div className="absolute content-stretch flex gap-[10px] items-center left-0 top-[6.33px]">
              <div className="bg-gradient-to-r from-[#2457ff] h-[2px] relative rounded-[2px] shrink-0 to-[#25c4ff] w-[18px]" />
              <p className="font-semibold leading-[normal] relative shrink-0 text-[#2457ff] text-[13px] tracking-[1.04px] uppercase whitespace-nowrap">FAQ</p>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col items-start left-0 pt-[16px] right-0 top-[22.33px]">
            <p className="font-semibold leading-[0] relative shrink-0 text-[#0b1430] text-[48px] tracking-[-1.2px] w-[430px]">
              <span className="leading-[51.84px]">{`Questions owners `}</span>
              <span className="leading-[51.84px] text-[#2457ff]">ask us.</span>
            </p>
          </div>
          <div className="absolute content-stretch flex flex-col h-[45px] items-start left-0 pt-[16px] top-[142.33px] w-[430px]">
            <p className="leading-[28.8px] relative shrink-0 text-[#5a6378] text-[18px] whitespace-nowrap">Straight answers, no jargon.</p>
          </div>
          <div className="absolute h-[196px] left-0 right-0 top-[187.33px]">
            <div className="absolute drop-shadow-[0px_5px_20px_rgba(11,26,74,0.15)] h-[162px] left-0 right-0 rounded-[24px] top-[34px]">
              <div aria-hidden className="absolute bg-white inset-0 pointer-events-none rounded-[24px]" />
              <div className="absolute content-stretch flex flex-col items-start left-[26px] right-[26px] top-[26px]">
                <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[18px] whitespace-nowrap">Still have a question?</p>
              </div>
              <div className="absolute content-stretch flex flex-col h-[22px] items-start left-[26px] pt-[4px] top-[48px] w-[378px]">
                <p className="leading-[normal] relative shrink-0 text-[#5a6378] text-[15px] whitespace-nowrap">Talk to the team, not a sales rep.</p>
              </div>
              <div className="absolute content-stretch flex gap-[10px] h-[66px] items-start left-[26px] pt-[18px] right-[26px] top-[70px]">
                <div className="content-stretch flex flex-[184_0_0] gap-[8px] h-[48px] items-center justify-center min-w-px relative rounded-[14px]">
                  <div aria-hidden className="absolute bg-[#eff2ff] inset-0 pointer-events-none rounded-[14px]" />
                  <div className="relative shrink-0 size-[18px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWhatsApp} />
                  </div>
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[15px] whitespace-nowrap">WhatsApp us</p>
                </div>
                <div className="content-stretch flex flex-[184_0_0] gap-[8px] h-[48px] items-center justify-center min-w-px relative rounded-[14px]">
                  <div aria-hidden className="absolute bg-[#eff2ff] inset-0 pointer-events-none rounded-[14px]" />
                  <div className="relative shrink-0 size-[18px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEmail} />
                  </div>
                  <p className="font-semibold leading-[normal] relative shrink-0 text-[#0b1430] text-[15px] whitespace-nowrap">Email us</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[112px] left-[566px] top-[112px] flex w-[810px] flex-col gap-[20px]">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function FaqItem({ question, answer, open, onToggle }) {
  return (
    <button
      type="button"
      data-reveal
      onClick={onToggle}
      aria-expanded={open}
      className="group relative flex w-full cursor-pointer flex-col items-start rounded-[20px] bg-white px-[26px] py-[22px] text-left drop-shadow-[0px_4px_15.5px_rgba(11,26,74,0.15)] transition duration-200 hover:-translate-y-0.5 hover:drop-shadow-[0px_8px_20px_rgba(11,26,74,0.2)]"
    >
      <div className="flex w-full items-center justify-between">
        <p className="font-semibold text-[18.5px] text-[#0b1430]">{question}</p>
        <div
          className={`flex size-[34px] shrink-0 items-center justify-center rounded-[17px] transition duration-200 ${
            open ? 'bg-[#2457ff]' : 'bg-[#f4f7ff] group-hover:bg-[#e3eaff]'
          }`}
        >
          <img
            alt=""
            className={`size-[16px] transition duration-300 ${open ? 'rotate-45' : ''}`}
            src={open ? imgPlus : imgArrow}
          />
        </div>
      </div>
      {answer && (
        <p className="pt-[12px] text-[16px] leading-[26.4px] text-[#5a6378]">{answer}</p>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
    </button>
  )
}
