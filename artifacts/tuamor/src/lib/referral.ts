const KEY = "tuamor:ref";

export const REFERRAL_FAQ: [string, string] = [
  "Como funciona a indicação?",
  "Quando você entra na lista, ganha um link só seu. A cada 3 pessoas que entrarem na lista pelo seu link, você ganha 1 mês de Premium grátis no lançamento, até 3 meses por pessoa. Depois disso, as indicações continuam contando, mas não dão mais meses. Quem entrou pelo seu link ganha 14 dias de Premium grátis em vez de 7. Cada e-mail conta uma vez só, e não vale indicar a si mesmo.",
];

/** Lê ?ref=CODIGO da URL e guarda na sessão, para o código não se perder ao navegar. */
export function getRefCode(): string | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("ref");
    const clean = fromUrl?.trim().toUpperCase();
    if (clean && /^[A-Z0-9]{4,20}$/.test(clean)) {
      sessionStorage.setItem(KEY, clean);
      return clean;
    }
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function referralLink(code: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL}?ref=${encodeURIComponent(code)}`;
}

export function neighborhoodUrl(code: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL}vizinhanca/${encodeURIComponent(code)}`;
}

export function referralMessage(link: string) {
  return `Entrei na lista do TuAmor, um app que ajuda a cuidar da relação com um gesto por dia. Entrando pelo meu link, você ganha 14 dias de Premium grátis: ${link}`;
}

/** Quantas casinhas ficam prontas na tela: 1 a 3 do ciclo atual; múltiplos de 3 mostram as 3. */
export function readyHouses(valid: number, months: number) {
  if (months >= 3) return 3;
  const r = valid % 3;
  return r === 0 && valid > 0 ? 3 : r;
}
