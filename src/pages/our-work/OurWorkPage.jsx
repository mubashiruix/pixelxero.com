
import { useState, useRef } from 'react'
import usePageAnimations from '../../lib/usePageAnimations.js'
import Header from '../../components/home/Header.jsx'
import Footer from '../../components/home/Footer.jsx'
import Reviews from '../../components/home/Reviews.jsx'
import AuditCta from '../../components/home/AuditCta.jsx'
import Container from '../../components/ui/Container.jsx'
import { Eyebrow, SectionTitle } from '../../components/ui/Typography.jsx'
import PageHero from '../../components/site/PageHero.jsx'
import imgStore from '../../assets/images/services/svc-web-design.webp'
import imgTour from '../../assets/images/services/svc-hero-tour.webp'
import imgMembership from '../../assets/images/services/svc-hero-membership.webp'
import imgPackaging from '../../assets/images/services/svc-landing.webp'

const filters = ['All', 'Websites', 'Online stores', 'Lead forms']

// Each project has one kind (shown as a tag) that the filter pills match on.
const kindFor = { 'Online stores': 'Store', 'Lead forms': 'Lead form' }

const projects = [
  {
    name: 'Custom Filters Direct',
    url: 'customfiltersdirect.com',
    text: 'Online store for custom air filters, with a quote request on every product.',
    tags: ['Website', 'Store'],
    image: imgStore,
    alt: 'Custom Filters Direct online store homepage, built by PixelXero',
  },
  {
    name: 'Up Estimating',
    url: 'upestimating.com',
    text: 'Construction estimating site built around a free quote and a plan upload.',
    tags: ['Website', 'Lead form'],
    href: '/work/up-estimating',
    image: null,
  },
  {
    name: 'Arvia Tours',
    url: 'arviatours.com',
    text: 'Tour booking site with a clear booking button on every page.',
    tags: ['Website', 'Booking'],
    image: imgTour,
    alt: 'Arvia Tours booking website homepage, built by PixelXero',
  },
  {
    name: 'Ella Mason',
    url: 'ellamason.com',
    text: 'Membership site with plans and pricing that explain themselves.',
    tags: ['Website', 'Membership'],
    image: imgMembership,
    alt: 'Ella Mason membership website homepage, built by PixelXero',
  },
  {
    name: 'Pack and Packaging',
    url: 'packandpackaging.com',
    text: 'Retail packaging site with product pages and a quote form.',
    tags: ['Website', 'Store'],
    image: imgPackaging,
    alt: 'Pack and Packaging retail site with product boxes, built by PixelXero',
  },
  {
    name: 'Palmer Estimating',
    url: 'palmerestimating.com',
    href: 'https://palmerestimating.com',
    text: 'Estimating services site that asks for a sample quote up front.',
    tags: ['Website', 'Lead form'],
    image: null,
  },
]

const auditCopy = {
  title: 'Want a site like these? Let us look at yours.',
  text: 'Tell us about your business and what you need first. We check your site and send you a clear plan with one fixed price.',
  checks: [
    'A list of what to fix on your site and Google listing',
    'How you compare with your top 3 competitors',
    'A simple plan with one fixed price',
  ],
}

const emptyLead = { name: '', phone: '', website: '', email: '' }

