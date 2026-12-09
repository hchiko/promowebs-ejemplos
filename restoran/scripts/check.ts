// Autochequeo de horarios, menú del día y mensaje de pedido: node scripts/check.ts
import assert from 'node:assert'
import { openStatus, menuFor } from '../src/hooks.ts'
import { order, menu, carta, specials } from '../src/content.ts'

// Fechas en hora de Santiago (UTC-3 en verano). 2026-12-03 es jueves.
const at = (iso: string) => new Date(iso + '-03:00')

assert.match(openStatus(at('2026-12-03T10:00')).text, /^Abierto ahora · cierra a las 17:00/)
assert.equal(openStatus(at('2026-12-06T12:00')).text, 'Cerrado · abre mañana a las 8:00') // domingo
assert.equal(openStatus(at('2026-12-05T16:00')).text, 'Cerrado · abre el lunes a las 8:00') // sábado tarde

// Jueves 11:30: menú de hoy, abre en 60 min, retiro desde 12:30.
let m = menuFor(at('2026-12-03T11:30'))!
assert.equal(m.day.name, 'Jueves')
assert.equal(m.label, 'hoy')
assert.equal(m.status, 'La colación abre en 60 min')
assert.equal(m.pickup[0], '12:30')
assert.equal(m.pickup.at(-1), '15:45')

// Jueves 13:10: servida; la primera hora de retiro es 13:30 (15 min de margen, en pasos de 15).
m = menuFor(at('2026-12-03T13:10'))!
assert.equal(m.status, 'Colación servida hasta las 16:00')
assert.equal(m.pickup[0], '13:30')

// Jueves 16:30: ya pasó; muestra el viernes.
m = menuFor(at('2026-12-03T16:30'))!
assert.equal(m.day.name, 'Viernes')
assert.equal(m.label, 'mañana')

// Sábado y domingo: el lunes.
assert.equal(menuFor(at('2026-12-05T12:00'))!.label, 'el lunes')
assert.equal(menuFor(at('2026-12-06T12:00'))!.label, 'mañana')

assert.equal(
  order.message({ day: 'hoy', items: ['2 × Plateada con puré'], time: '13:00', name: 'Ana', note: '' }),
  'Hola Gladys, quiero pedir para llevar hoy.\n- 2 × Plateada con puré\nLo paso a buscar a las 13:00.\nMi nombre es Ana.',
)
// Todo lo que aparece en el menú de la semana (entradas, fondos y postres) está en la carta, y las especialidades también.
const enCarta = new Set(carta.groups.flatMap((g) => g.items.map((i) => i.name)))
// Una colación del menú puede ser "<colación> con <agregado>" (por ejemplo, "Pollo asado con arroz").
const colaciones = carta.groups.find((g) => g.name === 'Colaciones')!.items.map((i) => i.name)
const agregados = carta.groups.find((g) => g.name === 'Agregados')!.items.map((i) => i.name.toLowerCase())
const conAgregado = (p: string) => colaciones.some((c) => agregados.some((a) => p === `${c} con ${a}`))
for (const d of menu.week)
  for (const plato of [d.starter, ...d.mains, d.dessert])
    assert.ok(enCarta.has(plato) || conAgregado(plato), `${d.name}: "${plato}" no está en la carta`)
assert.ok(conAgregado('Reineta con papas fritas') && !conAgregado('Reineta con caviar'))
for (const e of specials.names) assert.ok(enCarta.has(e), `Especialidad "${e}" no está en la carta`)
console.log('ok')
