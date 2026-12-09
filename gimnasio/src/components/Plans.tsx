import { clp, hero, planMessage, plans, waUrl } from '../content.ts'
import { asset } from '../hooks.ts'
import Stage from './Stage.tsx'

type Plan = (typeof plans.items)[number]

// Cada plan es una ficha de color; las fichas suben de altura como un gráfico de barras (el plan más grande es más
// grande). Elegir una carga la mancuerna 3D, que se queda fija en su caja junto al precio.
const tones = [
  { tile: 'bg-arena-2 text-cobalto-2', strip: 'bg-arena-3', on: 'bg-cobalto text-arena', h: 'lg:min-h-[21rem]' },
  { tile: 'bg-arena-3 text-cobalto-2', strip: 'bg-[#d0c19f]', on: 'bg-cobalto text-arena', h: 'lg:min-h-[25rem]' },
  { tile: 'bg-cobalto text-arena', strip: 'bg-cobalto-2', on: 'bg-arena-3 text-cobalto-2', h: 'lg:min-h-[29rem]' },
  { tile: 'bg-cobalto-2 text-arena', strip: 'bg-cobalto-3', on: 'bg-arena-3 text-cobalto-2', h: 'lg:min-h-[33rem]' },
]

export default function Plans({ plan, setPlan, withEval, setWithEval }: { plan: Plan; setPlan: (id: string) => void; withEval: boolean; setWithEval: (v: boolean) => void }) {
  const total = plan.price + (withEval ? plans.evaluation.price : 0)
  return (
    <section id="planes" aria-labelledby="planes-t" className="py-24 lg:py-36">
      <div className="frame grid gap-x-2 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-6">
          <h2 id="planes-t" className="text-head" data-reveal>
            {plans.heading}
          </h2>
          <p className="mt-4 text-lead" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {plans.intro}
          </p>

          <div className="mt-8" aria-live="polite">
            <p className="display text-head tabular-nums">{clp(total)}</p>
            <p className="mt-2 font-medium">
              Plan {plan.name}, {plans.per[plan.per]}
              {withEval ? `; el primer mes, con evaluación (${clp(plans.evaluation.price)})` : ''}
            </p>
          </div>

          <button
            type="button"
            aria-pressed={withEval}
            onClick={() => setWithEval(!withEval)}
            className={`mt-6 flex w-full max-w-[28rem] items-start gap-4 rounded-box p-4 text-left transition active:scale-[0.99] ${withEval ? 'bg-cobalto text-arena' : 'bg-arena-2 hover:bg-arena-3'}`}
          >
            <span aria-hidden="true" className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-box font-bold ${withEval ? 'bg-arena text-cobalto' : 'bg-arena-3'}`}>
              {withEval ? (
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 8.5l3.2 3L13 4.5" />
                </svg>
              ) : (
                '+'
              )}
            </span>
            <span>
              <span className="block font-medium">
                {plans.evaluation.add} · {clp(plans.evaluation.price)}
              </span>
              <span className="block">{plans.evaluation.text}</span>
            </span>
          </button>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={waUrl(planMessage(plan, withEval))} target="_blank" rel="noopener" className="btn bg-cobalto text-arena hover:bg-cobalto-2">
              {plans.cta} <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="mt-4 text-small">{plans.disclaimer}</p>
        </div>

        <div
          title={hero.drag}
          className="relative h-[17rem] select-none sm:h-[22rem] lg:col-span-7 lg:h-[30rem]"
        >
          <img data-poster src={asset(hero.poster.src)} alt={hero.poster.alt} width={1600} height={1000} className="h-full w-full object-contain" style={{ filter: 'none' }} />
          <Stage plates={plan.plates} />
        </div>

        <div role="group" aria-label="Planes" className="grid gap-2 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4 lg:items-end">
          {plans.items.map((p, i) => {
            const on = p.id === plan.id
            const t = tones[i]
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => setPlan(p.id)}
                className={`group flex flex-col rounded-box text-left transition duration-200 hover:-translate-y-1 active:scale-[0.99] ${t.tile} ${t.h}`}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className="flex-1 p-6">
                  <span className="block font-display text-lead font-extrabold uppercase">{p.name}</span>
                  <span className="mt-2 block font-display text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold tabular-nums">{clp(p.price)}</span>
                  <span className="block">{plans.per[p.per]}</span>
                  <span className="mt-4 grid gap-1">
                    {p.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </span>
                <span className={`flex min-h-14 items-center justify-between rounded-b-box px-6 font-medium ${on ? t.on : t.strip}`}>
                  {on ? plans.chosen : plans.choose}
                  {!on && <span aria-hidden="true">→</span>}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
