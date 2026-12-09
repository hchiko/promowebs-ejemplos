import { carta, clp, type Dish } from '../content.ts'
import { asset } from '../hooks.ts'

type G = (typeof carta.groups)[number]

// Un grupo de la carta; donde hay foto, va redonda como viñeta.
function Group({ g, order }: { g: G; order: number }) {
  const photos = g.items.some((it) => 'photo' in it && it.photo)
  return (
    <div className="mb-14 sm:mb-20 lg:last:mb-0" style={{ order }}>
      <div className="flex items-baseline justify-between gap-6" data-reveal>
        <h3 className="text-head">{g.name}</h3>
        <span className="text-gris-osc">{carta.count(g.items.length)}</span>
      </div>
      {'note' in g && g.note ? <p className="mt-3 max-w-[46ch]" data-reveal>{g.note}</p> : null}
      {'chips' in g && g.chips ? (
        // Los agregados se eligen: van como fichas, sin precio por fila (el precio extra está en la nota).
        <ul className="mt-6 flex flex-wrap gap-2" data-reveal>
          {g.items.map((it) => (
            <li key={it.name} className="rounded-full bg-tiza-2 px-4 py-2 font-semibold">{it.name}</li>
          ))}
        </ul>
      ) : (
      <ul className="mt-6 grid gap-y-4 lg:mt-8 lg:gap-y-6">
        {g.items.map((it) => (
          <li key={it.name} className={`grid items-center gap-5 ${photos ? 'grid-cols-[3.5rem_1fr] lg:grid-cols-[4rem_1fr]' : 'grid-cols-[0.75rem_1fr]'}`} data-reveal>
            {'photo' in it && it.photo ? (
              <img src={asset(it.photo.src)} alt={it.photo.alt} width={it.photo.w} height={it.photo.h} loading="lazy" className="plate-photo size-14 lg:size-16" style={{ objectPosition: it.photo.position }} />
            ) : (
              <span aria-hidden="true" className={`justify-self-center rounded-full bg-choclo ${photos ? 'size-6' : 'size-3'}`} />
            )}
            <div>
              <p className="flex items-baseline justify-between gap-4 font-semibold lg:text-lead">
                <span>
                {it.name}
                {(it as Dish).side ? <span className="ml-2 inline-block rounded-full bg-choclo-3 px-2.5 py-0.5 align-middle text-small">{carta.side}</span> : null}
              </span>
                <span className="tabular-nums">{clp(it.price)}</span>
              </p>
              {it.note ? <p className="max-w-[38ch] text-gris-osc lg:mt-1">{it.note}</p> : null}
            </div>
          </li>
        ))}
      </ul>
      )}
    </div>
  )
}

// La carta completa: todo lo que se vende.
export default function Carta() {
  return (
    <section id="carta" aria-labelledby="carta-t" className="bg-tiza pt-14 pb-0 text-pizarra lg:pt-40 lg:pb-14">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3" data-reveal>
          <h2 id="carta-t" className="text-display">{carta.title}</h2>
          <p className="text-lead text-gris-osc">{carta.note}</p>
        </div>
        {/* Dos columnas en escritorio (según `col`); en el celular, una sola en el orden de la carta. */}
        <div className="mt-12 flex flex-col lg:mt-20 lg:grid lg:grid-cols-2 lg:gap-x-20">
          {[0, 1].map((col) => (
            <div key={col} className="contents lg:block">
              {carta.groups.map((g, gi) => (g.col === col ? <Group key={g.name} g={g} order={gi} /> : null))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
