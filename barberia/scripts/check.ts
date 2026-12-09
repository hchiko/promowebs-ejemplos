// Autochequeo de la lógica de horarios: node scripts/check.ts
import assert from 'node:assert'
import { openStatus, bookingDays } from '../src/hooks.ts'
import { booking } from '../src/content.ts'

// 2026-12-01 es martes. 15:00 en Santiago (UTC-3 en verano) = 18:00 UTC.
assert.match(openStatus(new Date('2026-12-01T18:00:00Z')).text, /^Abierto ahora · cierra a las 20:00/)
// Lunes 2026-11-30 a mediodía: cerrado, abre mañana.
assert.equal(openStatus(new Date('2026-11-30T15:00:00Z')).text, 'Cerrado · abre mañana a las 10:00')
// Martes 8:00: abre hoy.
assert.equal(openStatus(new Date('2026-12-01T11:00:00Z')).text, 'Cerrado · abre hoy a las 10:00')
// Domingo 15:00: cerrado, el martes.
assert.equal(openStatus(new Date('2026-11-29T18:00:00Z')).text, 'Cerrado · abre el martes a las 10:00')

const days = bookingDays(10, new Date('2026-11-30T15:00:00Z')) // lunes
assert.equal(days.length, 10)
assert.ok(days[0].label.startsWith('Mañana, martes'), days[0].label)
assert.equal(days[0].times[0], '10:00')
assert.equal(days[0].times.at(-1), '19:30')
assert.ok(!days.some((d) => d.label.includes('lunes')))

assert.equal(
  booking.message({ name: 'Ana', services: ['Degradado'], day: 'Mañana, martes 1 de diciembre', time: '10:00' }),
  'Hola, quiero reservar en Tres Piedras.\nServicios: Degradado.\nDía: Mañana, martes 1 de diciembre, a las 10:00.\nMi nombre es Ana.',
)
console.log('ok')
