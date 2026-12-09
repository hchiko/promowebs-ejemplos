import { steps } from '../content.ts'
import { asset } from '../hooks.ts'

// Tres fichas que crecen: el orden se lee en el tamaño (presupuesto, arreglo, entrega).
const cols = ['lg:col-[1/4]', 'lg:col-[4/8]', 'lg:col-[8/13]']
const tones = ['bg-cemento', 'bg-grafito-3', 'bg-grafito']

export default function Steps() {
  return (
    <section aria-labelledby="pasos-t" className="bg-grafito py-20 text-hueso lg:py-28">
      <div className="board items-end">
        <h2 id="pasos-t" className="col-span-2 px-3 pb-6 text-head lg:col-[1/8] lg:row-start-1 lg:self-start lg:pb-0" data-reveal>
          {steps.title}
        </h2>
        {steps.items.map((s, i) => (
          <div key={s.name} className={`col-span-2 lg:row-start-1 ${cols[i]}`} data-reveal style={{ '--i': i } as React.CSSProperties}>
            <figure className={`grow-${i + 1} relative overflow-hidden rounded-tile ${tones[i]} ${['aspect-[3/2]', 'aspect-[4/3]', 'aspect-[4/5]'][i]} lg:aspect-auto`}>
              <img src={asset(s.src)} alt={s.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
            </figure>
            <h3 className="mt-5 px-3 text-lead lg:px-1 tracking-[-0.02em]">{s.name}</h3>
            <p className="mt-2 max-w-[42ch] px-3 text-cemento lg:px-1">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
