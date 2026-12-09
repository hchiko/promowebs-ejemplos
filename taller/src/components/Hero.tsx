import { business, hero, nav } from '../content.ts'
import { asset } from '../hooks.ts'
import Plate from './Plate.tsx'

type Props = { plate: string; setPlate: (s: string) => void; open: { open: boolean; text: string } }

// La portada es un tablero: fichas encajadas, cada una con una sola cosa (el nombre, la frase, una foto, la patente, la acción).
export default function Hero({ plate, setPlate, open }: Props) {
  const [motor, pintura] = hero.photos
  return (
    <header className="bg-grafito py-2 text-hueso sm:py-3">
      <div className="board lg:min-h-[max(44rem,calc(100svh-1.5rem))] lg:grid-rows-[repeat(6,minmax(auto,1fr))]">
        <nav aria-label="Secciones" className="tile col-span-2 row-start-1 flex flex-wrap items-center gap-x-6 gap-y-2 bg-grafito-2 py-4 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:justify-end">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="font-medium underline-offset-6 hover:underline">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="tile col-span-2 row-start-2 flex flex-col justify-end bg-grafito-2 pt-16 lg:col-span-7 lg:row-span-3 lg:row-start-1">
          <h1 className="text-display" data-reveal>
            {business.name}
          </h1>
        </div>

        <div className="tile col-span-2 row-start-3 flex flex-col justify-between gap-6 bg-cemento text-grafito lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-2">
          <p className="max-w-[30ch] text-lead leading-[1.3]" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {business.tagline}
          </p>
          <div className="grid gap-1" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <p className="flex items-center gap-2 font-medium">
              <span aria-hidden="true" className={`inline-block size-2.5 rounded-full ${open.open ? 'bg-minio' : 'bg-gris-osc'}`} />
              {open.text}
            </p>
            <a href={business.mapsUrl} target="_blank" rel="noopener" className="text-gris-osc underline-offset-4 hover:underline">
              {business.address}, {business.locality}
            </a>
          </div>
          <a href="#agendar" className="btn hidden self-start bg-minio text-white hover:bg-minio-2 lg:inline-flex">
            {hero.cta} <span aria-hidden="true">→</span>
          </a>
        </div>

        <figure className="shutter relative col-span-1 row-start-6 min-h-56 overflow-hidden rounded-tile bg-grafito-3 lg:col-span-4 lg:row-span-3 lg:row-start-4">
          <img src={asset(motor.src)} alt={motor.alt} width={1024} height={681} className="absolute inset-0 size-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-grafito/85 px-5 py-2 text-small">{motor.caption}</figcaption>
        </figure>

        <Plate plate={plate} setPlate={setPlate} className="col-span-2 row-start-5 lg:col-span-4 lg:col-start-5 lg:row-span-3 lg:row-start-4" />

        <a
          href="#agendar"
          className="tile col-span-2 row-start-4 flex items-end justify-between gap-4 bg-minio text-lead font-semibold text-white transition hover:bg-minio-2 active:scale-[0.99] lg:hidden"
        >
          {hero.cta}
          <span aria-hidden="true">→</span>
        </a>

        <figure className="relative col-span-1 col-start-2 row-start-6 min-h-56 overflow-hidden rounded-tile bg-grafito-3 lg:col-span-4 lg:col-start-9 lg:row-span-3 lg:row-start-4">
          <img src={asset(pintura.src)} alt={pintura.alt} width={1024} height={683} className="drift absolute inset-0 size-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-grafito/85 px-5 py-2 text-small">{pintura.caption}</figcaption>
        </figure>
      </div>
    </header>
  )
}
