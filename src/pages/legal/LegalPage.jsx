import { useRef } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Container from '../../components/ui/Container.jsx'
import PageHero from '../../components/site/PageHero.jsx'

const privacy = {
  eyebrow: 'Privacy policy',
  title: 'Privacy Policy',
  accent: 'In Plain Words.',
  text: 'What we collect when you contact us, why we collect it, and what we never do with it.',
  sections: [
    {
      heading: 'What we collect',
      body: 'When you fill in a form on this website, we collect the details you send us, such as your name, business name, phone number, email address, website address and your message. That is all. We do not ask for payment details on this website.',
    },
    {
      heading: 'Why we collect it',
      body: 'We use your details to reply to you, prepare your free website and SEO audit, and talk with you about working together. If you become a client, we use the same details to run your project.',
    },
    {
      heading: 'What we never do',
      body: 'We do not sell your details. We do not rent them. We do not send you marketing emails you did not ask for. If we ever send you an email about your project, you can ask us to stop at any time.',
    },
    {
      heading: 'Who can see your details',
      body: 'Only the PixelXero team working on your request. We use normal business tools to receive form messages and email, and those tools process your details only so your message reaches us.',
    },
    {
      heading: 'How long we keep it',
      body: 'We keep your details while we are talking or working together, and for a short time after, in case you come back. You can ask us to delete your details at any time and we will do it.',
    },
    {
      heading: 'Your choices',
      body: 'You can ask us what details we hold about you, ask us to correct them, or ask us to delete them. Email us and we will reply within 1 business day.',
    },
    {
      heading: 'Contact us',
      body: 'Email mubashir6332@gmail.com or write to PixelXero, 1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA.',
    },
  ],
}

const terms = {
  eyebrow: 'Terms of service',
  title: 'Terms of Service',
  accent: 'Simple and Fair.',
  text: 'The basic rules for working with PixelXero. One fixed price, plain words, no long contracts.',
  sections: [
    {
      heading: 'What we do',
      body: 'PixelXero builds websites and provides local SEO and landing page services for local businesses. The exact work for your project is agreed in writing before we start.',
    },
    {
      heading: 'Price',
      body: 'Websites start from $599, paid once. The Growth Plan is $199 per month and is optional. Your fixed price is given in writing before work starts, and it does not change unless you ask for extra work and agree to it first.',
    },
    {
      heading: 'Timeline',
      body: 'A typical website is live in about 4 weeks. That depends on how fast you can review pages and send us your details. We tell you the plan at the start and keep you updated.',
    },
    {
      heading: 'You own your website',
      body: 'Your website, your domain and your content belong to you. Domain and hosting are free for the first year with a new website and are registered in your name where possible.',
    },
    {
      heading: 'Growth Plan',
      body: 'The Growth Plan is monthly. There is no long contract. You can stop it any month, and the work already done stays yours. The first month is free with a new website.',
    },
    {
      heading: 'What we need from you',
      body: 'We need true details about your business, your services and your service area, and your approval on pages before they go live. You are responsible for making sure the content you give us is yours to use.',
    },
    {
      heading: 'Results',
      body: 'We build your site to rank and to turn visits into calls, and we show you the work we do. No honest agency can promise an exact Google ranking or an exact number of calls, and we do not promise that either.',
    },
    {
      heading: 'Contact us',
      body: 'Questions about these terms? Email mubashir6332@gmail.com or write to PixelXero, 1309 Coffeen Ave, Ste 1200, Sheridan, WY 82801, USA.',
    },
  ],
}

export default function LegalPage({ kind }) {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const page = kind === 'terms' ? terms : privacy

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={<span className="font-semibold text-white">{page.eyebrow}</span>}
        title={page.title}
        accent={page.accent}
        text={page.text}
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'Contact us', href: '/contact' }}
      />

      <section data-page-reveal className="bg-white py-[64px] md:py-[80px] lg:py-[96px]">
        <Container>
          <p className="text-[14px] font-medium text-[#5a6378]">Last updated: December 11, 2026</p>
          <div data-stagger className="mt-8 grid max-w-[860px] gap-10">
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-[24px] font-semibold tracking-[-0.5px]">{section.heading}</h2>
                <p className="pt-3 text-[16.5px] leading-[27px] text-[#5a6378]">{section.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
