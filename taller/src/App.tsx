import { useEffect, useState } from 'react'
import Hero from './components/Hero.tsx'
import Services from './components/Services.tsx'
import Steps from './components/Steps.tsx'
import Order from './components/Order.tsx'
import Gallery from './components/Gallery.tsx'
import Faq from './components/Faq.tsx'
import Location from './components/Location.tsx'
import Footer from './components/Footer.tsx'
import Notice from './components/Notice.tsx'
import { useReveal, openStatus } from './hooks.ts'

export default function App() {
  useReveal()
  // La patente de la portada pasa a la orden de trabajo, y los servicios tocados en la lista también.
  const [plate, setPlate] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <Hero plate={plate} setPlate={setPlate} open={openStatus(now)} />
      <main>
        <Services selected={selected} toggle={toggle} />
        <Steps />
        <Order plate={plate} setPlate={setPlate} selected={selected} toggle={toggle} />
        <Gallery />
        <Faq />
        <Location />
      </main>
      <Footer />
      <Notice />
    </>
  )
}
