import { useEffect, useState } from 'react'
import Hero from './components/Hero.tsx'
import Plans from './components/Plans.tsx'
import Classes from './components/Classes.tsx'
import Gym from './components/Gym.tsx'
import Start from './components/Start.tsx'
import Faq from './components/Faq.tsx'
import Contact from './components/Contact.tsx'
import Footer from './components/Footer.tsx'
import Notice from './components/Notice.tsx'
import { plans } from './content.ts'
import { useReveal } from './hooks.ts'

export default function App() {
  useReveal()
  // El plan elegido carga la mancuerna (discos por lado) y arma el mensaje de inscripción.
  const [planId, setPlanId] = useState('cinco')
  const [withEval, setWithEval] = useState(false)
  const plan = plans.items.find((p) => p.id === planId)!
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <Hero now={now} />
      <main>
        <Plans plan={plan} setPlan={setPlanId} withEval={withEval} setWithEval={setWithEval} />
        <Classes now={now} />
        <Gym />
        <Start />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Notice />
    </>
  )
}
