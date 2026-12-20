import { useState } from 'react'
import imgWhatsApp from '../../assets/images/figma/371ea.svg'
import imgEmail from '../../assets/images/figma/562d5.svg'
import imgPlus from '../../assets/images/figma/63c7f.svg'
import imgArrow from '../../assets/images/figma/c46e0.svg'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'

const faqs = [
  {
    question: 'How much does a roofing website cost?',
    answer: 'Websites start at $599, one-time, with the domain and hosting set up for you. The final price depends on how many service and town pages you need. You get a fixed price in writing before we start.',
  },
  {
    question: 'How long does it take?',
    answer: 'Most sites go live within about four weeks. We check your site in the first two days, send a fixed price on day three, build over one to three weeks, then launch.',
  },
  {
    question: 'Do I own my website?',
    answer: 'Yes. You own the website and the domain, registered in your name. Nothing is locked to us, so you can take everything with you if you ever leave.',
  },
  {
    question: 'Will my roofing company show up on Google Maps?',
    answer: 'We set up your Google Business Profile and local SEO from the start, which is how homeowners in your towns find you. No one can promise a top spot, but most local sites start appearing in local searches within a few months.',
  },
  {
    question: 'Can a roof repair website handle storm and leak calls?',
    answer: 'Yes. The phone number and an emergency bar sit at the top of every page, with a tap-to-call button on phones. Storm and leak pages are built to answer urgent searches fast.',
  },
  {
    question: 'Do I have to sign a long contract?',
    answer: 'No. You pay once for the website. The Growth Plan is month to month, and you can stop it at any time.',
  },
]

// Same design as the home page FAQ. Only the questions and answers are for roofing.
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:justify-between lg:gap-[72px]">
        <div className="flex flex-col items-start">
          <Eyebrow>FAQ</Eyebrow>
          <SectionTitle className="max-w-[430px] pt-4">
            Questions owners <span className="text-[#2457ff]">ask us.</span>
          </SectionTitle>
          <p className="pt-4 text-[18px] leading-[28.8px] text-[#5a6378]">Straight answers, no jargon.</p>

          <div className="mt-10 w-full rounded-[24px] bg-white p-[26px] shadow-[0px_5px_20px_rgba(11,26,74,0.15)]">
            <p className="text-[18px] font-semibold text-[#0b1430]">Still have a question?</p>
            <p className="pt-1 text-[15px] text-[#5a6378]">Talk to the team, not a sales rep.</p>
            <div className="flex gap-[10px] pt-[18px]">
              <a href="https://wa.me/923297536841" target="_blank" rel="noopener noreferrer" className="relative flex h-[48px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#eff2ff]">
                <img loading="lazy" decoding="async" alt="" src={imgWhatsApp} className="size-[18px]" />
                <p className="text-[15px] font-semibold whitespace-nowrap text-[#0b1430]">WhatsApp us</p>
              </a>
              <a href="mailto:mubashir6332@gmail.com" className="relative flex h-[48px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#eff2ff]">
                <img loading="lazy" decoding="async" alt="" src={imgEmail} className="size-[18px]" />
                <p className="text-[15px] font-semibold whitespace-nowrap text-[#0b1430]">Email us</p>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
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
      </Container>
    </section>
  )
}

function FaqItem({ question, answer, open, onToggle }) {
  return (
    <button
      type="button"
      data-page-reveal
      onClick={onToggle}
      aria-expanded={open}
      className="group relative flex w-full cursor-pointer flex-col items-start rounded-[20px] bg-white px-[22px] py-[20px] text-left drop-shadow-[0px_4px_15.5px_rgba(11,26,74,0.15)] transition duration-200 hover:-translate-y-0.5 hover:drop-shadow-[0px_8px_20px_rgba(11,26,74,0.2)] sm:px-[26px] sm:py-[22px]"
    >
      <div className="flex w-full items-center justify-between gap-4">
        <p className="text-[17px] font-semibold text-[#0b1430] sm:text-[18.5px]">{question}</p>
        <div
          className={`flex size-[34px] shrink-0 items-center justify-center rounded-[17px] transition duration-200 ${
            open ? 'bg-[#2457ff]' : 'bg-[#f4f7ff] group-hover:bg-[#e3eaff]'
          }`}
        >
          <img loading="lazy" decoding="async" alt="" className={`size-[16px] transition duration-300 ${open ? 'rotate-45' : ''}`} src={open ? imgPlus : imgArrow} />
        </div>
      </div>
      {answer && (
        <div aria-hidden={!open} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <p className="pt-3 text-[16px] leading-[26.4px] text-[#5a6378]">{answer}</p>
          </div>
        </div>
      )}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_0px_0px_rgba(11,20,48,0.09),inset_0px_-4px_0px_0px_rgba(11,20,48,0.03)]" />
    </button>
  )
}
