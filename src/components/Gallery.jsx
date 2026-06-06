export default function Gallery() {
  return (
    <section className="gallery pad" id="galeria">
      <div className="wrap">
        <div className="services-head reveal">
          <span className="eyebrow">O Espaço</span>
          <h2 className="section-title">Sinta o <span className="accent">ambiente</span></h2>
        </div>
        <div className="gallery-grid reveal">
          <div className="g g1">
            <img src="/images/shop-wide.jpg" alt="Salão da Alfa Barbershop" />
            <span className="tag"><b>O salão</b> — sempre cheio, sempre na régua</span>
          </div>
          <div className="g">
            <img src="/images/shop-counter.jpg" alt="Balcão e espera" />
            <span className="tag"><b>Kids</b> — cadeira de carrinho</span>
          </div>
          <div className="g">
            <img src="/images/shop-bench.jpg" alt="Área de espera" />
            <span className="tag"><b>Espera</b> — fique à vontade</span>
          </div>
        </div>
      </div>
    </section>
  )
}
