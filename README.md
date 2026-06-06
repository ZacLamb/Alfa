# Alfa Barbershop — Site com Agendamento

Site one-page para a Alfa Barbershop, em React + Vite. Tema escuro com o verde-limão
da parede da loja, madeira e dourado dos quadros de preço. Inclui agendamento com
calendário, seleção de serviço, horário e confirmação via WhatsApp.

## Rodar no bolt.new

1. Abra https://bolt.new
2. Arraste a pasta deste projeto (ou suba para um repo no GitHub e use
   `bolt.new/github.com/SEU_USUARIO/SEU_REPO`).
3. O bolt instala as dependências e roda `npm run dev` sozinho.

Local (opcional):
```bash
npm install
npm run dev
```

## O que personalizar (rápido)

| O quê | Onde |
|---|---|
| **Número do WhatsApp** | `src/components/Booking.jsx` → const `WHATSAPP` (formato `5511999999999`). Também no rodapé `src/components/Footer.jsx`. |
| **Serviços e preços** | `src/data/services.js` — já preenchido com a tabela de valores da loja. |
| **Horário de funcionamento** | `src/components/Booking.jsx` (bloco `.hours`) e `src/components/Footer.jsx`. Slots de horário: função `buildSlots()`. |
| **Domingo fechado** | `Booking.jsx` → função `isClosed` (hoje bloqueia `getDay() === 0`). |
| **Endereço / Instagram** | `src/components/Footer.jsx`. |
| **Fotos** | `public/images/` — troque os arquivos mantendo os nomes. |
| **Textos do hero / sobre** | `src/components/Hero.jsx` e `About.jsx`. |
| **Cores** | `src/index.css` topo (`:root`). `--lime` é o verde da marca. |

## Como funciona o agendamento

É 100% no navegador (sem backend). Ao confirmar, abre o WhatsApp da barbearia já com
a mensagem montada (serviço, valor, data, horário, nome e telefone) — a equipe confirma
manualmente. Para automatizar de verdade (GHL/calendar/Stripe), o `submit()` do
`Booking.jsx` é o ponto único onde plugar uma chamada de API no lugar do `wa.me`.

## Estrutura

```
public/
  images/        fotos da loja (já otimizadas para web)
  lion.svg       crista do leão (logo + favicon)
src/
  components/    Nav, Hero, About, Services, Gallery, Booking, Footer
  data/services.js
  index.css      design system completo
  App.jsx
```
