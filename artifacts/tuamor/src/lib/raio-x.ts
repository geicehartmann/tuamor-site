import { PILLARS } from "@/lib/brand";

export const QUESTIONS = [
  { l: "T", label: "Tempo", text: "vocês tiveram um tempo só os dois, sem celular?" },
  { l: "U", label: "União", text: "você sentiu que vocês estavam no mesmo time nas decisões e tarefas da casa?" },
  { l: "A", label: "Atenção", text: "você sentiu que foi escutado(a) de verdade quando contou do seu dia?" },
  { l: "M", label: "Memória", text: "vocês relembraram juntos algum momento bom da história de vocês?" },
  { l: "O", label: "Olhar", text: "você disse ou ouviu algo que admira na outra pessoa?" },
  { l: "R", label: "Recomeço", text: "depois de um desentendimento, vocês conseguiram retomar a conversa com calma?" },
] as const;

export const ANSWERS = [
  { label: "Quase nunca", value: 1 },
  { label: "Às vezes", value: 2 },
  { label: "Muitas vezes", value: 3 },
  { label: "Quase sempre", value: 4 },
] as const;

export type PhaseSlug = "faisca" | "chama" | "fogueira" | "lareira" | "lar";

export const PHASES: {
  slug: PhaseSlug; name: string; min: number; max: number; house: string; phrase: string; color: string; talk: string;
}[] = [
  { slug: "faisca", name: "Faísca", min: 6, max: 9, house: "casinha-dia-1.png", color: "#9DB4C0", phrase: "Tem uma faísca aqui. Com pequenos gestos, ela vira chama.", talk: "Cada um conta um momento recente em que se sentiu perto do outro, por menor que tenha sido." },
  { slug: "chama", name: "Chama", min: 10, max: 13, house: "casinha-dia-3.png", color: "#E8C26B", phrase: "A chama está acesa. Agora é cuidar para ela crescer.", talk: "Cada um diz uma coisa pequena que o outro faz e que deixa o dia mais leve." },
  { slug: "fogueira", name: "Fogueira", min: 14, max: 17, house: "casinha-dia-5.png", color: "#E99E52", phrase: "Já tem calor de verdade. Dá para aquecer ainda mais.", talk: "Combinem uma coisa simples para fazer juntos nesta semana e marquem o dia." },
  { slug: "lareira", name: "Lareira", min: 18, max: 21, house: "casinha-dia-6.png", color: "#D45534", phrase: "A casa já é aconchegante. Cuidar é o que mantém assim.", talk: "Contem um para o outro o que mais gostam na rotina de vocês hoje." },
  { slug: "lar", name: "Lar", min: 22, max: 24, house: "casinha-dia-7.png", color: "#D81E28", phrase: "Vocês construíram um lar. Que tal celebrar isso hoje?", talk: "Lembrem juntos o que vocês construíram até aqui e brindem a isso, do jeito que couber hoje." },
];

export const PHASE_COLORS = PHASES.map((p) => p.color);

export function phaseForScore(total: number) {
  return PHASES.find((p) => total >= p.min && total <= p.max) ?? PHASES[0];
}

export function phaseBySlug(slug: string | null | undefined) {
  return PHASES.find((p) => p.slug === slug) ?? null;
}

/** Maior e menor letra. Empate: a primeira na ordem T-U-A-M-O-R. */
export function strongestWeakest(scores: number[]) {
  let hi = 0;
  let lo = 0;
  scores.forEach((s, i) => {
    if (s > scores[hi]) hi = i;
    if (s < scores[lo]) lo = i;
  });
  return { hi, lo };
}

export function microActionFor(index: number) {
  return PILLARS[index].action;
}

export function cleanName(raw: string | null | undefined) {
  return (raw ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 30);
}
