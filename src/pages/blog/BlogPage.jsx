import { useState, useRef } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'
import imgRoofing from '../../assets/images/industries/roofing/hero.webp'
import imgPlumbing from '../../assets/images/industries/plumbing/hero.webp'
import imgDentists from '../../assets/images/industries/dentists/hero.webp'
import imgHvac from '../../assets/images/industries/hvac-heating/hero.webp'
import imgConstruction from '../../assets/images/industries/construction/hero.webp'
import imgRealEstate from '../../assets/images/industries/real-estate/pro-sale.webp'

export const posts = [
  {
    slug: 'why-local-businesses-lose-calls-on-google',
    title: 'Why local businesses lose calls on Google',
    text: 'Most lost calls come from three simple problems. Here is how to spot them on your own business.',
    category: 'Local SEO',
    image: imgRoofing,
    sections: [
      {
        heading: 'You are not in the map results',
        body: 'When someone searches for a service near them, Google shows a map with three businesses first. If you are not one of those three, most people never see you. Your Google Business Profile, your reviews and your website all decide who shows up there.',
      },
      {
        heading: 'Your website does not answer the search',
        body: 'A person searching for one service in one town wants a page about that service in that town. One general page about everything matches nothing well. A page for every service you sell gives Google something clear to rank.',
      },
      {
        heading: 'Calling you is hard work',
        body: 'If your phone number is small, hidden, or only on the contact page, people give up and call the next business. Put click to call on every page, and keep your quote form short. Most visitors are on a phone and in a hurry.',
      },
    ],
  },
  {
    slug: 'what-a-good-local-business-website-needs',
    title: 'What a good local business website needs',
    text: 'Six simple parts decide if a visitor calls you or leaves. You do not need anything fancy.',
    category: 'Websites',
    image: imgConstruction,
    sections: [
      {
        heading: 'A clear first screen',
        body: 'In five seconds, a visitor should know what you do, where you do it, and how to reach you. One clear heading, one short line under it, and a call button they can see without scrolling.',
      },
      {
        heading: 'Proof people can trust',
        body: 'Photos of your real work, real reviews, and the towns you serve. Stock photos and big claims do the opposite. People hire businesses that look real and local.',
      },
      {
        heading: 'A page for every service',
        body: 'Each service gets its own page with its own heading, photos and questions. That is how Google matches you to the exact search, and how a visitor knows you do the job they need.',
      },
    ],
  },
  {
    slug: 'google-business-profile-basics',
    title: 'Google Business Profile basics that bring calls',
    text: 'Your Google listing is often the first thing a customer sees. These basics make it work for you.',
    category: 'Local SEO',
    image: imgPlumbing,
    sections: [
      {
        heading: 'Get the basics exactly right',
        body: 'Your business name, phone number, hours and service area must be correct and the same everywhere. Wrong hours or an old phone number quietly cost you jobs every week.',
      },
      {
        heading: 'Ask for reviews the simple way',
        body: 'After a good job, ask the customer to leave a review and send them the direct link. Reply to every review, good or bad. Fresh reviews tell Google and customers that you are active and trusted.',
      },
      {
        heading: 'Add real photos often',
        body: 'Photos of your team, your van and your finished work. Listings with real, recent photos get more calls than listings with none. A few new photos each month is enough.',
      },
    ],
  },
  {
    slug: 'how-much-should-a-local-business-website-cost',
    title: 'How much should a local business website cost?',
    text: 'Prices range from free to tens of thousands. Here is what you are actually paying for.',
    category: 'Pricing',
    image: imgRealEstate,
    sections: [
      {
        heading: 'What the price should include',
        body: 'Design, writing, photos, mobile layout, basic SEO and a contact form that works. If copywriting and SEO are extra, the cheap price is not the real price. Ask what is included before you compare.',
      },
      {
        heading: 'Fixed price, in writing',
        body: 'You should know the full price before work starts. At PixelXero, websites start from $599 paid once, with the price fixed in writing. No hourly billing and no surprise invoices.',
      },
      {
        heading: 'Watch the monthly costs',
        body: 'Some companies rent you your own website every month and you own nothing. Ask who owns the site and domain, and what happens if you stop paying. You should own both.',
      },
    ],
  },
  {
    slug: 'dentist-website-bookings',
    title: 'How a dentist website turns searches into bookings',
    text: 'Patients search with a problem and a town. Your website should answer both, fast.',
    category: 'Dentists',
    image: imgDentists,
    sections: [
      {
        heading: 'A page for every treatment',
        body: 'Cleanings, implants, braces and emergency care are different searches. A page for each treatment, written in plain words, helps Google rank you and helps patients feel sure.',
      },
      {
        heading: 'Make booking the easy choice',
        body: 'A clear book button on every page, your hours, your address and parking details. Patients compare two or three practices and book the one that feels simple and safe.',
      },
      {
        heading: 'Show the people, not just the chairs',
        body: 'Real photos of your team and your practice build trust before the first visit. Reviews from local patients do the same. That trust is what turns a search into a booking.',
      },
    ],
  },
  {
    slug: 'hvac-website-seasonal-calls',
    title: 'HVAC websites: be ready before the season hits',
    text: 'Heating and cooling calls come in waves. The businesses that rank before the wave get the work.',
    category: 'HVAC',
    image: imgHvac,
    sections: [
      {
        heading: 'Rank before the rush',
        body: 'When the first hot or cold week hits, everyone searches at once. SEO takes time, so the work has to be done before the season, not during it. Pages for AC repair, heating and maintenance should already be live.',
      },
      {
        heading: 'Emergency calls need an emergency button',
        body: 'A customer with no heat at night will not fill in a long form. A clear call button on every page, with your hours and service area, wins those jobs.',
      },
      {
        heading: 'Service area pages win towns',
        body: 'People search by town. A page for each main town you serve, with real details, helps you show up in each one instead of only where your office is.',
      },
    ],
  },
]

