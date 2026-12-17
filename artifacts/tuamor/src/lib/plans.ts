/** Fonte única dos planos e do texto de preço. Usada na página principal (/) e em /comece. */
export const PLAN_FREE = {
  name: "Gratuito",
  price: "R$ 0",
  cta: "Entrar na lista de espera",
  items: [
    "Raio-X do casal no primeiro dia",
    "1 gesto a cada 3 dias",
    "A casinha do João-de-barro cresce devagar",
    "Mandar gestos para o seu amor pelo WhatsApp",
  ],
};

export const PLAN_PREMIUM = {
  name: "Premium",
  badge: "7 dias grátis",
  price: "R$ 9,90",
  period: "/mês",
  note: "Menos de um café por semana.",
  cta: "Quero meus 7 dias grátis",
  items: [
    "Raio-X do casal no primeiro dia e de novo a cada mês",
    "1 gesto novo todo dia, nas 6 dimensões T-U-A-M-O-R",
    "Trocar o gesto do dia por outra sugestão",
    "A casinha cresce todo dia até virar Lar",
    "Jornada de 30 dias com as fases Faísca, Chama, Fogueira, Lareira e Lar",
    "Só uma pessoa do casal assina",
  ],
};

export const PRICE_DISCLAIMER =
  "Experimente o Premium grátis por 7 dias. A partir do 8º dia, são R$ 9,90 por mês no cartão de crédito. Cancele antes disso e você não paga nada.";

/** Respostas de preço do FAQ, iguais nas duas páginas. */
export const FAQ_PRICE: [string, string][] = [
  ["Quanto vai custar?", "Tem o plano Gratuito e o Premium, de R$ 9,90 por mês. Você pode experimentar o Premium grátis por 7 dias. Menos de um café por semana."],
  ["O que acontece depois dos 7 dias grátis?", "A partir do 8º dia, o Premium passa a custar R$ 9,90 por mês no cartão de crédito. Se não quiser continuar, é só cancelar antes e seguir no plano Gratuito, sem pagar nada."],
  ["Posso cancelar quando quiser?", "Sim. Você cancela quando quiser, direto no app, e continua no plano Gratuito."],
];
