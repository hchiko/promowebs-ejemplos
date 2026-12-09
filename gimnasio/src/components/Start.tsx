import { start } from '../content.ts'
import { asset } from '../hooks.ts'

// "Cómo partir" impreso como una boleta: grupos con su hora, puntos guía y el resultado en una barra invertida.
export default function Start() {
  return (
    <section aria-labelledby="partir-t" className="on-cobalt bg-cobalto py-24 text-arena lg:py-36">
      <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-2">
        <div className="grid content-start gap-6 lg:col-span-5">
          <h2 id="partir-t" className="text-head" data-reveal>
            {start.heading}
          </h2>
          <p className="max-w-[30ch] text-lead" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {start.text}
          </p>
          <img
            src={asset(start.photo.src)}
            alt={start.photo.alt}
            width={1024}
            height={681}
            loading="lazy"
            className="mt-4 aspect-[4/3] w-full rounded-box object-cover lg:w-[90%]"
            data-reveal
            style={{ '--i': 2 } as React.CSSProperties}
          />
        </div>

        <div className="lg:col-span-5 lg:col-start-8" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <div className="zigzag bg-arena px-6 pt-7 pb-12 text-cobalto-2 tabular-nums sm:px-8">
            {start.groups.map((g, gi) => (
              <div key={g.title} className={gi ? 'mt-7' : ''}>
                <h3 className="font-sans text-body font-bold text-cobalto-2 normal-case tracking-normal">{g.title}</h3>
                <dl className="mt-2 grid gap-1.5">
                  {g.rows.map(([what, value]) => (
                    <div key={what} className="flex items-end gap-2">
                      <dt className="max-w-[70%]">{what}</dt>
                      <span aria-hidden="true" className="leader mb-1.5 h-2 min-w-6 flex-1" />
                      <dd className="whitespace-nowrap">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <p className="-mx-6 mt-8 flex min-h-11 items-center justify-between gap-4 bg-cobalto px-6 font-medium text-arena sm:-mx-8 sm:px-8">
              <span>{start.result[0]}</span>
              <span className="whitespace-nowrap">{start.result[1]}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
