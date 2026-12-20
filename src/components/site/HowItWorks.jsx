import Container from '../ui/Container.jsx'
import { Eyebrow } from '../ui/Typography.jsx'
import './how-it-works.css'

const steps = [
  { label: 'Day 1 to 2', title: 'Audit ready', note: '3 things to fix', text: 'We look at your website and Google listing, and tell you the three biggest things to fix.' },
  { label: 'Day 3', title: 'Quote', note: 'Website from $599 · signed', text: 'You get one price in writing. Nothing starts until you sign.' },
  { label: 'Weeks 1 to 3', title: 'Progress', note: 'Pages built: 6 of 9', text: 'We design, write and build your site. You approve each step before we move on.' },
  { label: 'Week 4', title: 'Live', note: 'New call just now', text: 'Your site goes live and starts bringing calls. We keep watching it with you.' },
]

/** The four-step timeline shared by the service pages. */
export default function HowItWorks() {
  return (
    <section data-page-reveal className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow centered>How it works</Eyebrow>
          <h2 className="pt-4 text-[36px] leading-[1.1] font-semibold tracking-[-1px] text-[#0b1430] sm:text-[46px]">
            Four steps. <span className="hiw-shimmer">You stay on the job.</span>
          </h2>
        </div>

        <ol data-stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="hiw-card group relative flex flex-col rounded-[24px] bg-[#f4f7ff] p-6 shadow-[0_0_0_1px_rgba(11,26,74,0.06)]">
              <span className="hiw-num flex size-[40px] items-center justify-center rounded-[12px] bg-gradient-to-br from-[#4f7bff] to-[#1d46e0] text-[16px] font-bold text-white" style={{ animationDelay: `${index * 0.15}s` }}>
                {index + 1}
              </span>
              <p className="pt-5 text-[12px] font-bold tracking-[0.8px] text-[#2457ff] uppercase">{step.label}</p>
              <h3 className="pt-1 text-[22px] font-bold text-[#0b1430]">{step.title}</h3>
              <p className="pt-1 text-[14px] font-semibold text-[#5a6378]">{step.note}</p>
              <p className="pt-3 text-[15px] leading-[23px] text-[#5a6378]">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="pt-8 text-center text-[15px] font-semibold text-[#0b1430]">About 2 hours of your time in total.</p>
      </Container>
    </section>
  )
}
