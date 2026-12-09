import { prices, clp } from '../content.ts'
import { asset } from '../hooks.ts'

type Props = { selected: string[]; toggle: (id: string) => void }

export default function Prices({ selected, toggle }: Props) {
  const photo = prices.photo
  return (
    <section id="precios" className="bg-hueso py-28 text-negro lg:py-40">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <h2 className="text-head" data-reveal>{prices.title}</h2>
          <p className="mt-5 max-w-[28ch]" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{prices.note}</p>
          <figure className="mt-10 w-[60%] lg:w-full" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <div className="overflow-hidden">
              <img src={asset(photo.src)} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" className="aspect-[4/5] w-full object-cover" style={{ objectPosition: photo.position }} />
            </div>
          </figure>
        </div>

        <div className="gap-16 lg:col-span-8 lg:col-start-5 lg:columns-2">
          {prices.groups.map((g, gi) => (
            <div key={g.name} className="mb-12 break-inside-avoid last:mb-0" data-reveal style={{ '--i': gi } as React.CSSProperties}>
              <h3 className="text-display">{g.name}</h3>
              <ul className="mt-5 grid gap-1">
                {g.items.map((it) => {
                  const on = selected.includes(it.id)
                  return (
                    <li key={it.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(it.id)}
                        className={`-mx-3 grid w-[calc(100%+1.5rem)] grid-cols-[1fr_auto] gap-x-4 px-3 py-3 text-left transition-colors duration-200 ${on ? 'bg-negro text-hueso' : 'hover:bg-negro/8'}`}
                      >
                        <span className="text-lead leading-tight font-semibold">{it.name}</span>
                        <span className="text-lead leading-tight font-semibold tabular-nums">{clp(it.price)}</span>
                        <span className={`mt-1 max-w-[36ch] ${on ? 'text-hueso/75' : 'text-gris-osc'}`}>
                          {it.note} · {it.minutes} min
                        </span>
                        <span className={`mt-1 text-right font-semibold ${on ? '' : 'text-gris-osc'}`}>{on ? prices.addedLabel : `+ ${prices.addLabel}`}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
          <p className="mt-10 text-gris-osc">{prices.payment}</p>
        </div>
      </div>
    </section>
  )
}
