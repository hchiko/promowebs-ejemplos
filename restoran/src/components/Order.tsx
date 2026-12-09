import { useState } from 'react'
import { order, menu, clp, waUrl } from '../content.ts'
import type { menuFor } from '../hooks.ts'

type Props = { today: ReturnType<typeof menuFor> }

const field = 'h-14 w-full rounded-full bg-choclo-3 px-5 text-pizarra placeholder:text-gris-osc'

// El vale de colación: un cupón con su línea de corte. Arma el pedido y lo manda por WhatsApp.
export default function Order({ today }: Props) {
  const mains = today?.day.mains ?? menu.week[0].mains
  const [qty, setQty] = useState([0, 0])
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const count = qty[0] + qty[1]
  const total = count * (menu.price + menu.takeaway)
  const change = (i: number, by: number) => setQty((q) => q.map((n, j) => (j === i ? Math.max(0, Math.min(20, n + by)) : n)))

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (!count) return
    const items = mains.flatMap((m, i) => (qty[i] ? [`${qty[i]} × ${m}`] : []))
    const text = order.message({ day: today?.label ?? '', items, time, name: name.trim(), note: note.trim() })
    window.open(waUrl(text), '_blank', 'noopener')
  }

  return (
    <section id="pedir" aria-labelledby="pedir-t" className="py-14 lg:py-40">
      <div className="frame">
        <form onSubmit={send} className="relative grid overflow-hidden rounded-card bg-choclo text-pizarra lg:mx-[8.33%] lg:grid-cols-[46fr_54fr]" data-reveal>
          <div className="flex flex-col justify-between gap-10 p-7 sm:p-12">
            <div>
              <h2 id="pedir-t" className="text-head">{order.title}</h2>
              <p className="mt-5 max-w-[38ch]">{order.text}</p>
            </div>
            <div>
              <p className="text-lead font-semibold">{order.stub} · {order.forDay(today?.label ?? '')}</p>
              <p className="mt-2 max-w-[36ch]">{order.delivery}</p>
            </div>
          </div>

          {/* La línea de corte: puntos del color del fondo y dos muescas redondas en los extremos. */}
          <div className="relative grid content-center gap-3 border-t-[6px] border-dotted border-pizarra p-7 sm:p-12 lg:border-t-0 lg:border-l-[6px]">
            <span aria-hidden="true" className="absolute -top-[19px] -left-4 size-8 rounded-full bg-pizarra lg:-top-4 lg:-left-[19px]" />
            <span aria-hidden="true" className="absolute -top-[19px] -right-4 size-8 rounded-full bg-pizarra lg:top-auto lg:right-auto lg:-bottom-4 lg:-left-[19px]" />

            {mains.map((m, i) => (
              <div key={m} className="flex items-center justify-between gap-4 rounded-full bg-choclo-3 py-1.5 pr-1.5 pl-5">
                <span className="font-semibold">{m}</span>
                <span className="flex items-center gap-1">
                  <button type="button" onClick={() => change(i, -1)} aria-label={`${order.qtyLess} ${m}`} className="grid size-11 place-items-center rounded-full bg-choclo text-lead font-semibold hover:bg-choclo-2 active:scale-95 transition">−</button>
                  <output aria-live="polite" className="w-8 text-center text-lead font-semibold tabular-nums">{qty[i]}</output>
                  <button type="button" onClick={() => change(i, 1)} aria-label={`${order.qtyMore} ${m}`} className="grid size-11 place-items-center rounded-full bg-pizarra text-lead font-semibold text-tiza hover:bg-pizarra-2 active:scale-95 transition">+</button>
                </span>
              </div>
            ))}

            <div className="mt-2 grid gap-3 sm:grid-cols-[2fr_3fr]">
              <label className="sr-only" htmlFor="p-time">{order.timeLabel}</label>
              <select id="p-time" className={field} value={time} onChange={(e) => setTime(e.target.value)}>
                <option value="">{order.timeLabel}</option>
                {(today?.pickup ?? []).map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <label className="sr-only" htmlFor="p-name">{order.nameLabel}</label>
              <input id="p-name" className={field} placeholder={order.nameLabel} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
            </div>
            <label className="sr-only" htmlFor="p-note">{order.noteLabel}</label>
            <input id="p-note" className={field} placeholder={order.noteLabel} value={note} onChange={(e) => setNote(e.target.value)} />

            <p aria-live="polite" className="mt-2 flex items-baseline justify-between gap-4 text-lead font-semibold tabular-nums">
              <span>{order.totalLabel}</span>
              <span>{count ? clp(total) : order.empty}</span>
            </p>
            <button type="submit" disabled={!count} className="btn w-full bg-pizarra text-tiza hover:bg-pizarra-2 disabled:cursor-not-allowed disabled:opacity-60">
              {order.submit}
            </button>
            <a href={waUrl()} target="_blank" rel="noopener" className="mt-1 text-center underline underline-offset-4 hover:decoration-2">
              {order.plainLink}
            </a>
          </div>
        </form>
      </div>
    </section>
  )
}
