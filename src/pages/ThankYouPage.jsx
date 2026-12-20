import Header from '../components/home/Header.jsx'
import Footer from '../components/home/Footer.jsx'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'

export default function ThankYouPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-[#0b1a4a] pb-[64px] lg:pb-[80px]">
          <Container className="relative pt-[120px] lg:pt-[140px]">
            <p className="text-[12.5px] font-semibold tracking-[2px] text-[#7fa6ff] uppercase sm:text-[14px]">
              Thank you
            </p>
            <h1 className="pt-4 text-[40px] leading-[1.06] font-semibold tracking-[-1.2px] text-white sm:text-[56px] lg:text-[64px] lg:tracking-[-1.6px]">
              We got your request.
              <span className="block text-[#7fa6ff]">Talk soon.</span>
            </h1>
            <p className="max-w-[560px] pt-5 text-[17px] leading-[28px] text-[#c7d2f5] sm:text-[18px]">
              We reply within 1 business day with clear next steps for your free website and
              SEO audit. No obligation, and your details stay private.
            </p>
            <div className="flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row">
              <Button href="/our-work" className="w-full sm:w-auto">
                See our work
              </Button>
              <Button href="/blog" variant="light" className="w-full sm:w-auto">
                Read the blog
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  )
}
