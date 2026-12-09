import { business, hours, location } from '../content.ts'

export default function Location() {
  return (
    <section id="como-llegar" aria-labelledby="como-llegar-t" className="bg-tiza py-14 text-pizarra lg:py-40">
      <div className="frame grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="como-llegar-t" className="text-head" data-reveal>{location.title}</h2>
          <p className="mt-6 text-head leading-[1.05]" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            <a href={business.mapsUrl} target="_blank" rel="noopener" className="underline-offset-[0.12em] hover:underline">
              {business.address}
            </a>
          </p>
          <p className="mt-2 text-lead" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{business.locality}, {business.region}</p>
          <p className="mt-4 max-w-[38ch] text-gris-osc" data-reveal style={{ '--i': 2 } as React.CSSProperties}>{business.reference}</p>
          <dl className="mt-10 grid max-w-md gap-y-2" data-reveal style={{ '--i': 3 } as React.CSSProperties}>
            {hours.lines.map((l) => (
              <div key={l.label} className="flex items-baseline justify-between gap-6 text-lead">
                <dt>{l.label}</dt>
                <dd className="font-semibold tabular-nums">{l.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4" data-reveal style={{ '--i': 4 } as React.CSSProperties}>
            <a href={business.mapsUrl} target="_blank" rel="noopener" className="btn bg-pizarra text-tiza hover:bg-pizarra-2">
              {location.directions}
            </a>
            <a href={business.reviewsUrl} target="_blank" rel="noopener" className="font-semibold underline decoration-2 underline-offset-6 hover:decoration-4">
              {location.reviews}
            </a>
          </div>
        </div>
        {/* El mapa grande, con las mismas esquinas que el vale y un borde de choclo como el plato. */}
        <div className="lg:col-span-7" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          <div className="overflow-hidden rounded-card border-[10px] border-choclo bg-tiza-2">
            <iframe
              title={location.mapTitle}
              src={business.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/5] w-full sm:aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
