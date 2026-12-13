import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check, ShieldCheck, Clock, Heart, ArrowDown } from "lucide-react";
import { PILLARS } from "@/lib/brand";
import { LeadForm } from "@/components/lead-form";
import { Logo, Wordmark } from "@/components/wordmark";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PhoneCard() {
  const [day, setDay] = useState(2);
  const [done, setDone] = useState(false);
  const [reaction, setReaction] = useState<string | null>(null);
  const p = PILLARS[day];

  useEffect(() => {
    setDone(false);
    setReaction(null);
  }, [day]);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div
        className="absolute -inset-8 rounded-[3rem] blur-3xl transition-all duration-700"
        style={{ background: p.color, opacity: 0.18 + day * 0.045 }}
      />
      <div className="relative rounded-[2.2rem] bg-[#191512] p-3 shadow-[0_40px_80px_-30px_rgba(25,21,18,.55)] ring-1 ring-white/10">
        <div className="rounded-[1.7rem] bg-[#FBF8F3] p-5 min-h-[520px] flex flex-col">
          <div className="flex items-center justify-between">
            <span className="mono text-[11px] text-muted-foreground">SEMANA 3 · DIA {day + 1}</span>
            <Wordmark lit={day + (done ? 1 : 0)} className="text-sm text-[#191512]/20" />
          </div>
          <div className="mt-6 flex gap-1.5" role="tablist">
            {PILLARS.map((x, i) => (
              <button
                key={x.l}
                onClick={() => setDay(i)}
                data-testid={`button-pillar-${x.l}`}
                className="flex-1 h-10 rounded-lg font-bold text-sm transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: i === day ? x.color : i < day ? `${x.color}28` : "hsl(34 24% 92%)",
                  color: i === day ? x.ink : i < day ? (i <= 1 ? "#8A6512" : x.color) : "#19151255",
                  boxShadow: i === day && i === 5 ? "0 6px 20px -4px rgba(214, 16, 30, 0.55)" : undefined,
                }}
              >
                {x.l}
              </button>
            ))}
          </div>
          <motion.div key={day} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }} className="mt-7 flex-1">
            <p className="mono text-[11px] uppercase tracking-widest font-medium" style={{ color: day === 0 ? "#A87B16" : p.color }}>
              Micro-ação de hoje · {p.name}
            </p>
            <p className="mt-3 text-[22px] leading-[1.2] font-semibold tracking-tight text-[#191512]">{p.action}</p>
            <p className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> 2 min · direto ao ponto
            </p>
          </motion.div>
          {!done ? (
            <button
              onClick={() => setDone(true)}
              data-testid="button-demo-done"
              className="h-12 rounded-xl bg-[#191512] hover:bg-[#2a241f] text-[#FBF8F3] font-semibold active:scale-[0.98] transition-all"
            >
              Fiz isso
            </button>
          ) : (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-sm font-semibold text-[#191512] mb-2">Seu amor percebeu?</p>
              <div className="grid grid-cols-3 gap-2">
                {["Nem notou", "Sorriu", "Retribuiu"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setReaction(r)}
                    data-testid={`button-reaction-${r}`}
                    className="h-11 rounded-xl text-sm border transition-all"
                    style={reaction === r ? { background: p.color, borderColor: p.color, color: p.ink, fontWeight: 600 } : { borderColor: "hsl(34 18% 86%)" }}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground h-4">{reaction ? `Registrado. A letra ${p.l} acendeu.` : ""}</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function Thermometer() {
  const before = [3.1, 2.8, 3.4, 3.0, 3.6];
  const after = [5.9, 6.4, 6.1, 7.2, 7.8];
  return (
    <div className="grid grid-cols-5 gap-3 items-end h-40">
      {after.map((a, i) => (
        <div key={i} className="flex flex-col items-center gap-2 h-full justify-end">
          <div className="w-full flex gap-1 items-end h-full">
            <motion.div className="flex-1 rounded-md bg-[#191512]/10 origin-bottom" style={{ height: `${before[i] * 10}%` }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.04, duration: 0.4, ease }} />
            <motion.div className="flex-1 rounded-md origin-bottom" style={{ height: `${a * 10}%`, background: PILLARS[i + 1].color }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.08 + i * 0.04, duration: 0.45, ease }} />
          </div>
          <span className="mono text-[10px] text-muted-foreground">DOM {i + 1}</span>
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  { n: "00", t: "Raio-X em 2 minutos", d: "12 perguntas diretas. No mesmo dia, sua primeira ação." },
  { n: "01", t: "Um gesto por dia", d: "Concreto, pequeno e fácil de encaixar na rotina. Nada de textão." },
  { n: "02", t: "Seu amor percebeu?", d: "Um toque para registrar a reação. Domingo, o termômetro." },
  { n: "03", t: "30 dias depois", d: "O antes e o depois, lado a lado. Com números, não impressões." },
];

export default function Home() {
  return (
    <div className="grain min-h-[100dvh] bg-background text-foreground overflow-x-hidden">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top" data-testid="link-logo"><Logo size="md" /></a>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/logos" className="text-[#D6101E] font-medium hover:underline" data-testid="link-logos">Ver 5 opções de logo</Link>
            <a href="#como" className="hidden sm:inline text-muted-foreground hover:text-foreground transition-colors" data-testid="link-como">Como funciona</a>
            <a href="#preco" className="hidden sm:inline text-muted-foreground hover:text-foreground transition-colors" data-testid="link-preco">Preço</a>
            <a href="#lista" className="h-9 px-4 rounded-full bg-[#191512] hover:bg-[#2a241f] text-[#FBF8F3] font-medium inline-flex items-center transition-colors" data-testid="link-cta-header">Entrar na lista</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="pt-32 pb-24 md:pt-40">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[1.1fr_1fr] gap-16 items-center">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="mono text-xs uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6101E] animate-pulse" /> Lista de espera aberta · Brasil
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 }} className="mt-6 text-[44px] sm:text-6xl lg:text-[76px] leading-[0.95] font-bold tracking-[-0.045em]">
              Um gesto por dia.
              <br />
              <span className="serif italic font-normal tracking-[-0.02em] text-[#D6101E]">Vocês vão perceber.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.25 }} className="mt-6 text-lg text-muted-foreground max-w-md">
              Tuamor entrega uma micro-ação prática por dia para o seu relacionamento. Dois minutos. Direto ao ponto.
            </motion.p>
            <motion.div id="lista" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.4 }} className="mt-9 max-w-lg scroll-mt-28">
              <LeadForm source="hero" />
              <p className="mt-4 text-xs text-muted-foreground">Comece grátis. Sem cartão para entrar na lista.</p>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 40, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.1, ease, delay: 0.3 }}>
            <PhoneCard />
            <p className="mt-6 text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
              <ArrowDown className="w-3 h-3" /> Toque nas letras. É assim por dentro.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PILLAR STRIP */}
      <div className="border-y border-border bg-[#191512] text-[#FBF8F3] overflow-hidden py-5">
        <div className="marquee flex gap-12 whitespace-nowrap w-max">
          {[...PILLARS, ...PILLARS, ...PILLARS, ...PILLARS].map((p, i) => (
            <span key={i} className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
              <span className="w-8 h-8 rounded-lg grid place-items-center text-sm font-bold" style={{ background: p.color, color: p.ink }}>{p.l}</span>
              {p.name}
            </span>
          ))}
        </div>
      </div>

      {/* HOW */}
      <section id="como" className="py-28 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <p className="mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Como funciona</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-[-0.04em] max-w-2xl">
              Sem textão. <span className="serif italic font-normal">Sem clichê.</span> Só o que funciona no dia a dia.
            </h2>
          </Reveal>
          <div className="mt-16 grid md:grid-cols-4 border-t border-border">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} className="pt-6 pr-6 pb-8 md:border-r border-border last:border-r-0 border-b md:border-b-0">
                <span className="mono text-xs font-medium" style={{ color: PILLARS[i + 2].color }}>{s.n}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-[15px] text-muted-foreground">{s.d}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid md:grid-cols-5 gap-5">
            <Reveal className="md:col-span-3 rounded-3xl bg-card border border-border p-7 md:p-9">
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-semibold tracking-tight">Termômetro de domingo</h3>
                <span className="mono text-xs text-muted-foreground">nota 0–10</span>
              </div>
              <p className="mt-2 text-muted-foreground text-[15px]">Cinza: antes. Cor: depois de agir. A diferença aparece sozinha.</p>
              <div className="mt-8"><Thermometer /></div>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-2 rounded-3xl bg-[#191512] text-[#FBF8F3] p-7 md:p-9 flex flex-col justify-between">
              <div>
                <p className="mono text-xs uppercase tracking-widest text-white/50">Comparativo · 30 dias</p>
                <div className="mt-6 space-y-5">
                  {[["Conversas sem celular", 2, 11], ["Gestos percebidos", 4, 19], ["Domingos acima de 7", 0, 3]].map(([l, a, b], i) => (
                    <div key={l as string}>
                      <div className="flex justify-between text-sm"><span className="text-white/70">{l}</span><span className="mono"><span className="text-white/40">{a} →</span> <span style={{ color: PILLARS[i + 2].color }}>{b}</span></span></div>
                      <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div className="h-full rounded-full origin-left" style={{ background: PILLARS[i + 2].color, width: "100%" }} initial={{ scaleX: 0 }} animate={{ scaleX: (b as number) / 20 }} transition={{ duration: 1, ease, delay: 0.2 + i * 0.1 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-8 text-sm text-white/50">Exemplo ilustrativo de um casal no Dia 30.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="preco" className="bg-[#191512] text-[#FBF8F3] py-28 scroll-mt-16 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1 flex">{PILLARS.map((p) => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-start">
          <Reveal>
            <p className="mono text-xs uppercase tracking-[0.2em] text-white/50">Preço</p>
            <h2 className="mt-4 text-4xl md:text-[56px] leading-[1] font-bold tracking-[-0.04em]">
              Só pague se realmente <span className="serif italic font-normal text-[#FF3B44]">ver valor</span> no seu relacionamento.
            </h2>
            <div className="mt-10 flex items-end gap-3">
              <span className="text-7xl font-bold tracking-[-0.05em]" data-testid="text-price">R$ 9,90</span>
              <span className="pb-3 text-white/60">/mês</span>
            </div>
            <ul className="mt-8 space-y-3 text-[15px] text-white/80">
              {["Comece grátis — o Raio-X e a primeira semana são seus", "Pix ou cartão", "Cancele quando quiser, em dois toques", "Menos que um café por semana"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="w-5 h-5 text-[#EB9640] shrink-0" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="rounded-3xl bg-white/[0.04] border border-white/10 p-7 md:p-9">
            <h3 className="text-2xl font-semibold tracking-tight">Garanta seu lugar</h3>
            <p className="mt-1 mb-6 text-white/55 text-[15px]">Os primeiros da lista entram antes e com o primeiro mês por nossa conta.</p>
            <LeadForm source="pricing" dark />
          </Reveal>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-3 gap-8">
          {[
            [ShieldCheck, "Feito para funcionar", "Cada micro-ação é específica, prática e fácil de aplicar hoje."],
            [Clock, "Dois minutos por dia", "Pensado para a vida real: trabalho, filhos, cansaço."],
            [Heart, "Seus dados são seus", "Nada é compartilhado com seu par sem você decidir."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <Reveal key={t as string}>
                <I className="w-5 h-5" />
                <h4 className="mt-3 font-semibold">{t as string}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{d as string}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row gap-6 md:items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <Logo size="sm" />
            <span className="text-muted-foreground/70">tuamor.com.br</span>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed text-muted-foreground/75">
            Tuamor não substitui terapia. Em situação de violência, ligue <strong className="text-foreground/80">180</strong> — gratuito e sigiloso.
          </p>
          <Link href="/demanda" className="text-xs opacity-50 hover:opacity-100" data-testid="link-demanda">Fundadores</Link>
        </div>
      </footer>
    </div>
  );
}
