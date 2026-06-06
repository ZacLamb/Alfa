export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-bg" />
      <div className="wrap hero-content">
        <span className="eyebrow hero-eyebrow">Barbearia &middot; Brasil</span>
        <h1>
          <span className="line"><span>ONDE O MACHO</span></span>
          <span className="line"><span className="accent">VIRA LENDA</span></span>
        </h1>
        <p className="hero-tag">Corte, barba e tratamento premium feitos por quem leva o ofício a sério.</p>
        <div className="hero-cta">
          <a href="#agendar" className="btn btn-primary">Agendar Agora</a>
          <a href="#servicos" className="btn btn-ghost">Ver Tabela de Valores</a>
        </div>
      </div>
      <div className="hero-meta-bar">
        <div className="wrap">
          <div className="hero-meta">
            <div><b>+8</b>anos de estrada</div>
            <div><b>17</b>serviços</div>
            <div><b>4.9</b>nota dos clientes</div>
          </div>
        </div>
      </div>
    </header>
  )
}
