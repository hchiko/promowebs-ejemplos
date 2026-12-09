import { useEffect, useRef } from 'react'
import type { Dumbbell } from '../dumbbell.ts'

function webgl() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

/**
 * La mancuerna 3D, fija en su caja (el padre, que debe ser `relative`). Arrastrarla la gira; solo se dibuja mientras
 * se ve en pantalla. Si el equipo no tiene WebGL, se queda la foto fija [data-poster] del padre.
 */
export default function Stage({ plates }: { plates: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const db = useRef<Dumbbell | null>(null)
  const platesNow = useRef(plates)

  useEffect(() => {
    platesNow.current = plates
    db.current?.setPlates(plates)
  }, [plates])

  useEffect(() => {
    if (!webgl()) return
    let cancelled = false
    const cleanups: (() => void)[] = []
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    import('../dumbbell.ts').then(({ createDumbbell }) => {
      const c = canvas.current
      if (cancelled || !c) return
      const d = createDumbbell(c, reduce)
      db.current = d
      d.setPlates(platesNow.current)
      c.parentElement!.classList.add('has-3d')

      // Tamaño fijo: solo cambia si cambia la caja (girar el teléfono, cambiar el ancho de la ventana).
      let size = { w: 0, h: 0 }
      let onScreen = false
      const place = () => d.setRect(onScreen && size.w > 1 ? { x: 0, y: 0, w: size.w, h: size.h } : null)
      const ro = new ResizeObserver(() => {
        size = { w: c.clientWidth, h: c.clientHeight }
        d.setBox(size.w, size.h)
        place()
      })
      ro.observe(c)
      const io = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting
        place()
      })
      io.observe(c)
      cleanups.push(() => ro.disconnect(), () => io.disconnect())

      let last: { x: number; y: number } | null = null
      const down = (e: PointerEvent) => {
        last = { x: e.clientX, y: e.clientY }
        c.setPointerCapture(e.pointerId)
      }
      const move = (e: PointerEvent) => {
        if (!last) return
        d.drag(e.clientX - last.x, e.clientY - last.y, true)
        last = { x: e.clientX, y: e.clientY }
      }
      const up = () => {
        last = null
        d.drag(0, 0, false)
      }
      c.addEventListener('pointerdown', down)
      c.addEventListener('pointermove', move)
      c.addEventListener('pointerup', up)
      c.addEventListener('pointercancel', up)
    })

    return () => {
      cancelled = true
      cleanups.forEach((f) => f())
      canvas.current?.parentElement?.classList.remove('has-3d')
      db.current?.dispose()
      db.current = null
    }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />
}
