// Autochequeo de horario, clases y mensajes de WhatsApp: node scripts/check.ts
import assert from 'node:assert'
import { openStatus, classSchedule, startsIn } from '../src/hooks.ts'
import { plans, planMessage } from '../src/content.ts'

// Fechas en hora de Santiago (UTC-3 en verano). 2026-12-07 es lunes.
const at = (iso: string) => new Date(iso + '-03:00')

assert.match(openStatus(at('2026-12-07T07:00')).text, /^Abierto ahora · cierra a las 22:30/)
assert.equal(openStatus(at('2026-12-07T05:00')).text, 'Cerrado · abre hoy a las 6:30')
assert.equal(openStatus(at('2026-12-12T15:00')).text, 'Cerrado · abre el lunes a las 6:30') // sábado tarde
assert.equal(openStatus(at('2026-12-13T12:00')).text, 'Cerrado · abre mañana a las 6:30') // domingo

// Lunes 18:00: lo próximo es Funcional hoy a las 19:30, en 1 h 30 min.
let s = classSchedule(at('2026-12-07T18:00'))
assert.equal(s.next.name, 'Funcional')
assert.equal(s.next.next.when, 'hoy a las 19:30')
assert.equal(startsIn(s.next.next.delta), 'empieza en 1 h 30 min')
// Lunes 19:50: Funcional está en curso.
s = classSchedule(at('2026-12-07T19:50'))
assert.equal(s.next.name, 'Funcional')
assert.equal(startsIn(s.next.next.delta), 'en curso')
// Lunes 20:30: terminó; lo próximo es Baile mañana a las 20:00.
s = classSchedule(at('2026-12-07T20:30'))
assert.equal(s.next.name, 'Baile')
assert.equal(s.next.next.when, 'mañana a las 20:00')
// Sábado 11:00: Core ya pasó; vuelve el sábado siguiente, y lo próximo es Funcional el lunes.
s = classSchedule(at('2026-12-12T11:00'))
assert.equal(s.items.find((c) => c.name === 'Core')!.next.when, 'el sábado a las 10:00')
assert.equal(s.next.name, 'Funcional')
assert.equal(s.next.next.when, 'el lunes a las 19:30')
assert.equal(startsIn(45), 'empieza en 45 min')
assert.equal(startsIn(120), 'empieza en 2 h')

// Mensajes: prueba sin "al mes", plan mensual con evaluación.
const [prueba, , cinco] = plans.items
assert.equal(planMessage(prueba, false), 'Hola, Gymstar. Quiero ir un día de prueba ($4.000).')
assert.equal(planMessage(cinco, true), 'Hola, Gymstar. Quiero inscribirme en el plan 5 días ($38.000 al mes). También quiero la evaluación ($5.000).')
assert.deepEqual(plans.items.map((p) => p.plates), [1, 2, 3, 4])

console.log('ok')
