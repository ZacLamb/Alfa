import { useEffect, useMemo, useState } from 'react'
import { allServices } from '../data/services'

const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']
const DOW = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb']

// >>> Troque pelo WhatsApp da barbearia (formato internacional, só números) <<<
const WHATSAPP = '5511999999999'

const fmtBRL = (n) => `R$ ${n.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`

function buildSlots() {
  const out = []
  for (let h = 9; h <= 19; h++) {
    out.push(`${String(h).padStart(2, '0')}:00`)
    if (h !== 19) out.push(`${String(h).padStart(2, '0')}:30`)
  }
  return out
}

export default function Booking({ preselect }) {
  const today = useMemo(() => { const d = new Date(); d.setHours(0,0,0,0); return d }, [])
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [serviceId, setServiceId] = useState('')
  const [date, setDate] = useState(null)
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => { if (preselect) setServiceId(preselect) }, [preselect])

  const service = allServices.find((s) => s.id === serviceId)
  const slots = buildSlots()

  // Calendar cells
  const year = view.getFullYear()
  const month = view.getMonth()
  const firstDow = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < firstDow; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))

  const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString()
  const isClosed = (d) => d.getDay() === 0 // Domingo fechado

  const canSubmit = service && date && time && name.trim() && phone.trim()

  const prettyDate = date &&
    `${DOW[date.getDay()]}, ${date.getDate()} de ${MONTHS[date.getMonth()].toLowerCase()}`

  const submit = () => {
    if (!canSubmit) return
    const msg =
      `*Novo agendamento — Alfa Barbershop*%0A%0A` +
      `*Serviço:* ${service.name} (${service.category})%0A` +
      `*Valor:* ${fmtBRL(service.price)}%0A` +
      `*Data:* ${prettyDate}%0A` +
      `*Horário:* ${time}%0A` +
      `*Cliente:* ${name}%0A` +
      `*Telefone:* ${phone}`
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, '_blank')
    setDone(true)
  }

  const reset = () => {
    setDone(false); setDate(null); setTime(''); setName(''); setPhone(''); setServiceId('')
  }

  return (
    <section className="booking pad" id="agendar">
      <div className="wrap">
        <div className="services-head reveal">
          <span className="eyebrow">Reserva</span>
          <h2 className="section-title">Garanta seu <span className="accent">horário</span></h2>
        </div>

        <div className="booking-shell reveal">
          <aside className="booking-aside">
            <h3>Sua cadeira<br />está te esperando.</h3>
            <p>Escolha o serviço, o dia e a hora. Confirmamos tudo pelo WhatsApp em segundos.</p>
            <div className="hours">
              <div>Seg — Sex <span>09:00 – 20:00</span></div>
              <div>Sábado <span>08:00 – 18:00</span></div>
              <div>Domingo <span>Fechado</span></div>
            </div>
          </aside>

          <div className="booking-form">
            {done ? (
              <div className="confirm">
                <div className="check">✓</div>
                <h3>Quase lá!</h3>
                <p>
                  Abrimos o WhatsApp com seu pedido de agendamento. É só enviar a
                  mensagem para confirmarmos <b>{prettyDate}</b> às <b>{time}</b>.
                </p>
                <button className="btn btn-ghost" onClick={reset}>Fazer outro agendamento</button>
              </div>
            ) : (
              <>
                {/* Step 1 — serviço */}
                <div className="field">
                  <div className="step-label"><span className="num">1</span> Escolha o serviço</div>
                  <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                    <option value="">Selecione um serviço…</option>
                    {allServices.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} — {fmtBRL(s.price)}</option>
                    ))}
                  </select>
                </div>

                {/* Step 2 — data */}
                <div className="field">
                  <div className="step-label"><span className="num">2</span> Escolha o dia</div>
                  <div className="cal-head">
                    <b>{MONTHS[month]} {year}</b>
                    <div className="cal-nav">
                      <button
                        onClick={() => setView(new Date(year, month - 1, 1))}
                        disabled={year === today.getFullYear() && month === today.getMonth()}
                        aria-label="Mês anterior"
                      >‹</button>
                      <button onClick={() => setView(new Date(year, month + 1, 1))} aria-label="Próximo mês">›</button>
                    </div>
                  </div>
                  <div className="cal-grid">
                    {DOW.map((d) => <div className="cal-dow" key={d}>{d}</div>)}
                    {cells.map((d, i) =>
                      d === null ? (
                        <div className="cal-day empty" key={`e${i}`} />
                      ) : (
                        <button
                          key={d.toISOString()}
                          className={`cal-day ${sameDay(d, date) ? 'selected' : ''}`}
                          disabled={d < today || isClosed(d)}
                          onClick={() => { setDate(d); setTime('') }}
                        >
                          {d.getDate()}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                {/* Step 3 — horário */}
                {date && (
                  <div className="field">
                    <div className="step-label"><span className="num">3</span> Escolha o horário</div>
                    <div className="slots">
                      {slots.map((t) => (
                        <button
                          key={t}
                          className={`slot ${time === t ? 'selected' : ''}`}
                          onClick={() => setTime(t)}
                        >{t}</button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4 — dados */}
                <div className="field">
                  <div className="step-label"><span className="num">4</span> Seus dados</div>
                  <label className="lbl">Nome completo</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Como podemos te chamar?" />
                  <div style={{ height: '1rem' }} />
                  <label className="lbl">WhatsApp</label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(00) 00000-0000" />
                </div>

                {service && date && time && (
                  <div className="summary">
                    <div className="row"><span>Serviço</span><b>{service.name}</b></div>
                    <div className="row"><span>Quando</span><b>{prettyDate} · {time}</b></div>
                    <div className="row"><span>Duração estimada</span><b>{service.duration} min</b></div>
                    <div className="row total"><span>Total</span><b>{fmtBRL(service.price)}</b></div>
                  </div>
                )}

                <button className="btn btn-primary book-submit" disabled={!canSubmit} onClick={submit}>
                  Confirmar pelo WhatsApp
                </button>
                <p className="book-note">Sem pagamento online — você confirma direto com a equipe.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
