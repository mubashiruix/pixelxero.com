
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'

/**
 * Hero used by the service, About, Pricing and work pages. Same dark panel and
 * type scale as the home hero. `aside` is the page's own visual (mockup or card).
 */
export default function PageHero({ eyebrow, title, accent, text, primary, secondary, aside, leftClassName = '', children }) {
  return (
    <section className="relative overflow-hidden rounded-b-[36px] bg-[#06102e] pt-[120px] pb-[64px] text-white sm:rounded-b-[56px] lg:pt-[190px] lg:pb-[96px]">
      <div aria-hidden className="pointer-events-none absolute -left-[260px] top-[200px] size-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,255,0.5),rgba(36,87,255,0))]" />
      <Container className="relative grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className={`flex min-w-0 flex-col items-start ${leftClassName}`}>
          {eyebrow && (
            <nav data-hero="crumb" aria-label="Breadcrumb" className="inline-flex h-[36px] items-center gap-2 rounded-full bg-white/10 px-[14px] text-[13.5px] font-medium text-white/75">
              {eyebrow}
            </nav>
          )}
          <h1 data-hero="title" className="pt-6 text-[40px] leading-[1.08] font-semibold tracking-[-1.2px] sm:text-[50px] lg:text-[54px] lg:leading-[58px] lg:tracking-[-1.9px]">
            {title}
            {accent && <span className="block leading-[1.08] bg-gradient-to-r from-[#8fb0ff] to-[#5cd3ff] bg-clip-text text-transparent">{accent}</span>}
          </h1>
          {text && <p data-hero="copy" className="pt-5 max-w-[600px] text-[17px] leading-[28px] text-white/80 sm:text-[19px] sm:leading-[29.5px]">{text}</p>}
          {(primary || secondary) && (
            <div className="flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row">
              {primary && (
                <Button data-hero="cta-item" href={primary.href ?? '/contact#free-audit'} className="w-full shadow-[0px_14px_14px_-4px_rgba(36,87,255,0.8)] sm:w-auto">
                  {primary.label}
                </Button>
              )}
              {secondary && (
                <a
                  data-hero="cta-item"
                  href={secondary.href}
                  className="inline-flex h-[52px] w-full items-center justify-center rounded-[14px] bg-white/10 px-6 text-[16px] font-semibold text-white transition hover:bg-white/15 sm:w-auto"
                >
                  {secondary.label}
                </a>
              )}
            </div>
          )}
          {children}
        </div>
        {aside && <div data-hero="photo" className="relative min-w-0">{aside}</div>}
      </Container>
    </section>
  )
}
