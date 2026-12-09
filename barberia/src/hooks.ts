import { useEffect } from 'react'
import { hours } from './content.ts'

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

/** Día de la semana (0 = domingo), fecha y minutos de ahora en la hora del local. */
function localNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: hours.timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)!.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return {
    day,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
    date: new Date(Number(get('year')), Number(get('month')) - 1, Number(get('day'))),
  }
}

/** "Abierto ahora · cierra a las 20:00" o "Cerrado · abre el martes a las 10:00". */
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

const weekdayNames = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

/** Próximos días con atención y sus horas de inicio cada 30 min (sin horas ya pasadas hoy). */
export function bookingDays(count = 10, now = new Date()) {
  const { date, minutes } = localNow(now)
  const out: { label: string; times: string[] }[] = []
  for (let i = 0; out.length < count && i < 21; i++) {
    const d = new Date(date)
    d.setDate(d.getDate() + i)
    const h = hours.days.find((x) => x.day === d.getDay())
    if (!h) continue
    const times: string[] = []
    // La última hora de inicio es 30 min antes del cierre.
    for (let m = toMin(h.open); m <= toMin(h.close) - 30; m += 30) if (i > 0 || m > minutes + 30) times.push(fromMin(m))
    if (!times.length) continue
    const label =
      (i === 0 ? 'Hoy, ' : i === 1 ? 'Mañana, ' : '') +
      d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
    out.push({ label: label.charAt(0).toUpperCase() + label.slice(1), times })
  }
  return out
}