function ProjectCard({ project }) {
  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-gradient-to-br from-[#1f3fbf] to-[#0b1a4a]">
        {project.image ? (
          <img src={project.image} alt={project.alt} loading="lazy" decoding="async" className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <span className="flex size-full items-center justify-center text-[22px] font-semibold text-white/85">{project.name}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-[#eef3ff] px-3 py-1 text-[12px] font-semibold text-[#2457ff]">{tag}</span>
            ))}
        </div>
        <p className="pt-3 text-[20px] font-bold">{project.name}</p>
        <p className="pt-1 text-[13px] text-[#6b7690]">{project.url}</p>
        <p className="pt-2 text-[15px] leading-[23px] text-[#5a6378]">{project.text}</p>
      </div>
    </>
  )
  const className = 'group flex flex-col rounded-[24px] bg-white p-4 shadow-[0_0_0_1px_rgba(11,26,74,0.06),0_24px_44px_-34px_rgba(11,26,74,0.35)] transition duration-300 hover:-translate-y-1'
  return project.href ? (
    <a href={project.href} {...(project.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={className}>{body}</a>
  ) : (
    <article className={className}>{body}</article>
  )
}

export default function OurWorkPage() {
  const pageRef = useRef(null)
  usePageAnimations(pageRef)
  const [lead, setLead] = useState(emptyLead)
  const updateLead = (key, value) => setLead((current) => ({ ...current, [key]: value }))
  const [active, setActive] = useState('All')
  const visible = active in kindFor ? projects.filter((project) => project.tags.includes(kindFor[active])) : projects

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-white text-[#0b1430]">
      <Header />

      <PageHero
        eyebrow={<span className="font-semibold text-white">Our work</span>}
        title="Websites We Built."
        accent="Pages That Work."
        text="A look at recent projects. Each one is designed and built around one clear goal: getting the call."
        primary={{ label: 'Free website & SEO audit' }}
        secondary={{ label: 'See the projects', href: '#projects' }}
        aside={
          <div data-stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              ['6', 'recent projects, built in-house'],
              ['4 wks', 'from start to live site'],
            ].map(([value, text]) => (
              <div key={text} className="rounded-[20px] bg-white/[0.07] px-6 py-6 ring-1 ring-inset ring-white/10">
                <p className="text-[38px] font-semibold text-[#8fb0ff]">{value}</p>
                <p className="pt-1 text-[14.5px] text-white/75">{text}</p>
              </div>
            ))}
          </div>
        }
      />

      <section data-page-reveal id="projects" className="bg-[#f4f7ff] py-[48px] md:py-[56px] lg:py-[64px]">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col items-start">
              <Eyebrow>Recent projects</Eyebrow>
              <SectionTitle className="pt-4">
                Real sites for <span className="text-[#2457ff]">real businesses.</span>
              </SectionTitle>
              <p className="pt-4 text-[18px] leading-[28.8px] text-[#5a6378]">Each one starts from the business, not a template.</p>
            </div>
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active === filter}
                  onClick={() => setActive(filter)}
                  className={`h-[40px] shrink-0 rounded-full px-5 text-[14px] font-semibold transition ${
                    active === filter ? 'bg-[#2457ff] text-white' : 'bg-white text-[#0b1430] shadow-[0_0_0_1px_rgba(11,26,74,0.1)] hover:bg-[#eef3ff]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div data-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section data-page-reveal className="bg-[#06102e] py-[48px] text-white md:py-[56px] lg:py-[64px]">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <Eyebrow>Featured case study</Eyebrow>
            <h2 className="pt-4 text-[34px] leading-[1.12] font-semibold tracking-[-0.9px] sm:text-[44px]">
              Up Estimating: <span className="text-[#8fb0ff]">a site built around the quote.</span>
            </h2>
            <p className="pt-4 text-[17px] leading-[28px] text-white/75">
              A construction estimating company needed visitors to upload plans and ask for a quote. We built a page that makes that the obvious next step.
            </p>
            <a
              href="/work/up-estimating"
              className="mt-8 inline-flex h-[52px] items-center justify-center rounded-[14px] bg-[#2457ff] px-7 text-[16px] font-semibold text-white transition hover:bg-[#3b68ff]"
            >
              Read the case study
            </a>
          </div>
          <div className="rounded-[26px] bg-gradient-to-br from-[#1D5A3B] to-[#0f2e1f] p-8 text-[#F3EDE3] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
            <p className="text-[12px] font-bold tracking-[1px] uppercase text-[#F2A31B]">Up Estimating</p>
            <p className="pt-3 text-[30px] leading-[36px] font-bold">Construction estimating that wins bids</p>
            <p className="pt-4 text-[15px] leading-[24px] text-[#F3EDE3]/80">Quote form beside the headline. Turnaround and pricing in view. Four clear steps from plans to quote.</p>
          </div>
        </Container>
      </section>

      <Reviews />
      <div id="free-audit">
        <AuditCta lead={lead} updateLead={updateLead} copy={auditCopy} />
      </div>

      <Footer />
    </div>
  )
}
