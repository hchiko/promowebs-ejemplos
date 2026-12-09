import { business, contact, hours, waUrl } from '../content.ts'
import { asset } from '../hooks.ts'

// Cómo llegar: la dirección en filas grandes, todas del mismo tamaño, alternando dos tonos de arena.
// La calle abre el mapa y el teléfono llama; la última fila escribe por WhatsApp.
const row = 'block px-5 pt-14 pb-5 sm:px-8 lg:px-[4.5vw] lg:pt-20 lg:pb-6'
const size = 'text-[clamp(1.75rem,0.9rem+4vw,5.5rem)] leading-none'

export default function Contact() {
  return (
    <section id="como-llegar" aria-labelledby="llegar-t" className="pt-6">
      <h2 id="llegar-t" className="frame text-head" data-reveal>
        Cómo llegar
      </h2>
      <div className="mx-auto mt-10 max-w-[100rem] font-display font-extrabold text-cobalto uppercase tracking-[-0.03em]">
        <div className={`${row} flex items-end justify-between gap-4 bg-arena-2`}>
          <span className={size}>{business.name}</span>
          <img
            src={asset(contact.photo.src)}
            alt={contact.photo.alt}
            width={1024}
            height={768}
            loading="lazy"
            className="size-16 shrink-0 rounded-full object-cover sm:size-24 lg:size-32"
          />
        </div>
        <a href={business.mapsUrl} target="_blank" rel="noopener" className={`${row} ${size} bg-arena-3 transition-colors hover:bg-cobalto hover:text-arena`}>
          {business.address} <span aria-hidden="true">↗</span>
        </a>
        <p className={`${row} ${size} bg-arena-2`}>
          {business.locality}
        </p>
        <p className={`${row} bg-arena-3 font-sans text-[clamp(1.25rem,0.8rem+2.2vw,3rem)] leading-tight font-medium normal-case tracking-normal`}>
          {hours.short}
        </p>
        <a href={`tel:+${business.whatsapp}`} className={`${row} ${size} bg-arena-2 tabular-nums transition-colors hover:bg-cobalto hover:text-arena`}>
          {business.phoneLabel}
        </a>
        <p className={`${row} ${size} flex items-center gap-6 bg-arena-3`}>
          {contact.greeting}
          <a
            href={waUrl('Hola, Gymstar. Tengo una consulta.')}
            target="_blank"
            rel="noopener"
            aria-label={contact.greetingLabel}
            className="grid size-[0.95em] place-items-center rounded-full bg-cobalto text-arena transition hover:bg-cobalto-2 active:scale-95"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[0.5em]" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 12h15m-6-6 6 6-6 6" />
            </svg>
          </a>
        </p>
      </div>
      <p className="frame mt-4 pb-4">
        <a href={business.reviewsUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
          {contact.reviews}
        </a>
      </p>
    </section>
  )
}
