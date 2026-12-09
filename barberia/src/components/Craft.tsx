import { craft } from '../content.ts'
import { asset } from '../hooks.ts'

// Una hilera de cuadros chicos a lo ancho, en un campo negro casi vacío.
export default function Craft() {
  return (
    <section id="oficio" aria-labelledby="oficio-t" className="flex flex-col gap-12 py-28 lg:py-40">
      <div className="frame" data-reveal>
        <h2 id="oficio-t" className="text-head">{craft.title}</h2>
        <p className="mt-4 text-lead text-gris">{craft.photos.length} fotos</p>
      </div>
      <ul
        className="frame grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4 sm:gap-x-4"
        data-reveal
        style={{ '--i': 1 } as React.CSSProperties}
      >
        {craft.photos.map((p) => (
          <li key={p.src}>
            <figure className="group">
              <div className="overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <img
                  src={asset(p.src)}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className={`aspect-[2/3] w-full object-cover `}
                  style={{ objectPosition: p.position }}
                />
              </div>
              <figcaption className="mt-3 text-small text-gris">{p.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
