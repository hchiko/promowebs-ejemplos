import { useEffect } from 'react'
import { hours, menu } from './content.ts'

/** Ruta a un archivo de public/ que respeta el `base` de Vite. */
export const asset = (path: string) => import.meta.env.BASE_URL + path

/** Agrega `is-in` a cada [data-reveal] cuando entra en pantalla, una sola vez. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) return els.forEach((el) => el.classList.add('is-in'))
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}
const fromMin = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`
const weekdayNames = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

/** Día de la semana (0 = domingo) y minutos de ahora en la hora del local. */
function localNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: hours.timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)!.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

/** "Abierto ahora · cierra a las 17:00" o "Cerrado · abre mañana a las 8:00". */
export function openStatus(now = new Date()) {
  const { day, minutes } = localNow(now)
  const today = hours.days.find((d) => d.day === day)
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close))
    return { open: true, text: `Abierto ahora · cierra a las ${fromMin(toMin(today.close))}` }
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7
    const h = hours.days.find((x) => x.day === d)
    if (!h || (i === 0 && minutes >= toMin(h.open))) continue
    const when = i === 0 ? 'hoy' : i === 1 ? 'mañana' : 'el ' + weekdayNames[d]
    return { open: false, text: `Cerrado · abre ${when} a las ${fromMin(toMin(h.open))}` }
  }
  return { open: false, text: 'Cerrado' }
}

/**
 * El menú que corresponde mostrar: el de hoy mientras la colación no termina; si no, el del próximo día con colación.
 * `label` es "hoy", "mañana" o "el lunes"; `status` dice si la colación está servida o cuándo abre.
 */
export function menuFor(now = new Date()) {
  const { day, minutes } = localNow(now)
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7
    const h = hours.days.find((x) => x.day === d)
    const dm = menu.week.find((w) => w.day === d)
    if (!h?.lunch || !dm) continue
    const [from, to] = h.lunch.map(toMin)
    if (i === 0 && minutes >= to) continue
    const label = i === 0 ? 'hoy' : i === 1 ? 'mañana' : 'el ' + weekdayNames[d]
    let status: string
    if (i === 0 && minutes >= from) status = `Colación servida hasta las ${fromMin(to)}`
    else if (i === 0 && from - minutes <= 90) status = `La colación abre en ${from - minutes} min`
    else status = `Colación ${label} desde las ${fromMin(from)}`
    // Horas de retiro cada 15 min dentro de la colación (sin las que ya pasaron hoy).
    const pickup: string[] = []
    for (let m = from; m <= to - 15; m += 15) if (i > 0 || m >= minutes + 15) pickup.push(fromMin(m))
    return { day: dm, label, isToday: i === 0, serving: i === 0 && minutes >= from, status, pickup }
  }
  return null
}
