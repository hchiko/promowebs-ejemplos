import { useMemo, useState } from 'react'
import { booking, prices, clp, waUrl, type Service } from '../content.ts'
import { bookingDays } from '../hooks.ts'

type Props = { selected: string[] }

const all: Service[] = prices.groups.flatMap((g) => g.items)
const field = 'h-14 w-full bg-negro-3 px-4 text-hueso placeholder:text-gris disabled:opacity-50'

export default function Booking({ selected }: Props) {
  const days = useMemo(() => bookingDays(), [])
  const [name, setName] = useState('')
  const [day, setDay] = useState('')
  const [time, setTime] = useState('')
  const chosen = all.filter((s) => selected.includes(s.id))
  const total = chosen.reduce((a, s) => a + s.price, 0)
  const minutes = chosen.reduce((a, s) => a + s.minutes, 0)
  const times = days.find((d) => d.label === day)?.times ?? []

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const text = booking.message({ name: name.trim(), services: chosen.map((s) => s.name), day, time })
    window.open(waUrl(text), '_blank', 'noopener')
  }

  return (
    <section id="reserva" className="bg-negro-2 py-28 lg:py-40">
      <div className="frame">
        <form onSubmit={send} className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between gap-12 lg:col-span-6">
            <div data-reveal>
              <h2 className="text-head">{booking.title}</h2>
              <p className="mt-6 max-w-[40ch]">{booking.text}</p>
            </div>
            <div aria-live="polite" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              <p className="text-gris">{booking.servicesLabel}</p>
              {chosen.length ? (
                <>
                  <p className="mt-2 max-w-[30ch] text-lead leading-tight font-semibold">{chosen.map((s) => s.name).join(', ')}</p>
                  <p className="mt-4 font-display text-display font-extrabold leading-none tabular-nums">
                    {clp(total)} <span className="text-gris">· {minutes} min</span>
                  </p>
                </>
              ) : (
                <p className="mt-2 text-lead leading-tight">
                  <a href="#precios" className="underline decoration-2 underline-offset-4 hover:decoration-4">
                    {booking.noServices}
                  </a>
                </p>
              )}
            </div>
          </div>

          <div className="grid content-end gap-3 lg:col-span-5 lg:col-start-8" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <label className="text-gris" htmlFor="r-name">{booking.nameLabel}</label>
            <input id="r-name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
            <div className="mt-3 grid grid-cols-[3fr_2fr] gap-3">
              <label className="text-gris" htmlFor="r-day">{booking.dayLabel}</label>
              <label className="text-gris" htmlFor="r-time">{booking.timeLabel}</label>
              <select id="r-day" className={field} value={day} onChange={(e) => { setDay(e.target.value); setTime('') }}>
                <option value="">{booking.choose}</option>
                {days.map((d) => (
                  <option key={d.label}>{d.label}</option>
                ))}
              </select>
              <select id="r-time" className={field} value={time} onChange={(e) => setTime(e.target.value)} disabled={!day}>
                <option value="">{booking.choose}</option>
                {times.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn mt-6 w-full bg-rojo text-white hover:bg-rojo-2">
              {booking.submit}
            </button>
            <a href={waUrl()} target="_blank" rel="noopener" className="mt-2 text-center underline underline-offset-4 hover:text-gris">
              {booking.plainLink}
            </a>
          </div>
        </form>
      </div>
    </section>
  )
}
