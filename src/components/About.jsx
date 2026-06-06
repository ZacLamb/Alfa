export default function About() {
  return (
    <section className="about pad" id="experiencia">
      <div className="wrap about-grid">
        <div className="reveal">
          <span className="eyebrow">A Casa</span>
          <h2 className="section-title">
            Mais que um corte.<br />
            <span className="accent">Um ritual.</span>
          </h2>
          <p>
            Na Alfa Barbershop cada cadeira é um trono. Ambiente climatizado, atendimento
            sem pressa e profissionais que entendem que cabelo e barba contam a sua história.
          </p>
          <p>
            Café na mão, futebol na TV e aquela conversa boa enquanto a navalha faz o trabalho.
            Você entra cliente e sai da família.
          </p>
          <div className="about-stats">
            <div className="stat"><b>100%</b><span>Higienizado</span></div>
            <div className="stat"><b>Wi-Fi</b><span>Liberado</span></div>
            <div className="stat"><b>Kids</b><span>Bem-vindos</span></div>
          </div>
        </div>
        <div className="about-photo reveal">
          <span className="frame" />
          <img src="/images/shop-bench.jpg" alt="Ambiente da Alfa Barbershop" />
          <div className="badge">ALFA<span>EST. BRASIL</span></div>
        </div>
      </div>
    </section>
  )
}
