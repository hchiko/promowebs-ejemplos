import { business, credits, footer, hero, waUrl } from '../content.ts'

// Pie: columnas arriba y el nombre de lado a lado abajo.
export default function Footer() {
  return (
    <footer className="on-cobalt bg-cobalto text-arena">
      <div className="frame grid gap-8 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-2">
        <div className="grid content-start gap-5 lg:col-span-4">
          <p className="text-lead">{business.tagline}</p>
          <a href={waUrl(hero.ctaMessage)} target="_blank" rel="noopener" className="btn self-start justify-self-start bg-arena text-cobalto hover:bg-white">
            {hero.cta}
          </a>
        </div>
        <address className="grid content-start gap-1 not-italic lg:col-span-3 lg:col-start-6">
          <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener" className="py-1 font-medium underline-offset-4 hover:underline">
            WhatsApp {business.phoneLabel}
          </a>
          <a href={business.mapsUrl} target="_blank" rel="noopener" className="py-1 font-medium underline-offset-4 hover:underline">
            {business.address}, {business.locality}
          </a>
          <a href={business.instagram.url} target="_blank" rel="noopener" className="py-1 font-medium underline-offset-4 hover:underline">
            {business.instagram.label}
          </a>
        </address>
        <div className="grid content-start gap-3 text-small sm:col-span-2 lg:col-span-4 lg:col-start-9">
          <p>{footer.imprint}</p>
          <p>
            {footer.creditsLabel}:{' '}
            {credits.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-white">
                  {c.what}
                </a>{' '}
                ({c.by}, {c.license}){i < credits.length - 1 ? ' · ' : '.'}
              </span>
            ))}{' '}
            {footer.model}
          </p>
        </div>
      </div>
      <p aria-hidden="true" className="display overflow-hidden px-2 pb-2 text-center text-[16.4vw] leading-[0.8] whitespace-nowrap">
        {business.name}
      </p>
    </footer>
  )
}
