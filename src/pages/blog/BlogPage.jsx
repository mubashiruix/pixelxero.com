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
    slug: 'how-much-does-local-seo-cost',
    title: 'How Much Does Local SEO Cost?',
    text: 'What local SEO should cost each month, what the work should include, and which promises should make you walk away.',
    category: 'Local SEO',
    image: imgConstruction,
    sections: [
      {
        heading: 'What you are paying for each month',
        body: 'Local SEO is not one task you finish and forget. Each month the work should keep your Google Business Profile correct, add real photos, ask for and reply to reviews, and improve the service and town pages on your website. It should also check that your name, phone number and hours match everywhere. If a company cannot explain the monthly work in plain words, you do not know what you are buying.',
      },
      {
        heading: 'Why prices vary so much',
        body: 'Prices vary because the work varies. A single trade in a few towns needs less work than many services across a whole city. Some companies charge for reports and meetings. Others charge for real changes to your profile and website. Ask what will be done in the first month, what will be done after that, and how you will see the results. Clear answers matter more than a low first price.',
      },
      {
        heading: 'Promises to avoid',
        body: 'Walk away from anyone who guarantees the first spot on Google. Nobody controls Google, and honest companies say so. Also avoid anyone who wants to buy reviews, stuff town names into every page, or build links from fake websites. Those tricks can get your listing or website pushed down. Steady, real work is slower, but it is the work that lasts and keeps your business safe.',
      },
      {
        heading: 'What PixelXero charges',
        body: 'At PixelXero, the Growth Plan is $199 a month and the first month is free with a new website. There is no long contract. The plan covers local SEO work on your Google listing and website, plus small updates. A website starts at $599 paid once, most sites go live in about 4 weeks, and you own your website and domain. You can start with a free website and SEO audit, and we reply in 1 business day.',
      },
      {
        heading: 'How to judge if it is working',
        body: 'Judge local SEO by calls, quote requests and bookings, not only by rankings. Rankings move up and down, and one keyword does not pay your bills. Each month, check how many people called from Google, which services they asked for, and which towns they came from. If the work is right, those numbers should grow over time. If nobody can show you that, ask harder questions.',
      },
      {
        heading: 'A simple way to decide',
        body: 'Do not buy the cheapest plan or the most expensive one. Buy clear monthly work, a fixed price in writing, and no long contract. Ask what happens if you stop paying, and make sure you own your website, domain and Google listing. If you are not sure where you stand today, ask for a free audit first and decide with clear facts in front of you.',
      },
    ],
    links: [
      { href: '/services/local-seo', anchor: 'local SEO services for local businesses' },
      { href: '/pricing', anchor: 'see our clear website and Growth Plan pricing' },
      { href: '/blog/rank-higher-on-google-maps', anchor: 'how to rank higher on Google Maps' },
      { href: '/contact', anchor: 'ask for a free website and SEO audit' },
    ],
  },
  {
    slug: 'how-to-get-more-google-reviews',
    title: 'How to Get More Google Reviews the Right Way',
    text: 'Reviews help customers choose you and help Google trust you. Here is how to ask for them without breaking any rules.',
    category: 'Local SEO',
    image: imgDentists,
    sections: [
      {
        heading: 'Ask at the right moment',
        body: 'The best time to ask is right after a good job, while the customer is still happy. A roofer can ask after the final walk around. A dentist can ask after a painless visit. Keep it simple and honest. Say that reviews help other local people find you. Most happy customers are glad to help when you ask in person and make it easy.',
      },
      {
        heading: 'Send a direct link',
        body: 'Do not tell customers to search for you and find the review button. Many will give up. Send them the direct review link from your Google Business Profile by text or email. The link should open the review box in one tap. The easier it is, the more reviews you get. A short message with the link takes less than a minute for the customer.',
      },
      {
        heading: 'Reply to every review',
        body: 'Reply to good reviews with a short thank you. Reply to bad reviews calmly, without arguing. Say you are sorry, explain briefly if needed, and offer to fix the problem offline. Future customers read your replies as much as the reviews. A calm, polite reply shows you care. It also shows Google that your business is active and paying attention.',
      },
      {
        heading: 'Never buy reviews or offer gifts',
        body: 'Google does not allow buying reviews or offering gifts, discounts or prizes for good ones. Fake reviews can be removed, and your listing can be punished. Do not ask only happy customers while hiding the link from unhappy ones either. Ask everyone the same honest way. A steady flow of real reviews, good and bad, looks natural and builds real trust over time.',
      },
      {
        heading: 'Show reviews on your website too',
        body: 'Reviews work harder when people see them in more than one place. Add your best real Google reviews to your website, near your call buttons and quote forms. Keep the customer name and words exactly as they wrote them. Never edit a review to sound better, and never make one up. Honest proof on your site helps a visitor choose you before they call.',
      },
      {
        heading: 'Make it a weekly habit',
        body: 'Reviews are not a one time push. Ask after every good job, send the link the same day, and reply within a few days. A few new reviews each month beat fifty in one week followed by silence. If you want help setting this up with your Google listing and website, PixelXero offers a free website and SEO audit and replies in 1 business day.',
      },
    ],
    links: [
      { href: '/services/local-seo', anchor: 'local SEO help for service businesses' },
      { href: '/blog/google-business-profile-basics', anchor: 'Google Business Profile basics that bring calls' },
      { href: '/industries/dentists', anchor: 'dental websites that fill your schedule' },
      { href: '/contact', anchor: 'ask for a free website and SEO audit' },
    ],
  },
{
    slug: 'roofing-website-cost',
    title: 'How Much Should a Roofing Website Cost?',
    text: 'What roofers should pay for a website, what must be included, and the questions to ask before you spend anything.',
    category: 'Roofing',
    image: imgRoofing,
    sections: [
      {
        heading: 'What you are really paying for',
        body: 'A roofing website is not just pages and photos. You are paying for clear words, fast loading, and a layout that makes calling easy. You also pay for pages for each service and town you cover. Good photos of real work help people trust you. When these parts are missing, the site may look fine but still not bring calls. Price alone tells you very little.',
      },
      {
        heading: 'What a roofing website must include',
        body: 'Your site should show roof repair, roof replacement, and other services you offer. Each service needs its own clear page. Add the towns you serve, real job photos, and a phone number people can tap on mobile. A short quote form helps too. People should see what you do, where you work, and how to reach you in a few seconds. If they must hunt, they leave.',
      },
      {
        heading: 'Cheap sites that cost you jobs',
        body: 'A very cheap site often cuts the parts that matter. It may load slowly, use stock photos, and say the same thing on every page. Your phone number may be hard to find on a phone. There may be no pages for your towns or services. That kind of site saves money at first. Then it sits there while other roofers get the calls you wanted.',
      },
      {
        heading: 'What PixelXero charges and what you get',
        body: 'At PixelXero, a website starts at $599 one time. Most sites go live in about 4 weeks. You own your website and your domain. There are no long contracts. If you want ongoing help with Google and updates, the Growth Plan is $199 a month. You can start with a free website and SEO audit. We reply in 1 business day, so you know the next step.',
      },
      {
        heading: 'Questions to ask before you pay anyone',
        body: 'Ask who owns the website and domain. Ask what pages are included and how long the work will take. Ask if the phone number will be easy to tap on mobile. Ask what happens after the site goes live. Also ask about extra costs before you agree to anything. Clear answers are a good sign. Vague answers usually mean trouble later, even if the price looks low.',
      },
      {
        heading: 'A simple way to decide',
        body: 'Do not buy the cheapest site or the most costly one. Buy a site built to get calls. Check the pages, the photos, the mobile view, and the call buttons. Make sure you own everything. If you are not sure what your current site needs, ask for a free audit first. Then decide with clear facts in front of you, not pressure from a sales call.',
      },
    ],
    links: [
      { href: '/industries/roofing', anchor: 'roofing websites built to get calls' },
      { href: '/pricing', anchor: 'see our website pricing' },
      { href: '/blog/how-much-should-a-local-business-website-cost', anchor: 'how much a local business website should cost' },
    ],
  },
  {
    slug: 'rank-higher-on-google-maps',
    title: 'How to Rank Higher on Google Maps',
    text: 'Simple, practical steps to help your local business show up higher on Google Maps and turn searches into calls.',
    category: 'Local SEO',
    image: imgPlumbing,
    sections: [
      {
        heading: 'Start with your Google Business Profile',
        body: 'Your Google Business Profile is the listing people see on Maps. Make sure your business name, phone number, hours, and service area are right. Pick the main category that fits your work best. Add clear photos of your team, your van, and real jobs. Write a short description in plain words. Wrong details can send customers to the wrong place or stop them calling you.',
      },
      {
        heading: 'Ask for reviews the right way',
        body: 'Reviews help people choose you, and they help Google trust your listing. Ask happy customers for a review after the job is done. Send them a direct link so it takes less than a minute. Reply to reviews in a short, polite way. Never buy reviews or offer gifts for good ones. A steady flow of real reviews beats a sudden burst that looks fake.',
      },
      {
        heading: 'Add services and towns clearly',
        body: 'List each service on your profile and on your website. Use the words customers use, like drain cleaning or roof repair. Add the towns you truly serve. Do not claim towns you never visit. Google wants to show nearby businesses that match the search. Clear service and town pages help Google match you to the right searches and help customers feel sure you cover them.',
      },
      {
        heading: 'Keep photos and posts fresh',
        body: 'Add new photos when you finish good jobs. Show before and after work if the customer agrees. Post short updates about services, seasonal tips, or work in a local town. You do not need to post every day. A few real updates each month show Google and customers that you are active. Old photos and no updates can make a good business look closed.',
      },
      {
        heading: 'Make your website support your listing',
        body: 'Your website should say the same name, phone number, and service area as your profile. Each main service needs its own page. Make calling easy on a phone and keep pages fast. Link your profile to the right page on your site. When your site and listing match, Google has more reason to trust you. Customers also feel safer when everything lines up.',
      },
      {
        heading: 'Be patient and check each month',
        body: 'Ranking higher on Maps takes steady work, not tricks. Check your profile each month for wrong hours or photos. Keep asking for reviews and adding real job photos. Watch which searches bring calls and which do not. If you want help, PixelXero offers a free website and SEO audit. We reply in 1 business day and tell you what to fix first.',
      },
    ],
    links: [
      { href: '/services/local-seo', anchor: 'local SEO help for service businesses' },
      { href: '/blog/google-business-profile-basics', anchor: 'Google Business Profile basics' },
      { href: '/blog/how-much-does-local-seo-cost', anchor: 'how much local SEO should cost' },
      { href: '/contact', anchor: 'ask for a free website and SEO audit' },
    ],
  },
  {
    slug: 'website-not-getting-calls',
    title: 'My Website Is Not Getting Calls: How to Fix It',
    text: 'If your website is not getting calls, these common problems are usually to blame. Here is how to check and fix them.',
    category: 'Websites',
    image: imgConstruction,
    sections: [
      {
        heading: 'Your phone number is hard to find',
        body: 'Open your website on your phone. Can you see the phone number right away? Can you tap it and call? Many owners hide the number in small text at the bottom. Others use a form only. People with a leak, a broken heater, or a sore tooth will not hunt. Put a clear call button at the top and repeat it down the page.',
      },
      {
        heading: 'Your pages do not match what people search',
        body: 'A single page that lists every service is rarely enough. People search for one problem in one town. Your site needs clear pages for each main service and area you cover. Use plain words customers use. Say what the service includes, where you work, and how to book. When the page matches the search, people stay. When it does not, they go back to Google.',
      },
      {
        heading: 'People do not trust what they see',
        body: 'Trust matters before anyone calls. Use real photos of your team and your work, not only stock photos. Show your service area, hours, and clear next steps. Add real reviews if you have them, and never make reviews up. Keep prices or price guidance honest where you can. If your site looks old or vague, people may like your work but still call someone else.',
      },
      {
        heading: 'Your site is slow or hard on mobile',
        body: 'Most local searches happen on a phone. If your site loads slowly or text is tiny, people leave fast. Buttons should be big enough to tap. Forms should ask for only what you need. Test your site on a normal phone, not just your office computer. A fast, simple mobile page gives busy people a reason to call you instead of the next business.',
      },
      {
        heading: 'Google cannot find or trust your listing',
        body: 'A good website still needs a correct Google Business Profile. Check your name, phone number, hours, category, and service area. Add real photos and ask happy customers for reviews. Make sure your website and listing say the same thing. If Google is unsure about your business, fewer people will see you on Maps. Fewer views usually means fewer calls, even with a decent website.',
      },
      {
        heading: 'Start with a free check, not a rebuild',
        body: 'You may not need a new website. Sometimes a clearer call button, better service pages, and a fixed Google listing do a lot. Other times the site is too old to fix well. PixelXero offers a free website and SEO audit and replies in 1 business day. A new website starts at $599, goes live in about 4 weeks, and you own it.',
      },
    ],
    links: [
      { href: '/services/website-design', anchor: 'website design for local businesses' },
      { href: '/contact', anchor: 'contact us for a free audit' },
      { href: '/blog/google-business-profile-basics', anchor: 'fix your Google Business Profile' },
    ],
  },
  {
    slug: 'plumber-website-emergency-calls',
    title: 'How a Plumbing Website Wins Emergency Calls',
    text: 'Emergency customers call fast. Here is what your plumbing website needs so they choose you first on their phone.',
    category: 'Plumbing',
    image: imgPlumbing,
    sections: [
      {
        heading: 'Emergency customers decide in seconds',
        body: 'When a pipe bursts, people do not read long pages. They search on their phone, look at a few options, and call. Your website must say you handle emergencies, where you work, and how to call now. Put the phone number at the top in large, clear text. Make it tap to call. Every extra step gives that customer time to pick another plumber.',
      },
      {
        heading: 'Give emergencies their own page',
        body: 'Do not hide emergency work in a long list of services. Give it its own page with a clear heading. List the problems you handle, like burst pipes, blocked drains, and no hot water. Say which towns you cover and what happens when someone calls. Keep the words simple and calm. A worried customer needs clear facts, not clever lines or long stories.',
      },
      {
        heading: 'Show proof without making claims up',
        body: 'Real photos help in an emergency. Show your van, your team, and real jobs you have done. Add real reviews from happy customers and reply to them. Never invent reviews, awards, or numbers. If you are licensed or insured, say so only if it is true. Clear proof helps a stressed customer feel safe enough to call you instead of a stranger.',
      },
      {
        heading: 'Make the mobile page fast and simple',
        body: 'Emergency searches happen on phones, often with wet hands and low patience. Your page should load fast and show the call button right away. Use large text and buttons that are easy to tap. Keep forms short, or skip the form and push the call. Test the page on your own phone. If you struggle to call from it, customers will too.',
      },
      {
        heading: 'Keep your Google listing ready too',
        body: 'Many emergency customers find you on Google Maps first. Keep your Google Business Profile correct, with the right phone number, hours, services, and service area. Add fresh photos and ask for real reviews after good jobs. Make sure your website says the same thing as your listing. When both match, Google and customers have more reason to trust and choose your business.',
      },
      {
        heading: 'What to do next',
        body: 'Check your site on your phone today. Time how long it takes to find and tap your number. Read your emergency page as a worried customer would. Fix unclear words, old photos, and wrong hours first. If you want help, PixelXero offers a free website and SEO audit. Websites start at $599, with no long contracts, and you own your site.',
      },
    ],
    links: [
      { href: '/industries/plumbing', anchor: 'plumbing websites that win calls' },
      { href: '/services/local-seo', anchor: 'local SEO for plumbers' },
      { href: '/pricing', anchor: 'see website pricing from $599' },
    ],
  },
  {
    slug: 'why-local-businesses-lose-calls-on-google',
    title: 'Why local businesses lose calls on Google',
    text: 'Most lost calls come from three simple problems. Here is how to spot them on your own business.',
    category: 'Local SEO',
    image: imgRoofing,
    links: [
      { href: '/services/local-seo', anchor: 'local SEO that gets you found on Google' },
      { href: '/blog/rank-higher-on-google-maps', anchor: 'how to rank higher on Google Maps' },
      { href: '/contact', anchor: 'ask for a free website and SEO audit' },
    ],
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
    links: [
      { href: '/services/website-design', anchor: 'website design for local businesses' },
      { href: '/pricing', anchor: 'see website pricing from $599' },
      { href: '/blog/website-not-getting-calls', anchor: 'why your website is not getting calls' },
    ],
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
    links: [
      { href: '/services/local-seo', anchor: 'local SEO help for service businesses' },
      { href: '/blog/how-to-get-more-google-reviews', anchor: 'how to get more Google reviews' },
      { href: '/contact', anchor: 'ask for a free website and SEO audit' },
    ],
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
    links: [
      { href: '/pricing', anchor: 'see our website pricing' },
      { href: '/blog/roofing-website-cost', anchor: 'how much a roofing website should cost' },
      { href: '/contact', anchor: 'ask for a free website and SEO audit' },
    ],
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
    links: [
      { href: '/industries/dentists', anchor: 'dental websites that fill your schedule' },
      { href: '/services/local-seo', anchor: 'local SEO for dentists' },
      { href: '/pricing', anchor: 'see website pricing from $599' },
    ],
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
    links: [
      { href: '/industries/hvac-heating', anchor: 'HVAC websites that get booked jobs' },
      { href: '/services/local-seo', anchor: 'local SEO for HVAC companies' },
      { href: '/blog/website-not-getting-calls', anchor: 'why your website is not getting calls' },
    ],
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
          <img data-clip-reveal fetchPriority="high" decoding="async"
            src={posts[0].image}
            alt="Local trade business at work"
            className="aspect-[4/3] w-full rounded-[28px] object-cover"
          />
        }
      />

      <section data-page-reveal id="posts" className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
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
                    alt={post.title}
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
  const post = posts.find((item) => item.slug === slug)
  if (!post) {
    return (
      <div className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
        <Header />
        <section className="py-[48px] md:py-[56px] lg:py-[64px]">
          <Container>
            <h1 className="text-[36px] font-semibold tracking-[-1px]">This post does not exist.</h1>
            <p className="pt-3 max-w-[560px] text-[16.5px] leading-[27px] text-[#5a6378]">
              It may have moved. Read the latest advice on the blog, or ask for a free website and SEO audit.
            </p>
            <p className="pt-6">
              <a href="/blog" className="font-semibold text-[#2457ff] underline-offset-4 hover:underline">Go to the blog</a>
            </p>
          </Container>
        </section>
        <Footer />
      </div>
    )
  }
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
        aside={<img data-clip-reveal loading="lazy" decoding="async" src={post.image} alt={post.title} className="aspect-[4/3] w-full rounded-[28px] object-cover" />}
      />

      <section data-page-reveal className="bg-white py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div data-stagger className="grid max-w-[860px] gap-10">
            {post.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-[26px] font-semibold tracking-[-0.5px]">{section.heading}</h2>
                <p className="pt-3 text-[16.5px] leading-[27px] text-[#5a6378]">{section.body}</p>
              </div>
            ))}
          </div>

          {post.links && (
            <div className="mt-12 max-w-[860px] rounded-[20px] bg-[#eff2ff] p-6">
              <p className="text-[18px] font-semibold">Useful next steps</p>
              <ul className="mt-3 grid gap-2">
                {post.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[16px] font-medium text-[#2457ff] underline-offset-4 hover:underline">
                      {link.anchor}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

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
