import { letter } from '../content.ts'
import { asset } from '../hooks.ts'

export default function Letter() {
  const p = letter.photo
  return (
    <section id="carta" aria-labelledby="carta-t" className="bg-hueso py-28 text-negro lg:py-40">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="overflow-hidden lg:col-span-5" data-reveal>
          <img src={asset(p.src)} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="drift aspect-[4/5] w-full object-cover lg:aspect-[3/4]" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="carta-t" className="text-head" data-reveal>{letter.title}</h2>
          <div className="mt-10 grid gap-6 text-lead leading-[1.3]" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {letter.paragraphs.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
          </div>
          <p className="mt-12" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <span className="block font-display text-display font-extrabold uppercase leading-none">{letter.signature}</span>
            <span className="mt-2 block text-gris-osc">{letter.role}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
