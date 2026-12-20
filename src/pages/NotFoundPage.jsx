import Header from '../components/home/Header.jsx'
import Footer from '../components/home/Footer.jsx'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-[#0b1a4a] pb-[64px] lg:pb-[80px]">
          <Container className="relative pt-[120px] lg:pt-[140px]">
            <p className="text-[12.5px] font-semibold tracking-[2px] text-[#7fa6ff] uppercase sm:text-[14px]">
              404 · Page not found
            </p>
            <h1 className="pt-4 text-[40px] leading-[1.06] font-semibold tracking-[-1.2px] text-white sm:text-[56px] lg:text-[64px] lg:tracking-[-1.6px]">
              This page does not exist.
              <span className="block text-[#7fa6ff]">Let us get you back on track.</span>
            </h1>
            <p className="max-w-[560px] pt-5 text-[17px] leading-[28px] text-[#c7d2f5] sm:text-[18px]">
              The link may be old, or the address may have a typo. Here are the pages most
              visitors are looking for.
            </p>
            <div className="flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row">
              <Button href="/contact#free-audit" className="w-full sm:w-auto">
                Free website &amp; SEO audit
              </Button>
              <Button href="/" variant="light" className="w-full sm:w-auto">
                Go to homepage
              </Button>
            </div>
          </Container>
        </section>
        <section className="bg-white py-[64px] md:py-[80px] lg:py-[96px]">
          <Container>
            <h2 className="text-[28px] leading-[1.15] font-semibold tracking-[-0.8px] text-[#0b1430] sm:text-[34px]">
              Popular pages
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['/services', 'Our services', 'Website design, local SEO and landing pages.'],
                ['/industries', 'Industries we serve', 'Websites for roofers, plumbers, HVAC and more.'],
                ['/pricing', 'Pricing', 'Websites from $599, fixed price in writing.'],
                ['/blog', 'Blog', 'Simple local SEO tips to get more calls.'],
              ].map(([href, title, text]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="block h-full rounded-[20px] bg-[#eff2ff] p-5 transition hover:bg-[#e3e9ff]"
                  >
                    <span className="text-[18px] font-semibold text-[#0b1430]">{title}</span>
                    <span className="block pt-2 text-[15px] leading-[22px] text-[#5a6378]">{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  )
}
