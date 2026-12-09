import { useEffect, useState } from 'react'
import { specials, carta, clp, type Dish } from '../content.ts'
import { asset } from '../hooks.ts'

// Las especialidades sacadas de la carta, en el orden de `specials.names`.
const all: Dish[] = carta.groups.flatMap((g) => g.items as Dish[])
const dishes = specials.names.map((name) => all.find((d) => d.name === name)!).filter((d) => d?.photo)

// Un solo plato que se queda quieto mientras la comida cambia adentro. Tocarlo o elegir un nombre lo cambia.
export default function Specials() {
  const [i, setI] = useState(0)
  const n = dishes.length
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((x) => (x + 1) % n), 3500)
    return () => clearInterval(t)
  }, [n, i])

  return (
    <section id="especialidades" aria-labelledby="especialidades-t" className="py-14 lg:py-40">
      <div className="frame grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="especialidades-t" className="text-head" data-reveal>{specials.title}</h2>
          <p className="mt-5 max-w-[34ch] text-lead text-gris" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{specials.intro}</p>
          <ul className="mt-8 grid gap-1" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            {dishes.map((d, j) => (
              <li key={d.name}>
                <button
                  type="button"
                  onClick={() => setI(j)}
                  aria-pressed={j === i}
                  className={`flex w-full items-baseline justify-between gap-6 py-1.5 text-left text-lead transition-colors duration-300 ${j === i ? 'text-choclo' : 'text-gris hover:text-tiza'}`}
                >
                  <span>{d.name}</span>
                  <span className="tabular-nums">{clp(d.price)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <button
            type="button"
            onClick={() => setI((x) => (x + 1) % n)}
            aria-label={`${specials.hint}: ${dishes[(i + 1) % n].name}`}
            className="shutter relative mx-auto block aspect-square w-[78vw] max-w-[36rem] overflow-hidden rounded-full border-[12px] border-choclo bg-choclo sm:w-[60vw] lg:w-full"
            data-reveal
          >
            {dishes.map((d, j) => (
              <img
                key={d.name}
                src={asset(d.photo!.src)}
                alt={j === i ? d.photo!.alt : ''}
                width={d.photo!.w}
                height={d.photo!.h}
                loading="lazy"
                className={`absolute inset-0 size-full object-cover ${j === i ? 'opacity-100' : 'opacity-0'}`}
                style={{ objectPosition: d.photo!.position }}
              />
            ))}
          </button>
          <p aria-live="polite" className="mt-5 text-center text-lead">
            {dishes[i].name} · <span className="text-gris">{dishes[i].note}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
