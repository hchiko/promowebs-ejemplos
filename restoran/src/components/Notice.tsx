import { useState } from 'react'
import { notice } from '../content.ts'

const floating = 'shadow-lg' // taste-skill-ignore: el aviso flota sobre la página; la sombra lo separa del contenido.

// Aviso de página de ejemplo: completo en escritorio; en celular y tablet, un botón "!" que lo abre y lo cierra.
export default function Notice() {
  const [open, setOpen] = useState(false)
  return (
    <aside
      aria-label={notice.label}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      className="fixed left-3 bottom-3 items-start sm:left-5 sm:bottom-5 lg:right-5 lg:left-auto lg:items-end z-20 flex flex-col gap-2"
    >
      <p id="aviso" className={`${open ? 'block' : 'hidden'} max-w-[17rem] rounded-xl px-4 py-3 text-small leading-[1.45] bg-tiza text-pizarra ${floating} lg:block`}>
        <strong className="font-semibold">{notice.label}.</strong> {notice.text}
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="aviso"
        aria-label={notice.open}
        onClick={() => setOpen((o) => !o)}
        className={`grid size-11 place-items-center rounded-full text-lead font-bold bg-tiza text-pizarra ${floating} transition active:scale-95 lg:hidden`}
      >
        <span aria-hidden="true">!</span>
      </button>
    </aside>
  )
}
