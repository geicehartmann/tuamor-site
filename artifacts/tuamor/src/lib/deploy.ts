/** Verdadeiro só no build da Netlify (VITE_DEPLOY_TARGET=netlify): site estático, sem API nem banco. */
export const IS_NETLIFY = import.meta.env.VITE_DEPLOY_TARGET === "netlify";

export const NETLIFY_FORM_NAME = "lista-de-espera";

export type NetlifyLead = {
  name: string;
  email: string;
  whatsapp: string;
  stage: string;
  pay: boolean;
  source: string;
  refCode: string | null;
  honeypot: string;
};

/** Envia a inscrição para o Netlify Forms (POST em "/", application/x-www-form-urlencoded). */
export async function submitToNetlifyForms(l: NetlifyLead) {
  const body = new URLSearchParams({
    "form-name": NETLIFY_FORM_NAME,
    "bot-field": l.honeypot,
    nome: l.name,
    email: l.email,
    whatsapp: l.whatsapp,
    tempo_relacao: l.stage,
    pagaria: l.pay ? "sim" : "não",
    origem: l.source === "comece" ? "comece" : "site",
    indicado_por: l.refCode ?? "",
  });
  const res = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`netlify-forms ${res.status}`);
}

/** Código de convite gerado no navegador (só visual; na Netlify não há contagem de indicações). */
export function makeLocalCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}
