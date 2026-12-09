import { business, hours, location } from '../content.ts'

// Filas a lo ancho, alternando dos tonos de negro; todo al mismo tamaño grande.
const row = 'flex min-h-[5.5rem] items-end py-5 sm:min-h-[9.5rem] sm:py-7'
const big = 'font-display text-display font-medium uppercase leading-[0.95]'

export default function Location() {
  return (
    <section id="como-llegar" aria-labelledby="como-llegar-t">
      <div className={`${row} bg-negro`}>
        <div className="frame">
          <h2 id="como-llegar-t" className="text-head" data-reveal>{location.title}</h2>
        </div>
      </div>
      <div className={`${row} bg-negro-2`}>
        <div className="frame">
          <a href={business.mapsUrl} target="_blank" rel="noopener" className={`${big} underline-offset-[0.12em] hover:underline`} data-reveal>
            {business.address}
          </a>
          <p className="mt-3 text-lead text-gris" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{business.reference}</p>
        </div>
      </div>
      <div className={`${row} bg-negro`}>
        <p className={`frame ${big}`} data-reveal>
          {business.locality}, {business.region}
        </p>
      </div>
      <div className="bg-negro-2 py-7 sm:py-9">
        <dl className="frame grid gap-x-16 gap-y-2 sm:grid-cols-2" data-reveal>
          {hours.lines.map((l) => (
            <div key={l.label} className="flex items-baseline justify-between gap-4">
              <dt className="text-lead text-gris">{l.label}</dt>
              <dd className="font-display text-lead font-extrabold uppercase tabular-nums">{l.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={`${row} bg-negro`}>
        <div className="frame flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <a href={`tel:+${business.whatsapp}`} className={`${big} tabular-nums underline-offset-[0.12em] hover:underline`} data-reveal>
            {business.phoneLabel}
          </a>
          <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener" className="btn bg-rojo text-white hover:bg-rojo-2" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {location.write} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* El mapa, en negativo para que no rompa el blanco y negro de la página. */}
      <div className="relative bg-negro-2">
        <iframe
          title={location.mapTitle}
          src={business.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[60svh] w-full [filter:grayscale(1)_invert(0.92)_contrast(0.95)]"
        />
        <div className="frame flex flex-wrap items-center gap-x-8 gap-y-4 py-7">
          <a href={business.mapsUrl} target="_blank" rel="noopener" className="font-semibold underline decoration-2 underline-offset-6 hover:decoration-4">
            {location.directions}
          </a>
          <a href={business.reviewsUrl} target="_blank" rel="noopener" className="font-semibold underline decoration-2 underline-offset-6 hover:decoration-4">
            {location.reviews}
          </a>
        </div>
      </div>
    </section>
  )
}
