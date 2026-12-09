import { useState } from 'react'
import { faq } from '../content.ts'

// Las preguntas como fichas de un cajón: cada una monta sobre la anterior con su pestaña corrida a la derecha.
// Se abre una a la vez; la primera viene abierta.
const tones = ['bg-arena-2', 'bg-arena-3', 'bg-[#d6c9ab]']

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="preguntas" aria-labelledby="faq-t" className="py-24 lg:py-36">
      <div className="frame grid lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <h2 id="faq-t" className="text-head" data-reveal>
            {faq.heading}
          </h2>
          <div className="mt-10 [--step:3rem] sm:[--step:7rem] lg:[--step:9rem]">
            {faq.items.map((f, i) => {
              const isOpen = open === i
              return (
                <div key={f.q} className={`relative ${i ? '-mt-3' : ''}`} style={{ zIndex: i + 1 }}>
                  <div
                    aria-hidden="true"
                    className={`h-10 w-[7.5rem] rounded-t-box sm:w-[12.5rem] ${tones[i % tones.length]} flex items-center px-4 font-medium`}
                    style={{ marginLeft: `calc(min(${i} * var(--step), 100% - 12.5rem))` }}
                  >
                    {f.topic}
                  </div>
                  <div className={`rounded-b-box rounded-tr-box ${tones[i % tones.length]}`}>
                    <h3 className="font-sans text-body font-medium normal-case tracking-normal">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-lead sm:px-6"
                      >
                        {f.q}
                        <span aria-hidden="true" className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                          +
                        </span>
                      </button>
                    </h3>
                    <div id={`faq-${i}`} hidden={!isOpen} className="max-w-[50ch] px-5 pb-8 sm:px-6">
                      {f.a}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
