import { useMemo, useState } from 'react'
import { order, services, waUrl } from '../content.ts'
import { cleanPlate, nextDays } from '../hooks.ts'

type Props = { plate: string; setPlate: (s: string) => void; selected: string[]; toggle: (id: string) => void }
const all = services.groups.flatMap((g) => g.items.map((s) => ({ ...s, bodywork: !!g.bodywork })))

const field = 'w-full rounded-tile bg-grafito-3 px-4 py-3 text-hueso placeholder:text-gris focus:bg-grafito-2'

// La orden de trabajo: cada dato en su ficha, el mensaje armado al lado, y el envío por WhatsApp.
export default function Order({ plate, setPlate, selected, toggle }: Props) {
  const [car, setCar] = useState('')
  const [problem, setProblem] = useState('')
  const [name, setName] = useState('')
  const days = useMemo(() => nextDays(6), [])
  const [day, setDay] = useState(days[0] ?? '')
  const chosen = all.filter((s) => selected.includes(s.id))
  const text = order.message({
    plate: cleanPlate(plate),
    car: car.trim(),
    services: chosen.map((s) => s.name),
    problem: problem.trim(),
    day,
    name: name.trim(),
    bodywork: chosen.some((s) => s.bodywork),
  })

  return (
    <section id="agendar" aria-labelledby="agendar-t" className="bg-grafito py-20 text-hueso lg:py-28">
      <form
        className="board"
        onSubmit={(e) => {
          e.preventDefault()
          window.open(waUrl(text), '_blank', 'noopener')
        }}
      >
        <div className="col-span-2 px-3 pb-6 lg:col-span-12 lg:pb-10">
          <h2 id="agendar-t" className="text-head" data-reveal>
            {order.title}
          </h2>
          <p className="mt-5 max-w-[48ch] text-lead" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {order.intro}
          </p>
        </div>

        <label className="tile col-span-1 grid gap-2 bg-grafito-2 lg:col-span-3">
          <span className="font-medium">{order.fields.plate}</span>
          <input value={plate} onChange={(e) => setPlate(cleanPlate(e.target.value).slice(0, 6))} placeholder="KJTR45" autoComplete="off" autoCapitalize="characters" className={`${field} font-semibold tracking-[0.08em] uppercase`} />
        </label>
        <label className="tile col-span-1 grid gap-2 bg-grafito-2 lg:col-span-5">
          <span className="font-medium">{order.fields.car}</span>
          <input value={car} onChange={(e) => setCar(e.target.value)} placeholder={order.fields.carPlaceholder} className={field} />
        </label>
        <label className="tile col-span-2 grid gap-2 bg-grafito-2 lg:col-span-4">
          <span className="font-medium">{order.fields.day}</span>
          <select value={day} onChange={(e) => setDay(e.target.value)} className={field}>
            {days.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>

        <fieldset className="tile col-span-2 bg-grafito-2 lg:col-span-7">
          <legend className="float-left mb-3 w-full font-medium">{order.fields.services}</legend>
          {chosen.length ? (
            <ul className="clear-left flex flex-wrap gap-2">
              {chosen.map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => toggle(s.id)} aria-label={`Quitar ${s.name}`} className="flex min-h-11 items-center gap-3 rounded-tile bg-minio px-4 text-white transition hover:bg-minio-2 active:scale-[0.97]">
                    {s.name} <span aria-hidden="true">×</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="clear-left text-gris">
              {order.fields.noServices}{' '}
              <a href="#servicios" className="text-hueso underline underline-offset-4">Ver servicios</a>
            </p>
          )}
        </fieldset>
        <label className="tile col-span-2 grid gap-2 bg-grafito-2 lg:col-span-5">
          <span className="font-medium">{order.fields.name}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" className={field} />
        </label>

        <label className="tile col-span-2 grid gap-2 bg-grafito-2 lg:col-span-7">
          <span className="font-medium">{order.fields.problem}</span>
          <textarea value={problem} onChange={(e) => setProblem(e.target.value)} rows={4} placeholder={order.fields.problemPlaceholder} className={`${field} resize-y`} />
        </label>

        {/* El mensaje tal como llega, sobre el color del cemento: es la orden escrita. */}
        <div className="tile col-span-2 flex flex-col gap-4 bg-cemento text-grafito lg:col-span-5 lg:row-span-2">
          <p className="font-semibold">{order.preview}</p>
          <p aria-live="polite" className="grow whitespace-pre-line">{text}</p>
          <button type="submit" className="btn w-full justify-between bg-minio text-lead text-white hover:bg-minio-2">
            {order.submit} <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </section>
  )
}
