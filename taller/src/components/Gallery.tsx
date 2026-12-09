import { gallery } from '../content.ts'
import { asset } from '../hooks.ts'

// Hoja de fotos apretada: columnas con las fotos en su proporción natural, una línea de texto bajo cada una.
export default function Gallery() {
  return (
    <section id="taller" aria-labelledby="taller-t" className="py-20 lg:py-28">
      <div className="board mb-10 lg:mb-16">
        <h2 id="taller-t" className="col-span-2 px-3 text-head lg:col-span-6" data-reveal>
          {gallery.title}
        </h2>
        <p className="col-span-2 mt-5 max-w-[34ch] px-3 text-lead leading-[1.3] lg:col-span-5 lg:col-start-8 lg:mt-0" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          {gallery.statement}
        </p>
      </div>
      <div className="mx-auto max-w-[100rem] columns-2 gap-2 px-2 sm:px-3 lg:columns-4">
        {gallery.photos.map((p, i) => (
          <figure key={p.src} className="mb-4 break-inside-avoid" data-reveal style={{ '--i': i % 4 } as React.CSSProperties}>
            <img src={asset(p.src)} alt={p.alt} loading="lazy" className="max-h-[19rem] w-full rounded-tile object-cover" />
            <figcaption className="mt-1.5 px-2 text-small text-gris-osc">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
