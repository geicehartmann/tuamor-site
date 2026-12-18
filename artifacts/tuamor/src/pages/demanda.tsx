import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, RotateCw } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { setAuthTokenGetter, useGetLeadStats, getGetLeadStatsQueryKey, useListLeads, getListLeadsQueryKey } from "@workspace/api-client-react";
import { IS_NETLIFY } from "@/lib/deploy";
import { PILLARS } from "@/lib/brand";
import { Logo } from "@/components/wordmark";

const pct = (r: number) => `${(r <= 1 ? r * 100 : r).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

function Sk({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-muted ${className}`} />;
}

function Err({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-8 text-center">
      <p className="font-semibold">Não conseguimos carregar os dados.</p>
      <button onClick={onRetry} className="mt-4 inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#332017] text-[#FBF6EE] text-sm" data-testid="button-retry">
        <RotateCw className="w-4 h-4" /> Tentar de novo
      </button>
    </div>
  );
}

const SESSION_KEY = "tuamor:admin-password";
const getStoredPassword = () => sessionStorage.getItem(SESSION_KEY);
setAuthTokenGetter(getStoredPassword);

function useNoIndex() {
  useEffect(() => {
    const existing = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const meta = existing ?? document.createElement("meta");
    const previous = existing?.content ?? null;
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    if (!existing) document.head.appendChild(meta);
    const previousTitle = document.title;
    document.title = "Acesso dos fundadores | TuAmor";
    return () => {
      if (existing && previous !== null) existing.content = previous;
      else meta.remove();
      document.title = previousTitle;
    };
  }, []);
}

