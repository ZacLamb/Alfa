export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a href="#top" className="brand">
              <img src="/lion.svg" alt="Alfa Barbershop" />
              <span className="brand-text">
                <b>ALFA</b>
                <span>Barbershop</span>
              </span>
            </a>
            <p>Onde o macho vira lenda. Corte, barba e serviços premium com o capricho que você merece.</p>
          </div>
          <div>
            <h4>Visite</h4>
            <ul>
              <li><a href="#">Rua Exemplo, 123 — Centro</a></li>
              <li><a href="#">Sua Cidade — BR</a></li>
              <li><a href="https://wa.me/5511999999999">WhatsApp: (00) 00000-0000</a></li>
              <li><a href="https://instagram.com">@alfabarbershop</a></li>
            </ul>
          </div>
          <div>
            <h4>Horário</h4>
            <ul>
              <li>Seg – Sex · 09h – 20h</li>
              <li>Sábado · 08h – 18h</li>
              <li>Domingo · Fechado</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Alfa Barbershop — Todos os direitos reservados.</span>
          <span>Feito com 🦁 no Brasil</span>
        </div>
      </div>
    </footer>
  )
}
