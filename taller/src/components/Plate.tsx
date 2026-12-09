import { rt } from '../content.ts'
import { cleanPlate, rtFor } from '../hooks.ts'

type Props = { plate: string; setPlate: (s: string) => void; className?: string }

// La ficha viva: escribes la patente y dice en qué mes te toca la revisión técnica y cuánto falta.
// Todo se calcula en el teléfono con el calendario de content.ts; la patente no se guarda ni se envía.
export default function Plate({ plate, setPlate, className = '' }: Props) {
  const p = cleanPlate(plate)
  const r = rtFor(p)
  const result = !p
    ? rt.hint
    : r
      ? r.left === 0
        ? `Te toca este mes, en ${r.name}.`
        : `Te toca en ${r.name}: ${r.left === 1 ? 'falta 1 mes' : `faltan ${r.left} meses`}.`
      : p.length >= 6
        ? rt.invalid
        : rt.hint

  return (
    <div className={`tile flex flex-col justify-between gap-4 bg-hueso text-grafito lg:gap-3 ${className}`}>
      <label htmlFor="patente" className="text-lead leading-[1.2] font-semibold">
        {rt.title}
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {/* La patente se escribe como se ve en la placa: letras grandes, separadas, en un recuadro blanco. */}
        <input
          id="patente"
          value={plate}
          onChange={(e) => setPlate(cleanPlate(e.target.value).slice(0, 6))}
          placeholder={rt.placeholder}
          maxLength={8}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-describedby="patente-resultado"
          className="w-[8.5ch] rounded-tile border-3 border-grafito bg-white px-3 py-1.5 text-head font-semibold lg:py-1 lg:text-[clamp(2rem,1rem+1.6vw,2.75rem)] tracking-[0.08em] text-grafito uppercase placeholder:text-cemento focus-visible:outline-offset-4"
        />
        <p id="patente-resultado" aria-live="polite" className={`max-w-[26ch] ${r ? 'text-lead leading-[1.25] font-medium' : 'text-gris-osc'}`}>
          {result}
        </p>
      </div>
      <p className="text-small text-gris-osc">
        {r && r.left <= 2 ? rt.soon + ' ' : ''}
        {rt.newCars}{' '}
        <a href={rt.officialUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-grafito">
          {rt.officialLabel}
        </a>
        .
      </p>
    </div>
  )
}
