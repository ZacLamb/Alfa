import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Booking from './components/Booking'
import Footer from './components/Footer'
import { useReveal } from './useReveal'

export default function App() {
  useReveal()
  const [preselect, setPreselect] = useState('')

  const handleBook = (serviceId) => {
    setPreselect(serviceId)
    document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services onBook={handleBook} />
      <Gallery />
      <Booking preselect={preselect} />
      <Footer />
    </>
  )
}
