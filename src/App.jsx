import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import EnergyProblems from './components/EnergyProblems'
import AboutTrust from './components/AboutTrust'
import Services from './components/Services'
import EquipmentShowcase from './components/EquipmentShowcase'
import Process from './components/Process'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.section-fade').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <EnergyProblems />
      <AboutTrust />
      <Services />
      <EquipmentShowcase />
      <Process />
      <CallToAction />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
