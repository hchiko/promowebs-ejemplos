import { gym } from '../content.ts'
import { asset } from '../hooks.ts'

// La sala, zona por zona: tres fotos a pantalla completa, cada una con su ficha de lo que hay en esa zona.
export default function Gym() {
  return (
    <section id="sala" aria-labelledby="sala-t" className="pt-24 lg:pt-36">
      <div className="frame grid gap-4 pb-14 lg:grid-cols-12 lg:gap-2 lg:pb-20">
        <h2 id="sala-t" className="text-head lg:col-span-5" data-reveal>
          {gym.heading}
        </h2>
        <p className="text-lead lg:col-span-6 lg:col-start-7" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          {gym.intro}
        </p>
      </div>

      {gym.zones.map((z, i) => (
        // En escritorio cada zona tiene su "tope": la foto se queda quieta mientras se recorre su caja (casi otra pantalla),
        // con su ficha entera a la vista, y recién después sube y da paso a la siguiente. En teléfono y tablet las fotos pasan seguidas.
        <div key={z.name} className="relative lg:h-[170svh]">
          <div className="relative h-svh overflow-hidden bg-cobalto lg:sticky lg:top-0">
            <img
              src={asset(z.photo.src)}
              alt={z.photo.alt}
              width={1600}
              height={1067}
              loading="lazy"
              className={`h-full w-full object-cover ${i === 0 ? 'drift' : ''}`}
            />
            <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8 lg:right-auto lg:left-[4.5vw] lg:w-[34rem]">
              <div className="rounded-box bg-arena p-6 lg:p-8">
                <h3 className="text-[1.375rem]">{z.name}</h3>
                <ul className="mt-4 grid gap-1.5">
                  {z.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-cobalto" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
