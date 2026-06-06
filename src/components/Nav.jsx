import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap">
        <a href="#top" className="brand">
          <img src="/lion.svg" alt="Alfa Barbershop" />
          <span className="brand-text">
            <b>ALFA</b>
            <span>Barbershop</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#experiencia">A Casa</a>
          <a href="#servicos">Serviços</a>
          <a href="#galeria">Galeria</a>
          <a href="#agendar">Contato</a>
        </div>
        <a href="#agendar" className="btn btn-primary">Agendar Horário</a>
      </div>
    </nav>
  )
}
