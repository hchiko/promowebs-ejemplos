import { useState } from 'react'
import { business, hero, hours, menu, nav, order, clp } from '../content.ts'
import type { menuFor } from '../hooks.ts'

type Props = { today: ReturnType<typeof menuFor>; open: { open: boolean; text: string } }

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

export default function Hero({ today, open }: Props) {
  // La rueda del plato: cada lámina está puesta a un cuarto de vuelta de la anterior y la rueda gira para mostrarla.
  // `turn` no se reinicia al dar la vuelta completa, así la rueda siempre gira hacia el mismo lado.
  const [turn, setTurn] = useState(0)
  const slides = [
    {
      name: hero.slides.today,
      body: today && (
        <>
          <p className="text-lead font-semibold">{today.isToday ? `${hero.today}, ${today.day.name.toLowerCase()}` : `Para ${today.label}`}</p>
          <p className="text-head leading-[1.02]">{today.day.mains[0]}</p>
          <p className="text-lead">
            {menu.labels.or} {lower(today.day.mains[1])}
          </p>
          <p className="mt-2 text-lead font-semibold tabular-nums">
            {clp(menu.price)} <span className="font-normal">{hero.priceNote}</span>
          </p>
          <p>{today.status}</p>
        </>
      ),
    },
    {
      name: hero.slides.hours,
      body: (
        <>
          <p className="text-head leading-[1.02]">{hero.slides.hours}</p>
          <dl className="mt-2 grid w-full max-w-sm gap-1 text-lead">
            {hours.lines.map((l) => (
              <div key={l.label} className="flex justify-between gap-4">
                <dt>{l.label}</dt>
                <dd className="font-semibold tabular-nums">{l.value}</dd>
              </div>
            ))}
          </dl>
          <p>{open.text}</p>
        </>
      ),
    },
    {
      name: hero.slides.where,
      body: (
        <>
          <p className="text-head leading-[1.02]">{business.address}</p>
          <p className="text-lead">{business.locality}</p>
          <p className="max-w-[30ch]">{business.reference}</p>
          <a href="#como-llegar" className="mt-2 text-lead font-semibold underline decoration-2 underline-offset-6 hover:decoration-4">
            {hero.slides.whereLink}
          </a>
        </>
      ),
    },
    {
      name: hero.slides.takeaway,
      body: (
        <>
          <p className="text-head leading-[1.02]">{hero.slides.takeaway}</p>
          <p className="max-w-[32ch] text-lead">{hero.slides.takeawayText}</p>
          <p className="max-w-[32ch]">{order.delivery}</p>
          <a href="#pedir" className="mt-2 text-lead font-semibold underline decoration-2 underline-offset-6 hover:decoration-4">
            {hero.cta}
          </a>
        </>
      ),
    },
  ]
  const n = slides.length
  const active = ((turn % n) + n) % n
  const go = (by: number) => setTurn((t) => t + by)

  return (
    <header className="hero-geo relative isolate overflow-hidden lg:min-h-svh">
      <div className="frame relative z-10 flex flex-col pt-5 sm:pt-7 lg:pointer-events-none lg:min-h-svh lg:pb-16">
        <div className="flex items-center justify-between gap-6 lg:pointer-events-auto">
          <a href="#" className="text-lead font-semibold">
            {business.name}
          </a>
          {/* Cápsula verde: los enlaces quedan sobre el plato amarillo en escritorio y tienen que leerse. */}
          <nav aria-label="Secciones" className="flex gap-5 rounded-full bg-pizarra px-5 py-2.5 sm:gap-7 sm:px-6">
            {nav.map((l, i) => (
              <a key={l.href} href={l.href} className={`font-semibold underline-offset-6 hover:underline ${i > 0 ? 'hidden sm:inline' : ''}`}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-14 max-w-[34rem] sm:mt-20 lg:pointer-events-auto lg:my-auto lg:w-[38%] lg:max-w-none">
          <h1 className="text-display leading-[1] tracking-[-0.03em]" data-reveal>
            {business.name}
          </h1>
          <p className="mt-6 max-w-[34ch] text-lead leading-[1.3]" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {business.tagline}
          </p>
          <p className="mt-5 flex items-center gap-2 text-gris" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <span aria-hidden="true" className={`inline-block size-2.5 rounded-full ${open.open ? 'bg-choclo' : 'bg-gris'}`} />
            <span className={open.open ? 'text-tiza' : ''}>{open.text}</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" data-reveal style={{ '--i': 3 } as React.CSSProperties}>
            <a href="#pedir" className="btn bg-choclo text-pizarra hover:bg-choclo-3">
              {hero.cta}
            </a>
            <a href="#menu" className="font-semibold underline decoration-2 underline-offset-6 hover:decoration-4">
              {hero.secondary}
            </a>
          </div>
        </div>
      </div>

      {/* El plato: en escritorio entra por la derecha, cortado por los bordes; en el celular queda abajo. Medidas en index.css. */}
      <div className="plate-stage">
        <section
          aria-roledescription="carrusel"
          aria-label={hero.slides.label}
          onClick={(e) => {
            if (!(e.target as HTMLElement).closest('a, button')) go(1)
          }}
          className="plate plate-in cursor-pointer overflow-hidden rounded-full border-choclo-2 bg-choclo text-pizarra"
        >
          <div className="wheel absolute inset-0" style={{ transform: `rotate(${-turn * 90}deg)` }}>
            {slides.map((s, j) => (
              <div
                key={s.name}
                aria-roledescription="lámina"
                aria-label={s.name}
                aria-hidden={j !== active}
                inert={j !== active}
                className={`slide absolute inset-0 ${j === active ? 'is-active' : ''}`}
                style={{ transform: `rotate(${j * 90}deg)` }}
              >
                <div aria-live="polite" className="plate-info grid justify-items-center gap-2 text-center lg:justify-items-start lg:text-left">
                  {s.body}
                </div>
              </div>
            ))}
          </div>

        </section>
      {/* Las flechas no giran: quedan siempre en el mismo lugar, sobre la parte visible del plato. */}
        <div className="plate-controls z-10 flex items-center gap-3 text-pizarra">
          <button type="button" onClick={() => go(-1)} aria-label={`${hero.slides.prev}: ${slides[(active + n - 1) % n].name}`} className="grid size-12 place-items-center rounded-full bg-pizarra text-lead text-tiza transition hover:bg-pizarra-2 active:scale-95">
            <span aria-hidden="true">←</span>
          </button>
          {/* Todos los nombres en la misma celda: el ancho es el del más largo y las flechas no se mueven al cambiar de lámina. */}
          <span className="grid text-center text-lead font-semibold whitespace-nowrap">
            {slides.map((s, j) => (
              <span key={s.name} aria-hidden={j !== active} className={`[grid-area:1/1] ${j === active ? '' : 'invisible'}`}>
                {s.name}
              </span>
            ))}
          </span>
          <button type="button" onClick={() => go(1)} aria-label={`${hero.slides.next}: ${slides[(active + 1) % n].name}`} className="grid size-12 place-items-center rounded-full bg-pizarra text-lead text-tiza transition hover:bg-pizarra-2 active:scale-95">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </header>
  )
}
