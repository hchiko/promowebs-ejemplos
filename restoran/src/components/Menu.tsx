import { useState } from 'react'
import { menu, clp } from '../content.ts'

type Props = { todayDay: number | null }

export default function Menu({ todayDay }: Props) {
  // Parte en el día que muestra el plato de la portada; se puede mirar el resto de la semana.
  const [day, setDay] = useState(todayDay ?? menu.week[0].day)
  const d = menu.week.find((w) => w.day === day) ?? menu.week[0]

  return (
    <section id="menu" aria-labelledby="menu-t" className="bg-tiza py-14 text-pizarra lg:pt-24 lg:pb-32">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="menu-t" className="text-head" data-reveal>{menu.title}</h2>
          <p className="mt-6 text-display leading-none font-medium tabular-nums" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {clp(menu.price)}
          </p>
          <p className="mt-4 max-w-[30ch] text-lead leading-[1.3]" data-reveal style={{ '--i': 2 } as React.CSSProperties}>{menu.includes}</p>
          <p className="mt-3 text-gris-osc" data-reveal style={{ '--i': 3 } as React.CSSProperties}>{menu.takeawayNote}</p>
        </div>

        <div className="lg:col-span-7" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <div role="tablist" aria-label="Día de la semana" className="flex flex-wrap gap-2">
            {menu.week.map((w) => (
              <button
                key={w.day}
                role="tab"
                id={`dia-${w.day}`}
                aria-selected={w.day === day}
                aria-controls="dia-panel"
                onClick={() => setDay(w.day)}
                className={`min-h-12 rounded-full px-5 font-semibold transition-colors duration-200 ${w.day === day ? 'bg-pizarra text-tiza' : 'bg-tiza-2 hover:bg-choclo-3'}`}
              >
                {w.name}
              </button>
            ))}
          </div>
          <div id="dia-panel" role="tabpanel" aria-labelledby={`dia-${d.day}`} className="mt-6 grid gap-6 rounded-card bg-pizarra p-6 text-tiza sm:p-10">
            <div>
              <p className="text-lead"><span className="text-gris">{menu.labels.starter}:</span> {d.starter}</p>
            </div>
            <div>
              <p className="text-lead text-gris">{menu.labels.mains}</p>
              <p className="text-head leading-[1.05]">{d.mains[0]}</p>
              <p className="mt-1 text-lead">
                {menu.labels.or} {d.mains[1].charAt(0).toLowerCase() + d.mains[1].slice(1)}
              </p>
            </div>
            <div>
              <p className="text-lead"><span className="text-gris">{menu.labels.dessert}:</span> {d.dessert}</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
