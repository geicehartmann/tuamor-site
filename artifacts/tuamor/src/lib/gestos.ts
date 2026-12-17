export const GESTOS = [
  "Separem dez minutos sem telas para estarem juntos, sem precisar resolver nada.",
  "Façam uma pausa curta e conversem sobre algo que deixou o dia mais leve.",
  "Escolham juntos uma coisa simples para deixar a semana mais leve.",
  "Planejem um próximo momento juntos que caiba na rotina de vocês.",
  "Pergunte como foi a melhor parte do dia e escute até o fim.",
  "Pergunte do que a pessoa precisa agora: conversa, ajuda ou companhia.",
  "Agradeça por algo específico que seu par fez hoje.",
  "Mande uma foto antiga de vocês com uma linha sobre aquele dia.",
  "Escolha uma música que lembre um momento bom e conte por quê.",
  "Relembre uma história que ainda faz vocês sorrirem.",
  "Diga uma coisa pequena que você gostou de viver junto.",
  "Diga uma qualidade que você admira na pessoa.",
  "Retome uma conversa que ficou pela metade, com calma.",
  "Conversem sobre uma pequena coisa que gostariam de fazer diferente.",
];

export const cleanText = (raw: string | null | undefined, max: number) =>
  (raw ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);

/** Mensagem pronta. Sem nome, a frase começa direto em "Hoje". */
export function buildGestureMessage(name: string, action: string, link: string) {
  const a = action.replace(/[.\s]+$/, "");
  const n = cleanText(name, 30);
  const lead = n ? `${n}, hoje eu quero` : "Hoje eu quero";
  return `${lead} cuidar de nós com um gesto pequeno: ${a}. Topa? ${link}`;
}

export function gestureLink(name: string, action: string) {
  const q = new URLSearchParams();
  const n = cleanText(name, 30);
  if (n) q.set("n", n);
  q.set("a", cleanText(action, 220));
  return `${window.location.origin}${import.meta.env.BASE_URL}gesto?${q.toString()}`;
}
