import { classes, classMessage, waUrl } from '../content.ts'
import { classSchedule, startsIn, weekdayShort } from '../hooks.ts'

const daysLabel = (days: number[]) => {
  const names = days.map((d) => weekdayShort[d])
  return names.length > 1 ? names.slice(0, -1).join(', ') + ' y ' + names.at(-1) : names[0]
}

// Las clases como un afiche: un nombre enorme por línea a la izquierda y sus datos chicos a la derecha.
// La próxima clase (o la que está en curso) dice cuánto falta, con la hora de Santiago.
export default function Classes({ now }: { now: Date }) {
  const { items, next } = classSchedule(now)
  return (
    <section id="clases" aria-labelledby="clases-t" className="on-cobalt bg-cobalto py-24 text-arena lg:py-32">
      <div className="frame">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between">
          <h2 id="clases-t" className="text-head" data-reveal>
            {classes.heading}
          </h2>
          <p className="max-w-[40ch] text-lead" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {classes.intro}
          </p>
        </div>

        <ul className="mt-14 grid gap-32 lg:mt-20 lg:gap-8">
          {items.map((c, i) => {
            const isNext = c.name === next.name
            return (
              <li key={c.name} className="group grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-2" data-reveal style={{ '--i': i } as React.CSSProperties}>
                <p className="display text-[clamp(2rem,0.2rem+9.2vw,9rem)] leading-[0.92] transition-colors duration-300 group-hover:text-white lg:col-span-8 lg:text-[clamp(3rem,6vw,8rem)]">
                  {c.name}
                </p>
                <div className="grid gap-2 lg:col-span-4 lg:pb-3">
                  <p className="font-medium tabular-nums">
                    {daysLabel(c.slots.map((s) => s.day))} · {c.slots[0].time} · {c.minutes} min
                  </p>
                  <p className="max-w-[44ch]">{c.what}</p>
                  {isNext && (
                    <p className="font-medium">
                      {c.next.live ? `Ahora: ${startsIn(c.next.delta)}` : `Próxima: ${c.next.when}${c.next.delta < 360 ? ', ' + startsIn(c.next.delta) : ''}`}
                    </p>
                  )}
                  <p>
                    <a
                      href={waUrl(classMessage(c.name, c.next.when))}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex min-h-11 items-center gap-2 font-medium underline underline-offset-4 hover:text-white"
                    >
                      {classes.ask} {c.next.when} <span aria-hidden="true">→</span>
                    </a>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
