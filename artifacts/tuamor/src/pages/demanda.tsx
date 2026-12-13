import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, RotateCw } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useGetLeadStats, getGetLeadStatsQueryKey, useListLeads, getListLeadsQueryKey } from "@workspace/api-client-react";
import { PILLARS } from "@/lib/brand";
import { Logo } from "@/components/wordmark";

const pct = (r: number) => `${(r <= 1 ? r * 100 : r).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

function Sk({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-[#EFE3D3] ${className}`} />;
}

function Err({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-[24px] border border-[#E3D1BE] bg-[#FFFBF6] p-8 text-center warm-shadow">
      <p className="heading-font font-semibold text-[#3B2A22]">Não conseguimos carregar os dados.</p>
      <button onClick={onRetry} className="mt-4 inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#B5332B] hover:bg-[#CA3B32] text-[#F8F1E7] text-sm font-bold transition-colors" data-testid="button-retry">
        <RotateCw className="w-4 h-4" /> Tentar de novo
      </button>
    </div>
  );
}

export default function Demanda() {
  const stats = useGetLeadStats({ query: { queryKey: getGetLeadStatsQueryKey() } });
  const leads = useListLeads({ query: { queryKey: getListLeadsQueryKey() } });
  const s = stats.data;
  const maxStage = Math.max(1, ...(s?.byStage.map((b) => b.count) ?? [1]));

  const kpis = s
    ? [
        { k: "Lista de espera", v: s.totalLeads.toLocaleString("pt-BR"), sub: "leads totais", c: PILLARS[2].color, id: "total" },
        { k: "Pagariam R$ 9,90", v: pct(s.willingToPayRate), sub: `${s.willingToPayCount} pessoas`, c: PILLARS[5].color, id: "wtp" },
        { k: "Últimos 7 dias", v: `+${s.last7DaysCount}`, sub: s.totalLeads ? `${pct(s.last7DaysCount / s.totalLeads)} do total` : "sem dados", c: "#F2A65A", id: "7d" },
      ]
    : [];

  return (
    <div className="grain min-h-[100dvh] bg-[#F8F1E7] text-[#3B2A22]">
      <header className="border-b border-[#EFE3D3] bg-[#F8F1E7]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="rounded-full bg-[#EFE3D3] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#B8673F]">
              demanda
            </span>
          </div>
          <Link href="/" className="text-sm font-semibold inline-flex items-center gap-1.5 text-[#785E52] hover:text-[#3B2A22]" data-testid="link-home">
            <ArrowLeft className="w-4 h-4" /> Ver site
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-12">
        <h1 className="heading-font text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#3B2A22]">
          Existe demanda? <span className="text-[#B5332B]">Os números dizem.</span>
        </h1>

        <section className="mt-10">
          {stats.isLoading ? (
            <div className="grid md:grid-cols-3 gap-5"><Sk className="h-36" /><Sk className="h-36" /><Sk className="h-36" /></div>
          ) : stats.isError || !s ? (
            <Err onRetry={() => stats.refetch()} />
          ) : (
            <div className="grid md:grid-cols-3 gap-5">
              {kpis.map((k, i) => (
                <motion.div key={k.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="relative rounded-[24px] bg-[#FFFBF6] border border-[#E3D1BE] p-6 overflow-hidden warm-shadow">
                  <span className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: k.c }} />
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#B8673F]">{k.k}</p>
                  <p className="heading-font mt-3 text-5xl font-bold tracking-[-0.02em]" data-testid={`text-kpi-${k.id}`}>{k.v}</p>
                  <p className="mt-1 text-sm text-[#785E52]">{k.sub}</p>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {s && (
          <section className="mt-6 rounded-[24px] bg-[#FFFBF6] border border-[#E3D1BE] p-6 warm-shadow">
            <h2 className="heading-font text-lg font-semibold">Por fase do relacionamento</h2>
            {s.byStage.length === 0 ? (
              <p className="mt-4 text-sm text-[#785E52]">Ainda sem respostas.</p>
            ) : (
              <div className="mt-5 space-y-3">
                {s.byStage.map((b, i) => (
                  <div key={b.stage} className="grid grid-cols-[150px_1fr_40px] items-center gap-4 text-sm" data-testid={`row-stage-${i}`}>
                    <span className="text-[#785E52] font-semibold truncate">{b.stage}</span>
                    <div className="h-3 rounded-full bg-[#EFE3D3] overflow-hidden">
                      <motion.div className="h-full rounded-full origin-left" style={{ background: PILLARS[Math.min(i + 1, 5)].color, width: `${(b.count / maxStage) * 100}%` }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: i * 0.05 }} />
                    </div>
                    <span className="font-bold text-right">{b.count}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="mt-6 rounded-[24px] bg-[#FFFBF6] border border-[#E3D1BE] overflow-hidden warm-shadow">
          <div className="px-6 py-4 border-b border-[#EFE3D3] flex justify-between items-center">
            <h2 className="heading-font text-lg font-semibold">Leads capturados</h2>
            <span className="rounded-full bg-[#EFE3D3] px-3 py-0.5 text-xs font-bold text-[#B8673F]">{leads.data?.length ?? 0}</span>
          </div>
          {leads.isLoading ? (
            <div className="p-6 space-y-3">{[0, 1, 2, 3].map((i) => <Sk key={i} className="h-10" />)}</div>
          ) : leads.isError ? (
            <div className="p-6"><Err onRetry={() => leads.refetch()} /></div>
          ) : !leads.data?.length ? (
            <div className="py-16 px-6 text-center" data-testid="status-empty">
              <img
                src={`${import.meta.env.BASE_URL}tuamor-mascot.png`}
                alt="Mascote João-de-Barro do Tuamor"
                className="mascot-sway w-32 h-auto mx-auto object-contain"
              />
              <p className="heading-font mt-4 text-lg font-semibold">Nenhum lead ainda.</p>
              <p className="mt-1 text-sm text-[#785E52]">Cada cadastro acende o painel.</p>
              <Link href="/" className="mt-5 inline-flex h-10 px-5 items-center rounded-full bg-[#B5332B] hover:bg-[#CA3B32] text-[#F8F1E7] text-sm font-bold transition-colors" data-testid="link-empty-home">Abrir a landing</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs font-bold uppercase tracking-wider text-[#B8673F]">
                  <tr>{["Nome", "E-mail", "WhatsApp", "Fase", "Paga", "Origem", "Quando"].map((h) => <th key={h} className="px-6 py-3">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {leads.data.map((l) => (
                    <tr key={l.id} className="border-t border-[#EFE3D3] hover:bg-[#F8F1E7]/70" data-testid={`row-lead-${l.id}`}>
                      <td className="px-6 py-3 font-bold whitespace-nowrap">{l.name}</td>
                      <td className="px-6 py-3 text-[#785E52]">{l.email}</td>
                      <td className="px-6 py-3 text-xs font-semibold">{l.whatsapp ?? "—"}</td>
                      <td className="px-6 py-3 whitespace-nowrap">{l.relationshipStage ?? "—"}</td>
                      <td className="px-6 py-3">
                        <span
                          className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold"
                          style={l.willingToPay ? { background: "#F4C9BE", color: "#B5332B" } : { background: "#EFE3D3", color: "#785E52" }}
                        >
                          {l.willingToPay ? "Sim" : "Não"}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-xs text-[#785E52]">{l.source ?? "—"}</td>
                      <td className="px-6 py-3 text-xs text-[#785E52] whitespace-nowrap">{format(new Date(l.createdAt), "dd MMM, HH:mm", { locale: ptBR })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
