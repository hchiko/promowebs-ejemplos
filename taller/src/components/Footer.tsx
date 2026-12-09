import { business, footer, credits, hero } from '../content.ts'

// El nombre cierra la página armado con bloques: cada letra recortada en su propio rectángulo, de alturas distintas,
// como piezas ordenadas en el panel del taller. Colores y alturas se repiten en este orden.
const tones = ['bg-minio text-grafito', 'bg-cemento text-grafito', 'bg-grafito-3 text-hueso', 'bg-hueso text-grafito']
const heights = ['h-[100%]', 'h-[72%]', 'h-[88%]', 'h-[64%]', 'h-[94%]', 'h-[78%]', 'h-[84%]']

export default function Footer() {
  const word = business.name.split(' ').at(-1)!.toUpperCase()
  return (
    <footer className="bg-grafito pt-2 text-hueso sm:pt-3">
      <div aria-hidden="true" className="mx-auto flex h-[22svh] max-w-[100rem] items-end gap-1 px-2 sm:px-3 lg:h-[34svh]">
        {[...word].map((ch, i) => (
          <span
            key={i}
            className={`grid flex-1 place-items-center rounded-tile font-semibold leading-none ${tones[i % tones.length]} ${heights[i % heights.length]} text-[clamp(2.5rem,1rem+8vw,10rem)]`}
          >
            {ch}
          </span>
        ))}
      </div>

      <div className="board mt-2 pb-2">
        <div className="tile col-span-2 flex flex-col justify-between gap-6 bg-grafito-2 lg:col-span-5">
          <p className="text-lead">{business.tagline}</p>
          <a href="#agendar" className="btn self-start bg-minio text-white hover:bg-minio-2">
            {hero.cta}
          </a>
        </div>
        <address className="tile col-span-2 grid content-start gap-2 bg-grafito-2 not-italic lg:col-span-4">
          <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener" className="font-medium underline-offset-4 hover:underline">
            WhatsApp {business.phoneLabel}
          </a>
          <a href={`tel:+${business.whatsapp}`} className="font-medium underline-offset-4 hover:underline">
            {footer.call}
          </a>
          <a href={business.mapsUrl} target="_blank" rel="noopener" className="font-medium underline-offset-4 hover:underline">
            {business.address}, {business.locality}
          </a>
          <a href={business.instagram.url} target="_blank" rel="noopener" className="font-medium underline-offset-4 hover:underline">
            {business.instagram.label}
          </a>
        </address>
        <div className="tile col-span-2 grid content-start gap-3 bg-grafito-2 text-small text-cemento lg:col-span-3">
          <p>{footer.imprint}</p>
          <p>
            {footer.creditsLabel}:{' '}
            {credits.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-hueso">
                  {c.what}
                </a>{' '}
                ({c.by}, {c.license}){i < credits.length - 1 ? ' · ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
