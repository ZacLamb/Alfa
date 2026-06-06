import { useState } from 'react'
import { serviceCategories } from '../data/services'

const fmt = (n) => `R$ ${n.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`

export default function Services({ onBook }) {
  const [active, setActive] = useState(serviceCategories[0].id)
  const cat = serviceCategories.find((c) => c.id === active)

  return (
    <section className="services pad" id="servicos">
      <div className="wrap">
        <div className="services-head reveal">
          <span className="eyebrow">Tabela de Valores</span>
          <h2 className="section-title">Nossos <span className="accent">Serviços</span></h2>
        </div>

        <div className="tabs reveal">
          {serviceCategories.map((c) => (
            <button
              key={c.id}
              className={`tab ${active === c.id ? 'active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="menu-board reveal" key={cat.id}>
          <p className="menu-tagline">{cat.tagline}</p>
          <div className="menu-list">
            {cat.services.map((s) => (
              <button className="menu-row" key={s.id} onClick={() => onBook(s.id)}>
                <span className="name">{s.name}</span>
                <span className="leader" />
                <span style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className="menu-book">Agendar →</span>
                  <span className="price">{fmt(s.price)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
