import { useEffect, useState } from 'react'
import { business, hero, hours, nav } from '../content.ts'
import { openStatus } from '../hooks.ts'

export default function Hero() {
  // Sin JS se muestra el horario general; con JS, si está abierto ahora.
  const [status, setStatus] = useState({ open: false, text: `${hours.lines[0].label} · ${hours.lines[0].value}` })
  useEffect(() => setStatus(openStatus()), [])

  return (
    <header className="relative isolate flex min-h-svh overflow-hidden [--fs:min(30vw,calc((100svh-10rem)/1.62),calc((100svh-32rem)/0.8))]">
      <div className="frame relative z-10 flex flex-col pt-5 pb-10 sm:pt-7">
        <div className="flex items-baseline justify-between gap-6">
          <a href="#" className="font-display text-lead font-extrabold uppercase leading-none">
            {business.name}
          </a>
          <nav aria-label="Secciones" className="hidden gap-7 sm:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="font-semibold underline-offset-6 hover:underline">
                {n.label}
              </a>
            ))}
          </nav>
        </div>

        {/* En el celular el texto ocupa la columna izquierda; el nombre corre vertical por la derecha. */}
        {/* En escritorio el texto empieza donde termina "Tres" (≈1,8 veces el tamaño de la letra), así nunca se cruzan. */}
        <div className="mt-16 max-w-[56%] sm:mt-24 sm:ml-auto sm:max-w-[30rem] lg:mr-[2%] lg:max-w-[min(30rem,calc(100%-1.72*var(--fs)-2.5rem))]">
          <p className="text-lead leading-[1.2]" data-reveal>
            {business.tagline}
          </p>
          <p className="mt-6 grid gap-1 text-gris" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            <span className="text-hueso">
              <span aria-hidden="true" className={`mr-2 inline-block size-2.5 rounded-full ${status.open ? 'bg-hueso' : 'bg-gris-osc'}`} />
              {status.text}
            </span>
            <span>
              {business.address}, {business.locality}
            </span>
            <a href={`tel:+${business.whatsapp}`} className="underline-offset-4 hover:text-hueso hover:underline">
              {business.phoneLabel}
            </a>
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <a href="#reserva" className="btn whitespace-nowrap bg-rojo text-white hover:bg-rojo-2">
              {hero.cta}
            </a>
            <a href="#precios" className="whitespace-nowrap font-semibold underline decoration-2 underline-offset-6 hover:decoration-4">
              {hero.secondary}
            </a>
          </div>
        </div>
      </div>

      <h1 className="pointer-events-none absolute inset-0 text-display">
        {/* Escritorio y tablet: dos líneas abajo, los pies cortados por el borde inferior. */}
        <span className="monument-hero absolute right-0 bottom-0 left-0 hidden sm:block">
          <span className="monument monument-rise block translate-y-[7%] px-[1.5vw] text-[length:var(--fs)] leading-[0.84]">
            {business.titleLines[0].split(' ').map((w) => (
              <span key={w} className="block">
                {w}
              </span>
            ))}
          </span>
        </span>
        {/* Celular: el nombre en vertical a lo largo del borde derecho. */}
        <span className="monument monument-rise absolute top-20 right-[-0.06em] text-[min(34vw,calc((100svh-6rem)/5.6))] [writing-mode:vertical-rl] sm:hidden">
          {business.titleLines[0]}
        </span>
        <span className="sr-only"> {business.kind}</span>
      </h1>
    </header>
  )
}
