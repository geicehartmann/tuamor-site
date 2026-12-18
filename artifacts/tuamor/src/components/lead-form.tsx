import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateLead, getGetLeadStatsQueryKey, getListLeadsQueryKey } from "@workspace/api-client-react";
import type { LeadCreateResult } from "@workspace/api-client-react";
import { STAGES, PILLARS } from "@/lib/brand";
import { Neighborhood } from "@/components/neighborhood";
import { getRefCode } from "@/lib/referral";
import { IS_NETLIFY, submitToNetlifyForms } from "@/lib/deploy";
import { useGetReferral, getGetReferralQueryKey } from "@workspace/api-client-react";

export function LeadForm({ source, dark = false }: { source: string; dark?: boolean }) {
  const qc = useQueryClient();
  const create = useCreateLead();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [stage, setStage] = useState("");
  const [pay, setPay] = useState(true);
  const [err, setErr] = useState("");
  const [result, setResult] = useState<LeadCreateResult | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [sending, setSending] = useState(false);
  const [refCode] = useState(() => getRefCode());
  const inviter = useGetReferral(refCode ?? "", { query: { queryKey: getGetReferralQueryKey(refCode ?? ""), enabled: !!refCode && !IS_NETLIFY, retry: false } });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (name.trim().length < 2) return setErr("Como podemos te chamar?");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Esse e-mail parece incompleto.");
    if (IS_NETLIFY) {
      setSending(true);
      submitToNetlifyForms({ name: name.trim(), email: email.trim(), whatsapp: whatsapp.trim(), stage, pay, source, refCode, honeypot })
        .then(() => setResult({
          lead: { name: name.trim(), email: email.trim(), referredBy: refCode ?? undefined } as LeadCreateResult["lead"],
          alreadyRegistered: false, position: 0, referralCode: "", trialDays: refCode ? 14 : 7,
        }))
        .catch(() => setErr("Algo falhou do nosso lado. Tente de novo."))
        .finally(() => setSending(false));
      return;
    }
    create.mutate(
      {
        data: {
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim() || undefined,
          relationshipStage: stage || undefined,
          willingToPay: pay,
          source,
          referralCode: refCode ?? undefined,
        },
      },
      {
        onSuccess: (r) => {
          setResult(r);
          qc.invalidateQueries({ queryKey: getGetLeadStatsQueryKey() });
          qc.invalidateQueries({ queryKey: getListLeadsQueryKey() });
        },
        onError: () => setErr("Algo falhou do nosso lado. Tente de novo."),
      },
    );
  };

  const field = dark
    ? "bg-white/[0.06] border-[#F6E9D7]/15 text-[#FBF6EE] placeholder:text-[#F6E9D7]/40 focus:border-[#E99E52]"
    : "bg-card border-border text-foreground placeholder:text-muted-foreground/60 focus:border-[#332017]";
  const base = `w-full h-12 rounded-xl border px-4 text-[15px] outline-none transition-colors ${field}`;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className={`rounded-2xl p-6 ${dark ? "bg-white/5 border border-white/10" : "bg-card border border-border"}`}
            data-testid="status-lead-success"
          >
            <div className="flex gap-1.5 mb-5">
              {PILLARS.map((p, i) => (
                <motion.span
                  key={p.l}
                  initial={{ opacity: 0.15, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="w-8 h-8 rounded-lg grid place-items-center font-bold text-sm"
                  style={{ background: p.color, color: p.ink }}
                >
                  {p.l}
                </motion.span>
              ))}
            </div>
            <p className={`mono text-xs uppercase tracking-widest ${dark ? "text-white/50" : "text-muted-foreground"}`}>
              {result.alreadyRegistered ? "Você já estava na lista" : "Lugar garantido"}
            </p>
            {!IS_NETLIFY && (
              <p className="mt-2 text-3xl font-bold tracking-tight">
                Você é o nº <span data-testid="text-position">{result.position.toLocaleString("pt-BR")}</span>
              </p>
            )}
            <p className={`mt-2 text-[15px] ${dark ? "text-white/65" : "text-muted-foreground"}`}>
              {result.lead.name.split(" ")[0]}, avisamos em {result.lead.email} quando o seu Raio-X abrir.
            </p>
            {result.lead.referredBy && <p className={`mt-3 text-sm font-semibold ${dark ? "text-[#e99e52]" : "text-[#a94f34]"}`} data-testid="text-trial-14">Você entrou por uma indicação e ganhou 14 dias de Premium grátis no lançamento.</p>}
            {!IS_NETLIFY && <div className={`mt-6 border-t pt-6 ${dark ? "border-white/10" : "border-border"}`}><Neighborhood code={result.referralCode} dark={dark} showLink /></div>}
          </motion.div>
        ) : (
          <motion.form key="f" onSubmit={submit} exit={{ opacity: 0, y: -8 }} className="space-y-3" data-testid={`form-lead-${source}`}>
            {inviter.data && (
              <p className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${dark ? "bg-[#e99e52]/15 text-[#fff8ed]" : "bg-[#fbe3d0] text-[#6d3a26]"}`} data-testid="text-invited-by">
                <strong>{inviter.data.firstName} te convidou.</strong> Entrando pela indicação, você ganha 14 dias de Premium grátis no lançamento.
              </p>
            )}
            <div className="grid sm:grid-cols-2 gap-3">
              <input className={base} placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} data-testid="input-name" />
              <input className={base} type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="input-email" />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input className={base} placeholder="WhatsApp (opcional)" value={whatsapp} maxLength={32} onChange={(e) => setWhatsapp(e.target.value)} data-testid="input-whatsapp" />
              <select className={`${base} appearance-none ${stage ? "" : dark ? "text-white/35" : "text-muted-foreground/60"}`} value={stage} onChange={(e) => setStage(e.target.value)} data-testid="select-stage">
                <option value="">Tempo de relação (opcional)</option>
                {STAGES.map((s) => (
                  <option key={s} value={s} className="text-[#332017]">{s}</option>
                ))}
              </select>
            </div>
            {IS_NETLIFY && (
              <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                <label>Não preencha este campo <input name="bot-field" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
              </div>
            )}
            <button
              type="button"
              onClick={() => setPay(!pay)}
              className="flex items-start gap-3 text-left w-full py-1 group"
              data-testid="toggle-willing-to-pay"
            >
              <span className={`mt-0.5 w-5 h-5 shrink-0 rounded-md border grid place-items-center transition-all ${pay ? "bg-[#D81E28] border-[#D81E28]" : dark ? "border-[#F6E9D7]/30" : "border-input"}`}>
                {pay && <Check className="w-3.5 h-3.5 text-[#FFFBF4]" strokeWidth={3} />}
              </span>
              <span className={`text-sm ${dark ? "text-[#F6E9D7]/75" : "text-muted-foreground"}`}>
                Pagaria R$ 9,90/mês se o TuAmor fizer diferença de verdade na minha relação.
              </span>
            </button>
            <button
              type="submit"
              disabled={create.isPending || sending}
              className={`group w-full h-12 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70 ${dark ? "bg-[#D81E28] hover:bg-[#c01821] text-[#FFFBF4] shadow-[0_8px_24px_-6px_rgba(216,30,40,0.55)]" : "bg-[#332017] hover:bg-[#472d21] text-[#FBF6EE]"}`}
              data-testid="button-submit-lead"
            >
              {create.isPending || sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Entrar na lista <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></>}
            </button>
            {err && <p className="text-sm text-[#D81E28]" data-testid="text-form-error">{err}</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
