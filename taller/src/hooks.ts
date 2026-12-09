import { useEffect } from 'react'
import { hours, rt } from './content.ts'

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
export const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

/** Día de la semana (0 = domingo), día del mes, mes (1-12) y minutos de ahora en la hora del taller. */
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

/** Patente chilena normalizada: sin espacios, puntos ni guiones, en mayúsculas. */
export const cleanPlate = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '')

/**
 * Mes de la revisión técnica según el último dígito de la patente y cuántos meses faltan desde hoy.
 * Acepta las patentes de auto chilenas: BBBB12 (desde 2008) y BB1234 (antes). `null` si no tiene ese formato.
 */
export function rtFor(plate: string, now = new Date()) {
  const p = cleanPlate(plate)
  if (!/^([A-Z]{4}\d{2}|[A-Z]{2}\d{4})$/.test(p)) return null
  const month = rt.months[Number(p.at(-1))]
  const left = (month - localNow(now).month + 12) % 12
  return { month, name: monthNames[month - 1], left }
}

/** Los próximos `n` días con atención (desde mañana, o desde hoy si aún falta para cerrar), como texto: "martes 9 de diciembre". */
export function nextDays(n: number, now = new Date()) {
  const { minutes } = localNow(now)
  const out: string[] = []
  for (let i = 0; out.length < n && i < 21; i++) {
    const at = localNow(new Date(now.getTime() + i * 86_400_000))
    const h = hours.days.find((x) => x.day === at.day)
    if (!h || (i === 0 && minutes >= toMin(h.close) - 60)) continue
    const label = `${weekdayNames[at.day]} ${at.date} de ${monthNames[at.month - 1]}`
    out.push(i === 0 ? `hoy, ${label}` : i === 1 ? `mañana, ${label}` : label)
  }
  return out
}
