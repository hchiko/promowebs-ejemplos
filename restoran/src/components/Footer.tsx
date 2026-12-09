import { business, footer, credits, hero } from '../content.ts'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-choclo text-pizarra">
      <div className="frame grid gap-12 pt-16 lg:grid-cols-12 lg:pt-32">
        <div className="lg:col-span-7">
          <h2 className="max-w-[16ch] text-head" data-reveal>{footer.signOff}</h2>
          <a href="#pedir" className="btn mt-10 bg-pizarra text-tiza hover:bg-pizarra-2" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {hero.cta}
          </a>
        </div>
        <address className="grid content-start gap-3 text-lead not-italic lg:col-span-4 lg:col-start-9" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener" className="font-semibold underline-offset-4 hover:underline">WhatsApp {business.phoneLabel}</a>
          <a href={`tel:+${business.whatsapp}`} className="font-semibold underline-offset-4 hover:underline">{footer.call}</a>
          <a href={business.mapsUrl} target="_blank" rel="noopener" className="font-semibold underline-offset-4 hover:underline">{business.address}, {business.locality}</a>
          <a href={business.instagram.url} target="_blank" rel="noopener" className="font-semibold underline-offset-4 hover:underline">{business.instagram.label}</a>
        </address>
      </div>

      {/* El plato vuelve en grande, con el nombre adentro, cortado por el borde inferior. */}
      <div aria-hidden="true" className="relative mt-12 lg:mt-20 h-[42vw] max-h-[30rem] min-h-[13rem] overflow-hidden">
        <div className="absolute top-0 left-1/2 grid aspect-square w-[92vw] max-w-[64rem] -translate-x-1/2 justify-items-center rounded-full border-[2.4vw] border-pizarra-2 bg-pizarra pt-[15%] text-tiza sm:pt-[11%] lg:border-[1.6rem]">
          <span className="text-[clamp(1.75rem,0.25rem+8.5vw,8rem)] leading-none font-medium tracking-[-0.03em]">{business.name}</span>
        </div>
      </div>

      <div className="bg-pizarra text-gris">
        <div className="frame grid gap-2 py-6 text-small sm:grid-cols-[1fr_2fr] sm:gap-8">
          <p>{footer.imprint}</p>
          <p className="sm:text-right">
            {footer.creditsLabel}:{' '}
            {credits.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-tiza">{c.what}</a> ({c.by}, {c.license}){i < credits.length - 1 ? ' · ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
