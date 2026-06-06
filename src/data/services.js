// Serviços extraídos da tabela de valores da Alfa Barbershop.
// Preços em Reais (R$). Ajuste livremente conforme necessário.

export const serviceCategories = [
  {
    id: 'servicos',
    label: 'Serviços',
    tagline: 'O essencial, feito do jeito certo',
    services: [
      { id: 'corte-tesoura', name: 'Corte na Tesoura', price: 40, duration: 40 },
      { id: 'degrade', name: 'Degradê Personalizado', price: 40, duration: 45 },
      { id: 'social-simples', name: 'Social Simples', price: 27, duration: 30 },
      { id: 'barba-terapia', name: 'Barba Terapia', price: 45, duration: 40 },
      { id: 'barba-espuma', name: 'Barba na Espuma', price: 35, duration: 30 },
      { id: 'barba-simples', name: 'Barba Simples', price: 30, duration: 25 },
      { id: 'hidratacao', name: 'Hidratação', price: 25, duration: 25 },
      { id: 'perfil', name: 'Perfil', price: 20, duration: 20 },
      { id: 'sobrancelha', name: 'Sobrancelha', price: 12, duration: 15 },
      { id: 'bigodao', name: 'Bigodão', price: 8, duration: 10 },
      { id: 'corte-infantil', name: 'Corte Infantil', price: 35, duration: 35 },
      { id: 'carrinho-infantil', name: 'Carrinho Infantil', price: 40, duration: 40 },
    ],
  },
  {
    id: 'premium',
    label: 'Serviços Premium',
    tagline: 'Tratamento de outro nível',
    services: [
      { id: 'limpeza-facial', name: 'Limpeza Facial', price: 35, duration: 40 },
      { id: 'depilacao-nasal', name: 'Depilação Nasal', price: 20, duration: 15 },
      { id: 'pigmentacao', name: 'Pigmentação Black', price: 85, duration: 60 },
      { id: 'luzes', name: 'Luzes Personalizado', price: 180, duration: 120 },
      { id: 'platinado', name: 'Nevou / Platinado', price: 245, duration: 150 },
    ],
  },
]

// Lista plana para o seletor do agendamento
export const allServices = serviceCategories.flatMap((c) =>
  c.services.map((s) => ({ ...s, category: c.label })),
)