const emptyLead = { name: '', phone: '', website: '', email: '' }

function useLead() {
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))
  return { lead, updateLead }
}

export default function BlogPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const { lead, updateLead } = useLead()

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={<span className="font-semibold text-white">Blog</span>}
        title="Simple Advice to"
        accent="Get More Calls."
        text="Plain, honest advice for local business owners. No jargon, no tricks, just what works on Google and on your website."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'Read the latest', href: '#posts' }}
        aside={
          <img data-clip-reveal
            src={posts[0].image}
            alt="Local trade business at work"
            className="aspect-[4/3] w-full rounded-[28px] object-cover"
          />
        }
      />

      <section data-page-reveal id="posts" className="bg-white py-[64px] md:py-[80px] lg:py-[96px]">
        <Container>
          <Eyebrow>Latest posts</Eyebrow>
          <SectionTitle className="pt-4">
            Read this before you <span className="text-[#2457ff]">spend on marketing.</span>
          </SectionTitle>

          <ul data-stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <a
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-[#eff2ff] transition hover:bg-[#e3e9ff]"
                >
                  <img data-clip-reveal
                    src={post.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#2457ff]">{post.category}</p>
                    <p className="pt-2 text-[20px] font-semibold leading-[27px]">{post.title}</p>
                    <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{post.text}</p>
                    <p className="mt-auto pt-5 text-[15px] font-semibold text-[#2457ff]">Read post</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <AuditCta lead={lead} updateLead={updateLead} />
      <Footer />
    </div>
  )
}

export function BlogPostPage({ slug }) {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const post = posts.find((item) => item.slug === slug) ?? posts[0]
  const { lead, updateLead } = useLead()
  const others = posts.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={<span className="font-semibold text-white">Blog · {post.category}</span>}
        title={post.title}
        text={post.text}
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'All posts', href: '/blog' }}
        aside={<img data-clip-reveal src={post.image} alt="" className="aspect-[4/3] w-full rounded-[28px] object-cover" />}
      />

      <section data-page-reveal className="bg-white py-[64px] md:py-[80px] lg:py-[96px]">
        <Container>
          <div data-stagger className="grid max-w-[860px] gap-10">
            {post.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-[26px] font-semibold tracking-[-0.5px]">{section.heading}</h2>
                <p className="pt-3 text-[16.5px] leading-[27px] text-[#5a6378]">{section.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <p className="text-[22px] font-semibold">Keep reading</p>
            <ul data-stagger className="mt-5 grid gap-4 sm:grid-cols-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <a href={`/blog/${item.slug}`} className="block h-full rounded-[20px] bg-[#eff2ff] p-5 transition hover:bg-[#e3e9ff]">
                    <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#2457ff]">{item.category}</p>
                    <p className="pt-2 text-[17px] font-semibold leading-[24px]">{item.title}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <AuditCta lead={lead} updateLead={updateLead} />
      <Footer />
    </div>
  )
}
