import { useState } from 'react'
import Hero from './components/Hero.tsx'
import Prices from './components/Prices.tsx'
import Booking from './components/Booking.tsx'
import Location from './components/Location.tsx'
import Craft from './components/Craft.tsx'
import Letter from './components/Letter.tsx'
import Footer from './components/Footer.tsx'
import Stub from './components/Stub.tsx'
import Notice from './components/Notice.tsx'
import { useReveal } from './hooks.ts'

export default function App() {
  useReveal()
  // Servicios elegidos en la lista de precios: alimentan el cupón de reserva y el talón.
  const [selected, setSelected] = useState<string[]>([])
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  return (
    <>
      <Hero />
      <main>
        <Prices selected={selected} toggle={toggle} />
        <Booking selected={selected} />
        <Location />
        <Craft />
        <Letter />
      </main>
      <Footer />
      <Stub selected={selected} />
      <Notice />
    </>
  )
}
