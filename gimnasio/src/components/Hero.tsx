import { business, clp, hero, nav, plans, waUrl } from '../content.ts'
import { asset, classSchedule, openStatus, startsIn } from '../hooks.ts'

// Portada como afiche: campo de arena arriba con el nombre enorme, banda cobalto abajo, y la mancuerna montada sobre
// la costura entre los dos colores. La mancuerna la dibuja <Stage> dentro del ancla; la foto es su respaldo sin 3D.
export default function Hero({ now }: { now: Date }) {
  const status = openStatus(now)
  const next = classSchedule(now).next
  const from = Math.min(...plans.items.filter((p) => p.per === 'month').map((p) => p.price))
  return (
    <header className="relative flex min-h-[40rem] flex-col overflow-x-clip lg:h-svh">
      <div className="frame flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-4 sm:pt-5">
        <a href="#top" className="font-display text-small font-extrabold uppercase tracking-tight">
          {business.name}
        </a>
        <nav aria-label="Secciones">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-block py-2 font-medium underline-offset-4 hover:underline">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="relative flex-1">
        <div className="frame pt-[8svh] lg:pt-[9svh]">
          <h1 id="top" className="text-display leading-[0.84] tracking-[-0.04em]">
            {business.name}
          </h1>
          <p className="mt-5 flex items-center gap-2.5 font-medium">
            <span aria-hidden="true" className={`size-2.5 rounded-full ${status.open ? 'bg-cobalto' : 'border-2 border-cobalto'}`} />
            {status.text}
          </p>
        </div>

        <dl className="hidden gap-6 px-[4.5vw] lg:absolute lg:bottom-[7svh] lg:left-0 lg:grid lg:w-[50vw] lg:grid-cols-2">
          <div>
            <dt>Planes</dt>
            <dd className="text-lead font-medium">
              Desde {clp(from)} al mes, sin matrícula
            </dd>
          </div>
          <div>
            <dt>{next.next.live ? 'Clase en curso' : 'Próxima clase'}</dt>
            <dd className="text-lead font-medium">
              {next.name}, {next.next.live ? startsIn(next.next.delta) : next.next.when}
            </dd>
          </div>
        </dl>

        {/* La mancuerna se asoma desde el borde derecho: solo su cabeza izquierda, montada sobre la costura con la banda. */}
        <div aria-hidden="true" className="h-[36svh] sm:h-[38svh] lg:hidden" />
        <img
          src={asset(hero.peek.src)}
          alt={hero.peek.alt}
          width={1492}
          height={957}
          className="peek pointer-events-none absolute right-[-40vw] bottom-[-10svh] z-[2] h-[38svh] w-auto max-w-none -rotate-6 sm:right-[-14vw] sm:h-[46svh] lg:right-[-14vw] lg:bottom-[-31svh] lg:h-[68svh]"
          style={{ filter: 'none' }}
        />
      </div>

      <div className="on-cobalt bg-cobalto text-arena">
        <div className="frame flex flex-col gap-5 pt-[14svh] pb-6 sm:pb-8 lg:min-h-[25svh] lg:justify-center lg:py-8">
          <p className="max-w-[34ch] text-lead">{hero.sentence}</p>
          <a href={waUrl(hero.ctaMessage)} target="_blank" rel="noopener" className="btn bg-arena text-cobalto hover:bg-white sm:self-start">
            {hero.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  )
}