function AccessGate({ onEnter }: { onEnter: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return setError("Digite a senha.");
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/leads/stats`.replace("//", "/"), {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        sessionStorage.setItem(SESSION_KEY, password);
        onEnter();
      } else if (res.status === 429) {
        setError("Muitas tentativas. Tente de novo mais tarde.");
      } else {
        setError("Senha incorreta.");
      }
    } catch {
      setError("Não foi possível verificar agora. Tente de novo.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grain grid min-h-[100dvh] place-items-center bg-background px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 text-center" data-testid="form-admin-access">
        <div className="flex justify-center"><Logo size="md" /></div>
        <label htmlFor="admin-password" className="mt-8 block text-left text-sm font-medium">Senha dos fundadores</label>
        <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-[15px] outline-none focus:border-[#332017]" data-testid="input-admin-password" />
        {error && <p role="alert" className="mt-3 text-left text-sm text-[#b8432b]" data-testid="text-admin-error">{error}</p>}
        <button type="submit" disabled={busy} className="mt-5 h-12 w-full rounded-xl bg-[#332017] text-sm font-semibold text-[#FBF6EE] disabled:opacity-60" data-testid="button-admin-enter">{busy ? "Entrando..." : "Entrar"}</button>
      </form>
    </div>
  );
}

function NetlifyNotice() {
  return (
    <div className="grain grid min-h-[100dvh] place-items-center bg-background px-5">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 text-center">
        <div className="flex justify-center"><Logo size="md" /></div>
        <p className="mt-8 font-semibold">Painel dos fundadores</p>
        <p className="mt-3 text-sm text-muted-foreground">Nesta versão do site, as inscrições ficam no painel da Netlify, em Forms, formulário "lista-de-espera".</p>
      </div>
    </div>
  );
}

export default function Demanda() {
  useNoIndex();
  if (IS_NETLIFY) return <NetlifyNotice />;
  const [authed, setAuthed] = useState(() => !!getStoredPassword());
  if (!authed) return <AccessGate onEnter={() => setAuthed(true)} />;
  return <DemandaPanel onLogout={() => { sessionStorage.removeItem(SESSION_KEY); setAuthed(false); }} />;
}

function DemandaPanel({ onLogout }: { onLogout: () => void }) {
  const stats = useGetLeadStats({ query: { queryKey: getGetLeadStatsQueryKey() } });
  const leads = useListLeads({ query: { queryKey: getListLeadsQueryKey() } });
  const s = stats.data;
  const unauthorized = [stats.error, leads.error].some((e) => (e as { status?: number } | null)?.status === 401);
  useEffect(() => { if (unauthorized) onLogout(); }, [unauthorized]);
  const maxStage = Math.max(1, ...(s?.byStage.map((b) => b.count) ?? [1]));

  const kpis = s
    ? [
        { k: "Lista de espera", v: s.totalLeads.toLocaleString("pt-BR"), sub: "leads totais", c: PILLARS[0].color, id: "total" },
        { k: "Pagariam R$ 9,90", v: pct(s.willingToPayRate), sub: `${s.willingToPayCount} pessoas`, c: PILLARS[2].color, id: "wtp" },
        { k: "Indicações", v: s.totalReferrals.toLocaleString("pt-BR"), sub: "entraram por link de amigo", c: PILLARS[4].color, id: "referrals" },
        { k: "Últimos 7 dias", v: `+${s.last7DaysCount}`, sub: s.totalLeads ? `${pct(s.last7DaysCount / s.totalLeads)} do total` : "sem dados", c: PILLARS[3].color, id: "7d" },
      ]
    : [];

  return (
    <div className="grain min-h-[100dvh] bg-background">
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="mono text-xs text-muted-foreground uppercase tracking-widest">/ demanda</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="text-sm inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground" data-testid="link-home">
              <ArrowLeft className="w-4 h-4" /> Ver site
            </Link>
            <button type="button" onClick={onLogout} className="text-sm text-muted-foreground hover:text-foreground" data-testid="button-admin-logout">Sair</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.04em]">
          Existe demanda? <span className="serif italic font-normal text-muted-foreground">Os números dizem.</span>
        </h1>

        <section className="mt-10">
          {stats.isLoading ? (
            <div className="grid md:grid-cols-3 gap-4"><Sk className="h-36" /><Sk className="h-36" /><Sk className="h-36" /></div>
          ) : stats.isError || !s ? (
            <Err onRetry={() => stats.refetch()} />
          ) : (
            <div className="grid md:grid-cols-4 gap-4">
              {kpis.map((k, i) => (
                <motion.div key={k.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="relative rounded-2xl bg-card border border-border p-6 overflow-hidden">
                  <span className="absolute left-0 top-0 bottom-0 w-1" style={{ background: k.c }} />
                  <p className="mono text-[11px] uppercase tracking-widest text-muted-foreground">{k.k}</p>
                  <p className="mt-3 text-5xl font-bold tracking-[-0.04em]" data-testid={`text-kpi-${k.id}`}>{k.v}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{k.sub}</p>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {s && (
          <section className="mt-6 rounded-2xl bg-card border border-border p-6">
            <h2 className="font-semibold">Por fase do relacionamento</h2>
            {s.byStage.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">Ainda sem respostas.</p>
            ) : (
              <div className="mt-5 space-y-3">
                {s.byStage.map((b, i) => (
                  <div key={b.stage} className="grid grid-cols-[140px_1fr_40px] items-center gap-4 text-sm" data-testid={`row-stage-${i}`}>
                    <span className="text-muted-foreground truncate">{b.stage}</span>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <motion.div className="h-full rounded-full origin-left" style={{ background: PILLARS[i % 6].color, width: `${(b.count / maxStage) * 100}%` }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: i * 0.05 }} />
                    </div>
                    <span className="mono text-right">{b.count}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="mt-6 rounded-2xl bg-card border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border flex justify-between items-center">
            <h2 className="font-semibold">Leads capturados</h2>
            <span className="mono text-xs text-muted-foreground">{leads.data?.length ?? 0}</span>
          </div>
          {leads.isLoading ? (
            <div className="p-6 space-y-3">{[0, 1, 2, 3].map((i) => <Sk key={i} className="h-10" />)}</div>
          ) : leads.isError ? (
            <div className="p-6"><Err onRetry={() => leads.refetch()} /></div>
          ) : !leads.data?.length ? (
            <div className="py-16 px-6 text-center" data-testid="status-empty">
              <img
                src={`${import.meta.env.BASE_URL}tuamor-mascot.png`}
                alt="Mascote João-de-Barro do TuAmor"
                className="w-32 h-auto mx-auto object-contain"
              />
              <p className="mt-4 font-semibold">Nenhum lead ainda.</p>
              <p className="mt-1 text-sm text-muted-foreground">Cada cadastro acende o painel.</p>
              <Link href="/" className="mt-5 inline-flex h-10 px-4 items-center rounded-xl bg-[#332017] text-[#FBF6EE] text-sm" data-testid="link-empty-home">Abrir a landing</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  <tr>{["Nome", "E-mail", "WhatsApp", "Fase", "Paga", "Origem", "Quando"].map((h) => <th key={h} className="px-6 py-3 font-normal">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {leads.data.map((l) => (
                    <tr key={l.id} className="border-t border-border hover:bg-muted/50" data-testid={`row-lead-${l.id}`}>
                      <td className="px-6 py-3 font-medium whitespace-nowrap">{l.name}</td>
                      <td className="px-6 py-3 text-muted-foreground">{l.email}</td>
                      <td className="px-6 py-3 mono text-xs">{l.whatsapp ?? "—"}</td>
                      <td className="px-6 py-3 whitespace-nowrap">{l.relationshipStage ?? "—"}</td>
                      <td className="px-6 py-3">
                        <span className="inline-flex px-2 py-0.5 rounded-md text-xs font-medium" style={l.willingToPay ? { background: "#3A7D6B1F", color: "#2D6354" } : { background: "hsl(34 24% 92%)", color: "#6b6877" }}>
                          {l.willingToPay ? "Sim" : "Não"}
                        </span>
                      </td>
                      <td className="px-6 py-3 mono text-xs text-muted-foreground">{l.source ?? "—"}</td>
                      <td className="px-6 py-3 mono text-xs text-muted-foreground whitespace-nowrap">{format(new Date(l.createdAt), "dd MMM, HH:mm", { locale: ptBR })}</td>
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
