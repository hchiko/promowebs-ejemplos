import { useEffect, useState } from 'react'
import Hero from './components/Hero.tsx'
import Menu from './components/Menu.tsx'
import Order from './components/Order.tsx'
import Location from './components/Location.tsx'
import Specials from './components/Specials.tsx'
import Carta from './components/Carta.tsx'
import Story from './components/Story.tsx'
import Footer from './components/Footer.tsx'
import Stub from './components/Stub.tsx'
import Notice from './components/Notice.tsx'
import { useReveal, menuFor, openStatus } from './hooks.ts'

export default function App() {
  useReveal()
  // La hora manda: el menú de hoy, si la colación está servida y las horas de retiro se recalculan cada minuto.
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  const today = menuFor(now)
  const open = openStatus(now)

  return (
    <>
      <Hero today={today} open={open} />
      <main>
        <Menu todayDay={today?.day.day ?? null} />
        <Specials />
        <Carta />
        <Order today={today} />
        <Location />
        <Story />
      </main>
      <Footer />
      <Stub />
      <Notice />
    </>
  )
}
