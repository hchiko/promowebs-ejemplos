import { useEffect, useRef } from 'react'
import { business, footer, credits, hero } from '../content.ts'

export default function Footer() {
  // Ajusta el nombre para que la línea más ancha llene justo el ancho disponible (la letra se mide ya cargada).
  const nameRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const el = nameRef.current
    if (!el) return
    const fit = () => {
      el.style.removeProperty('--fs')
      const lines = [...el.children] as HTMLElement[]
      const widest = Math.max(...lines.map((l) => l.scrollWidth))
      const room = el.clientWidth - parseFloat(getComputedStyle(el).paddingLeft) * 2
      const size = parseFloat(getComputedStyle(lines[0]).fontSize)
      el.style.setProperty('--fs', `${Math.floor(size * (room / widest) * 0.995)}px`)
    }
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    document.fonts.ready.then(fit)
    return () => ro.disconnect()
  }, [])

  return (
    <footer className="relative flex min-h-svh flex-col overflow-hidden bg-rojo text-white">
      <div className="frame grid gap-12 pt-24 lg:grid-cols-12 lg:pt-32">
        <div className="lg:col-span-7">
          <h2 className="text-head" data-reveal>{footer.signOff}</h2>
          <p className="mt-6 max-w-[42ch]" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{footer.message}</p>
          <a href="#reserva" className="btn mt-10 bg-negro text-hueso hover:bg-negro-3" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            {hero.cta}
          </a>
        </div>
        <address className="grid content-start gap-3 not-italic lg:col-span-3 lg:col-start-10" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener" className="font-semibold underline-offset-4 hover:underline">WhatsApp {business.phoneLabel}</a>
          <a href={`tel:+${business.whatsapp}`} className="font-semibold underline-offset-4 hover:underline">{footer.call}</a>
          <a href={business.mapsUrl} target="_blank" rel="noopener" className="font-semibold underline-offset-4 hover:underline">{business.address}, {business.locality}</a>
          <a href={business.instagram.url} target="_blank" rel="noopener" className="font-semibold underline-offset-4 hover:underline">{business.instagram.label}</a>
        </address>
      </div>

      <div className="frame mt-auto grid gap-2 pt-20 text-small text-white/85 sm:grid-cols-[1fr_2fr] sm:gap-8">
        <p>{footer.imprint}</p>
        <p className="sm:text-right">
          {footer.creditsLabel}:{' '}
          {credits.map((c, i) => (
            <span key={c.url}>
              <a href={c.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-white">{c.what}</a> ({c.by}, {c.license}){i < credits.length - 1 ? ' · ' : '.'}
            </span>
          ))}
        </p>
      </div>
      {/* El nombre vuelve completo, en dos líneas a todo el ancho. */}
      <p ref={nameRef} aria-hidden="true" className="monument-foot mt-10 px-5 pb-[4vw] text-negro sm:px-8">
        {business.titleLines[0].split(' ').map((w) => (
          <span key={w} className="monument block w-fit text-[length:var(--fs,calc((100vw-4rem)/3.1))] leading-[0.92]">
            {w}
          </span>
        ))}
      </p>
    </footer>
  )
}
