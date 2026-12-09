import { faq } from '../content.ts'

// Cada pregunta en su ficha, con la respuesta a la vista. Dos tamaños de ficha que se alternan.
const spans = ['lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export default function Faq() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-t" className="bg-cemento py-20 lg:py-28">
      <div className="board">
        <h2 id="preguntas-t" className="col-span-2 px-3 pb-6 text-head lg:col-span-12 lg:pb-10" data-reveal>
          {faq.title}
        </h2>
        {faq.items.map((f, i) => (
          <div key={f.q} className={`tile col-span-2 ${i === 1 || i === 4 ? 'bg-grafito text-hueso' : 'bg-hueso'} ${spans[i]}`} data-reveal style={{ '--i': i % 2 } as React.CSSProperties}>
            <h3 className="text-lead tracking-[-0.02em]">{f.q}</h3>
            <p className="mt-3 max-w-[52ch]">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
