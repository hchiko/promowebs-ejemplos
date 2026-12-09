import { services, clp } from '../content.ts'
import { asset } from '../hooks.ts'

type Props = { selected: string[]; toggle: (id: string) => void }
const all = services.groups.flatMap((g) => g.items)
// Ancho de cada grupo en el tablero de escritorio (12 columnas), en el orden de services.groups.
const spans = ['lg:col-span-4', 'lg:col-span-5', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-5']

export default function Services({ selected, toggle }: Props) {
  const total = all.filter((s) => selected.includes(s.id)).reduce((a, s) => a + s.price, 0)
  return (
    <section id="servicios" aria-labelledby="servicios-t" className="py-20 lg:py-28">
      <div className="board">
        <div className="col-span-2 px-3 pb-6 lg:col-span-7 lg:pb-10">
          <h2 id="servicios-t" className="text-head" data-reveal>
            {services.title}
          </h2>
          <p className="mt-5 text-lead" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {services.intro}
          </p>
        </div>
        <p className="tile col-span-2 self-end bg-cemento lg:col-span-5" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          {services.disclaimer}
        </p>

        {services.groups.map((g, gi) => (
          <div key={g.id} className={`tile col-span-2 bg-hueso ${spans[gi]}`} data-reveal style={{ '--i': gi % 3 } as React.CSSProperties}>
            <h3 className="text-lead">{g.name}</h3>
            <ul className="mt-4 grid gap-1.5">
              {g.items.map((s) => {
                const on = selected.includes(s.id)
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(s.id)}
                      className={`flex w-full items-start justify-between gap-4 rounded-tile px-3 py-2.5 text-left transition active:scale-[0.99] ${on ? 'bg-minio text-white' : 'bg-cemento-2 hover:bg-cemento'}`}
                    >
                      <span>
                        <span className="block font-medium">{s.name}</span>
                        {s.note && <span className={`block text-small ${on ? 'text-white/85' : 'text-gris-osc'}`}>{s.note}</span>}
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums">
                        <span className="sr-only">desde </span>
                        {clp(s.price)}
                        <span aria-hidden="true" className="ml-2 inline-block w-4 text-center">{on ? '−' : '+'}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {g.text && <p className="mt-4 max-w-[44ch]">{g.text}</p>}
            {g.bodywork && <p className="mt-4 text-small text-gris-osc">{services.bodyworkNote}</p>}
          </div>
        ))}

        <figure className="relative col-span-2 min-h-64 overflow-hidden rounded-tile lg:col-span-3" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <img src={asset(services.photo.src)} alt={services.photo.alt} width={1024} height={768} loading="lazy" className="absolute inset-0 size-full object-cover" />
        </figure>

        <a
          href="#agendar"
          aria-live="polite"
          className={`tile col-span-2 flex flex-col justify-between gap-6 font-semibold transition lg:col-span-12 lg:flex-row lg:items-center ${selected.length ? 'bg-minio text-white hover:bg-minio-2' : 'bg-grafito text-hueso hover:bg-grafito-2'}`}
        >
          <span className="text-lead">{selected.length ? services.orderTile(selected.length, clp(total)) : services.intro}</span>
          <span className="flex items-center gap-3">
            {services.orderLink} <span aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </section>
  )
}
