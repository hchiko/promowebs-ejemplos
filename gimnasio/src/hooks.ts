import { useEffect } from 'react'
import { hours, classes } from './content.ts'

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

/** Día de la semana (0 = domingo), día del mes, mes (1-12) y minutos de ahora en la hora del gimnasio. */
function localNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: hours.timeZone,
    weekday: 'short',
    day: 'numeric',
    month: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)!.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, date: Number(get('day')), month: Number(get('month')), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

/** "Abierto ahora · cierra a las 18:30" o "Cerrado · abre mañana a las 9:00". */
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

const dayDiffLabel = (diff: number, day: number) => (diff === 0 ? 'hoy' : diff === 1 ? 'mañana' : 'el ' + weekdayNames[day])

/**
 * Próxima vez de cada clase, desde ahora: si está en curso, cuánto falta y la frase "el lunes a las 19:30".
 * `next` es la clase en curso o la que empieza antes.
 */
export function classSchedule(now = new Date()) {
  const { day, minutes } = localNow(now)
  const items = classes.items.map((c) => {
    const options = c.slots.map((s) => {
      let delta = ((s.day - day + 7) % 7) * 1440 + toMin(s.time) - minutes
      if (delta < -c.minutes) delta += 7 * 1440
      const diff = Math.floor((minutes + Math.max(delta, 0)) / 1440)
      return { ...s, delta, live: delta <= 0, when: `${dayDiffLabel(diff, s.day)} a las ${fromMin(toMin(s.time))}` }
    })
    const soonest = options.reduce((a, b) => (b.delta < a.delta ? b : a))
    return { ...c, next: soonest }
  })
  const next = items.reduce((a, b) => (b.next.delta < a.next.delta ? b : a))
  return { items, next }
}

/** "empieza en 2 h 15 min", "empieza en 40 min" o "en curso". */
export function startsIn(delta: number) {
  if (delta <= 0) return 'en curso'
  const h = Math.floor(delta / 60)
  const m = delta % 60
  return 'empieza en ' + (h ? `${h} h` + (m ? ` ${m} min` : '') : `${m} min`)
}

export const weekdayShort = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
