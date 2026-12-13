import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateLead, getGetLeadStatsQueryKey, getListLeadsQueryKey } from "@workspace/api-client-react";
import type { LeadCreateResult } from "@workspace/api-client-react";
import { STAGES, PILLARS } from "@/lib/brand";

const CONFETTI = [
  { x: -72, y: -42, c: "#F4C9BE", r: -18 },
  { x: -34, y: -58, c: "#F2A65A", r: 22 },
  { x: 0, y: -64, c: "#E8836B", r: -12 },
  { x: 38, y: -54, c: "#B5332B", r: 26 },
  { x: 74, y: -36, c: "#F2A65A", r: -24 },
  { x: -54, y: -18, c: "#E8836B", r: 15 },
  { x: 56, y: -14, c: "#F4C9BE", r: -15 },
];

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

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (name.trim().length < 2) return setErr("Como podemos te chamar?");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Esse e-mail parece incompleto.");
    create.mutate(
      {
        data: {
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim() || undefined,
          relationshipStage: stage || undefined,
          willingToPay: pay,
          source,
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
    ? "bg-[#F8F1E7]/[0.08] border-[#F8F1E7]/20 text-[#F8F1E7] placeholder:text-[#F8F1E7]/50 focus:border-[#F2A65A]"
    : "bg-[#FFFBF6] border-[#E3D1BE] text-[#3B2A22] placeholder:text-[#785E52]/65 focus:border-[#B8673F]";
  const base = `w-full h-12 rounded-2xl border px-4 text-[15px] outline-none transition-colors ${field}`;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className={`relative overflow-hidden rounded-[24px] p-6 ${
              dark
                ? "bg-[#F8F1E7]/[0.08] border border-[#F8F1E7]/15"
                : "bg-[#FFFBF6] border border-[#E3D1BE] warm-shadow"
            }`}
            data-testid="status-lead-success"
          >
            {/* Confete discreto na comemoração */}
            <div className="pointer-events-none absolute left-1/2 top-12">
              {CONFETTI.map((p, i) => (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5, rotate: 0 }}
                  animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.15, rotate: p.r }}
                  transition={{ duration: 0.95, ease: "easeOut", delay: 0.05 + i * 0.03 }}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ background: p.c }}
                />
              ))}
            </div>

            <div className="flex gap-2 mb-5">
              {PILLARS.map((p, i) => (
                <motion.span
                  key={p.l}
                  initial={{ opacity: 0.15, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.09 }}
                  className="heading-font w-9 h-9 rounded-full grid place-items-center font-bold text-sm"
                  style={{ background: p.color, color: p.ink }}
                >
                  {p.l}
                </motion.span>
              ))}
            </div>
            <p className={`text-xs font-bold uppercase tracking-[0.14em] ${dark ? "text-[#F2A65A]" : "text-[#B8673F]"}`}>
              {result.alreadyRegistered ? "Você já estava na lista" : "Lugar garantido"}
            </p>
            <p className="heading-font mt-2 text-3xl font-semibold tracking-tight">
              Você é o nº <span data-testid="text-position">{result.position.toLocaleString("pt-BR")}</span>
            </p>
            <p className={`mt-2 text-[15px] ${dark ? "text-[#F8F1E7]/75" : "text-[#785E52]"}`}>
              {result.lead.name.split(" ")[0]}, avisamos em {result.lead.email} quando o seu Raio-X abrir.
            </p>
          </motion.div>
        ) : (
          <motion.form key="f" onSubmit={submit} exit={{ opacity: 0, y: -8 }} className="space-y-3" data-testid={`form-lead-${source}`}>
            <div className="grid sm:grid-cols-2 gap-3">
              <input className={base} placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} data-testid="input-name" />
              <input className={base} type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="input-email" />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input className={base} placeholder="WhatsApp (opcional)" value={whatsapp} maxLength={32} onChange={(e) => setWhatsapp(e.target.value)} data-testid="input-whatsapp" />
              <select className={`${base} appearance-none ${stage ? "" : dark ? "text-[#F8F1E7]/50" : "text-[#785E52]/65"}`} value={stage} onChange={(e) => setStage(e.target.value)} data-testid="select-stage">
                <option value="">Tempo de relação (opcional)</option>
                {STAGES.map((s) => (
                  <option key={s} value={s} className="text-[#3B2A22]">{s}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => setPay(!pay)}
              className="flex items-start gap-3 text-left w-full py-1.5 group"
              data-testid="toggle-willing-to-pay"
            >
              <span className={`mt-0.5 w-5 h-5 shrink-0 rounded-full border grid place-items-center transition-all ${pay ? "bg-[#B5332B] border-[#B5332B]" : dark ? "border-[#F8F1E7]/35" : "border-[#D98B6A]"}`}>
                {pay && <Check className="w-3 h-3 text-[#F8F1E7]" strokeWidth={3} />}
              </span>
              <span className={`text-sm ${dark ? "text-[#F8F1E7]/80" : "text-[#785E52]"}`}>
                Pagaria R$ 9,90/mês se o Tuamor fizer diferença de verdade na minha relação.
              </span>
            </button>
            <button
              type="submit"
              disabled={create.isPending}
              className="group w-full h-12 rounded-full bg-[#B5332B] hover:bg-[#CA3B32] text-[#F8F1E7] font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_10px_24px_-8px_rgba(181,51,43,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(242,166,90,0.5)] active:scale-[0.98] disabled:opacity-70"
              data-testid="button-submit-lead"
            >
              {create.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Entrar na lista <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></>}
            </button>
            {err && <p className="text-sm font-semibold text-[#B5332B]" data-testid="text-form-error">{err}</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
