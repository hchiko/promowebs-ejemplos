// Autochequeo de horarios, revisión técnica por patente, días para agendar y mensaje de la orden: node scripts/check.ts
import assert from 'node:assert'
import { openStatus, rtFor, nextDays, cleanPlate } from '../src/hooks.ts'
import { order, rt } from '../src/content.ts'

// Fechas en hora de Santiago (UTC-3 en verano). 2026-12-03 es jueves.
const at = (iso: string) => new Date(iso + '-03:00')

assert.match(openStatus(at('2026-12-03T10:00')).text, /^Abierto ahora · cierra a las 18:30/)
assert.equal(openStatus(at('2026-12-05T15:00')).text, 'Cerrado · abre el lunes a las 9:00') // sábado tarde
assert.equal(openStatus(at('2026-12-06T12:00')).text, 'Cerrado · abre mañana a las 9:00') // domingo

// Calendario: los diez dígitos, sin marzo ni diciembre.
assert.deepEqual(Object.keys(rt.months).map(Number).sort(), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
assert.ok(!Object.values(rt.months).includes(3) && !Object.values(rt.months).includes(12))

// Patentes: formato nuevo y antiguo, con espacios y guiones; las que no calzan dan null.
assert.equal(cleanPlate('kj-tr 45'), 'KJTR45')
const dec = at('2026-12-03T10:00')
assert.deepEqual(rtFor('KJTR45', dec), { month: 8, name: 'agosto', left: 8 })
assert.deepEqual(rtFor('bb·1239', dec), { month: 1, name: 'enero', left: 1 })
assert.equal(rtFor('KJTR40', at('2026-02-10T10:00'))!.left, 0) // 0 = febrero: le toca este mes
assert.equal(rtFor('KJTR4', dec), null)
assert.equal(rtFor('123456', dec), null)

// Días para agendar: el jueves en la mañana parte por hoy y se salta el domingo.
const d = nextDays(4, at('2026-12-03T10:00'))
assert.deepEqual(d, ['hoy, jueves 3 de diciembre', 'mañana, viernes 4 de diciembre', 'sábado 5 de diciembre', 'lunes 7 de diciembre'])
// Ya cerca del cierre, hoy no se ofrece.
assert.equal(nextDays(1, at('2026-12-03T18:00'))[0], 'mañana, viernes 4 de diciembre')

assert.equal(
  order.message({ plate: 'KJTR45', car: 'Toyota Yaris 2015', services: ['Pintura de parachoques'], problem: '', day: 'lunes 7 de diciembre', name: 'Ana', bodywork: true }),
  'Hola, Taller Pizarro. Quiero agendar una hora.\nPatente: KJTR45\nAuto: Toyota Yaris 2015\nServicios: Pintura de parachoques\nDía: lunes 7 de diciembre\nMi nombre es Ana.\nLes mando fotos del golpe para el presupuesto.',
)
console.log('ok')
