import { story, business } from '../content.ts'

// Un plato vacío con cuchillo y tenedor, visto desde arriba: la mesa puesta esperando la colación.
function PlaceSetting({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 380" className={className} aria-hidden="true">
      {/* Tenedor: cuatro dientes, cabeza simétrica (centro en x = 68) y mango */}
      <g className="fill-metal">
        <path d="M40 40 h8 v80 h8 V40 h8 v80 h8 V40 h8 v80 h8 V40 h8 V128 Q96 160 76 168 H60 Q40 160 40 128 Z" />
        <rect x="57" y="160" width="22" height="180" rx="11" className="fill-metal-2" />
      </g>
      {/* Plato: ala, borde y fondo */}
      <circle cx="260" cy="190" r="150" className="fill-tiza" />
      <circle cx="260" cy="190" r="104" className="fill-tiza-2" />
      <circle cx="260" cy="190" r="96" className="fill-tiza" />
      {/* Cuchillo: hoja con filo curvo y mango */}
      <g className="fill-metal">
        <path d="M452 40 c26 18 34 62 30 124 h-30 z" />
        <rect x="452" y="160" width="26" height="180" rx="13" className="fill-metal-2" />
      </g>
    </svg>
  )
}

// Panel hundido: la carta de Gladys y, al lado, la mesa puesta.
export default function Story() {
  return (
    <section id="quien" aria-labelledby="quien-t" className="p-3 sm:p-5">
      <div className="relative grid overflow-hidden rounded-card bg-pizarra-2 px-6 pt-14 sm:px-14 lg:min-h-[80svh] lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-20">
        <div className="pb-4">
          <h2 id="quien-t" className="text-head" data-reveal>{story.title}</h2>
          <div className="mt-8 grid max-w-[46ch] gap-5" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {story.paragraphs.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
          </div>
          <p className="mt-8" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <span className="block text-head leading-none">{story.signature}</span>
            <span className="mt-2 block text-gris">{story.role}</span>
          </p>
          <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener" className="btn mt-8 bg-choclo text-pizarra hover:bg-choclo-3" data-reveal style={{ '--i': 3 } as React.CSSProperties}>
            {story.cta}
          </a>
        </div>
        {/* La mesa puesta, entera y centrada en su mitad del panel. */}
        <div className="grid place-items-center py-8 lg:py-0" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          <PlaceSetting className="block w-full max-w-[34rem]" />
        </div>
      </div>
    </section>
  )
}
