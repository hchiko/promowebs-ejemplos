import { useEffect, useState } from 'react'
import { hero, clp, prices } from '../content.ts'

type Props = { selected: string[] }
const all = prices.groups.flatMap((g) => g.items)
const floating = 'shadow-lg' // taste-skill-ignore: el talón flota sobre la página; la sombra lo separa del contenido.

// El talón de la tarjeta de portada: queda abajo a la izquierda mientras no se vean la portada ni la reserva.
export default function Stub({ selected }: Props) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const seen = new Map<Element, boolean>()
    const targets = [document.querySelector('header'), document.getElementById('reserva'), document.querySelector('footer')].filter(Boolean) as Element[]
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting))
      setShow(![...seen.values()].some(Boolean))
    })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])
  const total = all.filter((s) => selected.includes(s.id)).reduce((a, s) => a + s.price, 0)

  return (
    <a
      href="#reserva"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-3 left-3 z-10 flex items-center gap-4 bg-rojo px-5 py-3 text-white ${floating} transition duration-300 sm:bottom-5 sm:left-5 ${show ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible translate-y-6 opacity-0'}`}
    >
      <span className="font-semibold">{hero.cta.replace(' por WhatsApp', '')}</span>
      {selected.length > 0 && (
        <span className="text-small tabular-nums">
          {selected.length} · {clp(total)}
        </span>
      )}
    </a>
  )
}
