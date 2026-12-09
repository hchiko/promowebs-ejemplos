import { useEffect, useState } from 'react'
import { hero } from '../content.ts'

// Botón flotante "Pedir para llevar" (solo celular y tablet): aparece mientras no se ven la portada, el vale ni el pie.
export default function Stub() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const seen = new Map<Element, boolean>()
    const targets = [document.querySelector('header'), document.getElementById('pedir'), document.querySelector('footer')].filter(Boolean) as Element[]
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting))
      setShow(![...seen.values()].some(Boolean))
    })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return (
    <a
      href="#pedir"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`btn fixed right-3 bottom-3 z-10 lg:hidden bg-choclo text-pizarra transition duration-300 sm:right-5 sm:bottom-5 ${show ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible translate-y-6 opacity-0'}`}
    >
      {hero.cta}
    </a>
  )
}
