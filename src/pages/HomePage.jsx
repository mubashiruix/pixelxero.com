import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import Hero from '../components/home/Hero.jsx'
import QuickCheck from '../components/home/QuickCheck.jsx'
import ClientLogos from '../components/home/ClientLogos.jsx'
import Services from '../components/home/Services.jsx'
import Industries from '../components/home/Industries.jsx'
import WebsiteShowcase from '../components/home/WebsiteShowcase.jsx'
import Steps from '../components/home/Steps.jsx'
import AuditCta from '../components/home/AuditCta.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import Team from '../components/home/Team.jsx'
import Pricing from '../components/home/Pricing.jsx'
import Faq from '../components/home/Faq.jsx'
import FreeReview from '../components/home/FreeReview.jsx'
import FinalCta from '../components/home/FinalCta.jsx'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QuickCheck />
        <ClientLogos />
        <Services />
        <Industries />
        <WebsiteShowcase />
        <Steps />
        <AuditCta />
        <Testimonials />
        <Team />
        <Pricing />
        <Faq />
        <FreeReview />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
