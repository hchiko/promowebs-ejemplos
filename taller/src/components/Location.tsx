import { business, hours, location } from '../content.ts'

export default function Location() {
  return (
    <section id="como-llegar" aria-labelledby="como-llegar-t" className="py-20 lg:py-28">
      <div className="board">
        <div className="tile col-span-2 flex flex-col justify-between gap-10 bg-grafito text-hueso lg:col-span-5 lg:row-span-2">
          <h2 id="como-llegar-t" className="text-head" data-reveal>
            {location.title}
          </h2>
          <div data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            <a href={business.mapsUrl} target="_blank" rel="noopener" className="block text-head leading-[1] tracking-[-0.04em] underline-offset-[0.12em] hover:underline">
              {business.address}
            </a>
            <p className="mt-3 text-lead">{business.locality}</p>
            <p className="mt-4 max-w-[38ch] text-cemento">{business.reference}</p>
          </div>
        </div>

        <div className="tile col-span-2 bg-hueso lg:col-span-3" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <h3 className="text-lead">{location.hoursTitle}</h3>
          <dl className="mt-4 grid gap-2">
            {hours.lines.map((l) => (
              <div key={l.label} className="flex items-baseline justify-between gap-4">
                <dt>{l.label}</dt>
                <dd className="font-semibold tabular-nums">{l.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-2 overflow-hidden rounded-tile bg-cemento lg:col-span-4 lg:row-span-2" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          <iframe title={location.mapTitle} src={business.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block aspect-[4/5] size-full min-h-80 lg:aspect-auto" />
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-2 lg:col-span-3 lg:col-start-6 lg:row-start-2 lg:grid-cols-1">
          <a href={business.mapsUrl} target="_blank" rel="noopener" className="tile flex items-end justify-between gap-3 bg-minio font-semibold text-white transition hover:bg-minio-2 active:scale-[0.99]">
            {location.directions} <span aria-hidden="true">→</span>
          </a>
          <a href={business.reviewsUrl} target="_blank" rel="noopener" className="tile flex items-end justify-between gap-3 bg-hueso font-semibold transition hover:bg-cemento active:scale-[0.99]">
            {location.reviews} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
