import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { useGetReferral, getGetReferralQueryKey } from "@workspace/api-client-react";
import { neighborhoodUrl, readyHouses, referralLink, referralMessage } from "@/lib/referral";

const house = (n: number) => `${import.meta.env.BASE_URL}assets/game/casinha-dia-${n}.png`;

/** Casinha vazia: mesmo formato (telhado + corpo + porta), só contorno pontilhado e sem preenchimento. */
function EmptyHouse({ size, dark }: { size: string; dark: boolean }) {
  return (
    <svg viewBox="0 0 411 393" className={`${size} w-auto ${dark ? "text-[#e1d2c2]/75" : "text-[#6d5949]"}`} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 20" aria-hidden="true" data-testid="house-empty">
      <path d="M52 190 L205 62 L359 190" />
      <path d="M86 168 V338 H324 V168" />
      <path d="M170 338 V262 a35 35 0 0 1 70 0 V338" />
    </svg>
  );
}

export function Houses({ ready, dark = false, size = "h-20" }: { ready: number; dark?: boolean; size?: string }) {
  return (
    <div className="flex items-end justify-center gap-3 sm:gap-5" role="img" aria-label={`${ready} de 3 casinhas prontas`}>
      {[0, 1, 2].map((i) => (
        <div key={i} className={`grid place-items-end rounded-2xl px-2 pb-2 pt-3 transition-all duration-500 ${dark ? "bg-white/5" : "bg-[#f0dfc6]"}`}>
          {i < ready ? (
            <img src={house(7)} alt="" className={`${size} w-auto`} draggable={false} data-testid="house-ready" />
          ) : (
            <EmptyHouse size={size} dark={dark} />
          )}
        </div>
      ))}
    </div>
  );
}

/** Tela "Sua vizinhança". Usada na confirmação do cadastro e na página /vizinhanca/:codigo. */
export function Neighborhood({ code, dark = false, showLink = false }: { code: string; dark?: boolean; showLink?: boolean }) {
  const q = useGetReferral(code, { query: { queryKey: getGetReferralQueryKey(code), retry: false } });
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const d = q.data;
  const ready = d ? readyHouses(d.validReferrals, d.monthsEarned) : 0;
  const link = referralLink(code);
  const muted = dark ? "text-[#e1d2c2]/75" : "text-[#6d5949]";
  const btnBase = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]";

  const copy = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div data-testid="neighborhood">
      <p className={`mono text-[10px] uppercase tracking-[.18em] ${dark ? "text-[#e5a36d]" : "text-[#a94f34]"}`}>Sua vizinhança</p>
      {q.isError ? (
        <p className={`mt-3 text-sm ${muted}`} data-testid="text-neighborhood-error">Não encontramos essa vizinhança. Confira o link.</p>
      ) : (
        <>
          <div className="mt-4"><Houses ready={ready} dark={dark} /></div>
          <p className="serif mt-3 text-center text-3xl" data-testid="text-neighborhood-progress">{ready} de 3</p>
          <p className={`mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed ${muted}`}>A cada 3 casinhas novas perto da sua, você ganha 1 mês de Premium. Até 3 meses por ano.</p>
          <p className={`mt-4 text-center text-sm font-semibold ${dark ? "text-[#fff8ed]" : "text-[#382319]"}`} data-testid="text-months-earned">Meses ganhos: {d?.monthsEarned ?? 0} de 3</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a href={`https://wa.me/?text=${encodeURIComponent(referralMessage(link))}`} target="_blank" rel="noopener noreferrer" className={`${btnBase} bg-[#25a244] text-white hover:bg-[#1e8a39]`} data-testid="link-neighborhood-whatsapp"><MessageCircle className="h-4 w-4" aria-hidden="true" /> Chamar pelo WhatsApp</a>
            <button type="button" onClick={copy} className={`${btnBase} border ${dark ? "border-[#e99e52]/70 text-[#fff8ed] hover:bg-[#e99e52]/15" : "border-[#c9a98b] text-[#a34c34] hover:bg-[#eee2d2]"}`} data-testid="button-neighborhood-copy">{copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />} {copied ? "Link copiado" : "Copiar meu link"}</button>
          </div>
          <p className="min-h-4 text-center text-xs text-[#e0836a]" role="status">{copyError ? "Não deu para copiar. Selecione o link e copie." : ""}</p>
          {showLink && (
            <p className={`mt-1 break-all text-center text-xs ${muted}`}>
              Acompanhe sua vizinhança em <a href={neighborhoodUrl(code)} className="underline underline-offset-2" data-testid="link-neighborhood-page">{neighborhoodUrl(code)}</a>
            </p>
          )}
        </>
      )}
    </div>
  );
}
