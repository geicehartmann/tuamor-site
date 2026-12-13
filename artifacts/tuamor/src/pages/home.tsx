import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check, ShieldCheck, Clock, Heart, ArrowDown, Flame, ArrowLeftRight } from "lucide-react";
import { PILLARS } from "@/lib/brand";
import { LeadForm } from "@/components/lead-form";
import { Logo } from "@/components/wordmark";

const ease = [0.22, 1, 0.36, 1] as const;
const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;

const MINI_CONFETTI = [
  { x: -46, y: -28, c: "#F4C9BE" },
  { x: -20, y: -38, c: "#F2A65A" },
  { x: 6, y: -42, c: "#E8836B" },
  { x: 30, y: -34, c: "#B5332B" },
  { x: 50, y: -22, c: "#F2A65A" },
];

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
    <div className="relative mx-auto w-full max-w-[368px]">
      {/* Brilho quente atrás do card, como luz da janela ao entardecer */}
      <div
        className="flame-pulse absolute -inset-10 rounded-[3.5rem] blur-3xl transition-colors duration-700"
        style={{ background: `radial-gradient(circle, #F2A65A 0%, ${p.color} 70%, transparent 100%)` }}
      />
      <div className="relative rounded-[2.4rem] bg-[#3B2A22] p-3 warm-shadow-lg ring-1 ring-[#F2A65A]/20">
        <div className="rounded-[1.9rem] bg-[#F8F1E7] p-5 min-h-[520px] flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#B8673F]">
              Semana 3 · Dia {day + 1}
            </span>
            <Logo size="xs" showMascot={false} />
          </div>

          <div className="mt-6 flex gap-1.5" role="tablist">
            {PILLARS.map((x, i) => (
              <button
                key={x.l}
                onClick={() => setDay(i)}
                data-testid={`button-pillar-${x.l}`}
                className="heading-font flex-1 h-10 rounded-full font-bold text-sm transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: i === day ? x.color : i < day ? `${x.color}55` : "#EFE3D3",
                  color: i === day ? x.ink : i < day ? "#3B2A22" : "#3B2A2266",
                  boxShadow: i === day && i === 5 ? "0 8px 20px -4px rgba(181, 51, 43, 0.5)" : undefined,
                }}
              >
                {x.l}
              </button>
            ))}
          </div>

          <motion.div key={day} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease }} className="mt-7 flex-1">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              style={{ background: `${p.color}33`, color: day <= 1 ? "#8A462B" : p.color }}
            >
              <Flame className="w-3.5 h-3.5" strokeWidth={2.2} />
              Micro-ação de hoje · {p.name}
            </span>
            <p className="heading-font mt-4 text-[23px] leading-[1.22] font-semibold tracking-tight text-[#3B2A22]">
              {p.action}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#785E52] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#B8673F]" /> Cabe na rotina · feito com intenção
            </p>
          </motion.div>

          {!done ? (
            <button
              onClick={() => setDone(true)}
              data-testid="button-demo-done"
              className="h-12 rounded-full bg-[#B5332B] hover:bg-[#CA3B32] text-[#F8F1E7] font-bold active:scale-[0.98] transition-all shadow-[0_8px_20px_-6px_rgba(181,51,43,0.45)] hover:shadow-[0_12px_24px_-6px_rgba(242,166,90,0.45)]"
            >
              Fiz isso
            </button>
          ) : (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="relative">
              {reaction && (
                <div className="pointer-events-none absolute left-1/2 top-0">
                  {MINI_CONFETTI.map((c, idx) => (
                    <motion.span
                      key={`${reaction}-${idx}`}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                      animate={{ x: c.x, y: c.y, opacity: 0, scale: 1.1 }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute w-2 h-2 rounded-full"
                      style={{ background: c.c }}
                    />
                  ))}
                </div>
              )}
              <p className="heading-font text-sm font-semibold text-[#3B2A22] mb-2">Seu amor percebeu?</p>
              <div className="grid grid-cols-3 gap-2">
                {["Nem notou", "Sorriu", "Retribuiu"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setReaction(r)}
                    data-testid={`button-reaction-${r}`}
                    className="h-10 rounded-full text-xs font-bold border transition-all"
                    style={
                      reaction === r
                        ? { background: p.color, borderColor: p.color, color: p.ink }
                        : { borderColor: "#E3D1BE", color: "#3B2A22", background: "#FFFBF6" }
                    }
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs font-semibold text-[#B8673F] h-4">
                {reaction ? `Registrado. A letra ${p.l} acendeu.` : ""}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mascote João-de-Barro balançando suavemente com brilho de janela atrás */}
      <div className="hidden sm:block pointer-events-none select-none absolute -left-20 -bottom-10 w-44">
        <div className="flame-pulse absolute inset-4 rounded-full bg-[#F2A65A]/40 blur-2xl" />
        <img
          src={assetUrl("tuamor-mascot.png")}
          alt="Mascote João-de-Barro do Tuamor com sua casinha e chama acesa"
          className="mascot-sway relative w-full h-auto drop-shadow-[0_14px_24px_rgba(59,42,34,0.2)]"
          data-testid="img-mascot-hero"
        />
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
          <div className="w-full flex gap-1.5 items-end h-full">
            <motion.div
              className="flex-1 rounded-full bg-[#EFE3D3] origin-bottom"
              style={{ height: `${before[i] * 10}%` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: i * 0.04, duration: 0.4, ease }}
            />
            <motion.div
              className="flex-1 rounded-full origin-bottom"
              style={{ height: `${a * 10}%`, background: PILLARS[i + 1].color }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.08 + i * 0.04, duration: 0.45, ease }}
            />
          </div>
          <span className="text-[11px] font-bold text-[#785E52]">DOM {i + 1}</span>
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
    <div className="grain min-h-[100dvh] bg-[#F8F1E7] text-[#3B2A22] overflow-x-hidden">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#F8F1E7]/90 border-b border-[#EFE3D3]">
        <div className="max-w-6xl mx-auto px-5 h-18 flex items-center justify-between">
          <a href="#top" data-testid="link-logo"><Logo size="md" /></a>
          <nav className="flex items-center gap-6 text-sm font-semibold">
            <a href="#como" className="hidden sm:inline text-[#785E52] hover:text-[#3B2A22] transition-colors" data-testid="link-como">Como funciona</a>
            <a href="#preco" className="hidden sm:inline text-[#785E52] hover:text-[#3B2A22] transition-colors" data-testid="link-preco">Preço</a>
            <a href="#lista" className="h-10 px-5 rounded-full bg-[#B5332B] hover:bg-[#CA3B32] text-[#F8F1E7] font-bold inline-flex items-center transition-all shadow-[0_8px_20px_-6px_rgba(181,51,43,0.4)] hover:shadow-[0_10px_24px_-6px_rgba(242,166,90,0.45)]" data-testid="link-cta-header">Entrar na lista</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="pt-32 pb-28 md:pt-40 relative">
        <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[680px] h-[320px] rounded-full bg-[#F2A65A]/15 blur-3xl" />
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[1.1fr_1fr] gap-16 items-center relative">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 rounded-full bg-[#EFE3D3] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#B8673F]">
              <span className="w-2 h-2 rounded-full bg-[#B5332B] animate-pulse" /> Lista de espera aberta · Brasil
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease, delay: 0.1 }} className="heading-font mt-6 text-[44px] sm:text-6xl lg:text-[70px] leading-[1.02] font-bold tracking-[-0.02em] text-[#3B2A22]">
              Um gesto por dia.
              <br />
              <span className="text-[#B5332B]">Vocês vão perceber.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.25 }} className="mt-6 text-lg text-[#785E52] max-w-md leading-relaxed">
              Cuidar de uma relação exige constância, não perfeição. Uma micro-ação objetiva por dia para manter o vínculo vivo na rotina.
            </motion.p>
            <motion.div id="lista" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.35 }} className="mt-9 max-w-lg scroll-mt-28">
              <LeadForm source="hero" />
              <p className="mt-4 text-xs font-semibold text-[#785E52]">Comece grátis. Sem cartão para entrar na lista.</p>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.25 }} className="md:pl-8">
            <PhoneCard />
            <p className="mt-10 sm:mt-12 text-center text-xs font-semibold text-[#785E52] flex items-center justify-center gap-1.5">
              <ArrowDown className="w-3.5 h-3.5 text-[#B8673F]" /> Toque nas letras. A cada dia cumprido, o calor aumenta.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PILLAR STRIP */}
      <div className="bg-[#EFE3D3] border-y border-[#E3D1BE] text-[#3B2A22] overflow-hidden py-5">
        <div className="marquee flex gap-10 whitespace-nowrap w-max">
          {[...PILLARS, ...PILLARS, ...PILLARS, ...PILLARS].map((p, i) => (
            <span key={i} className="heading-font flex items-center gap-3 text-xl font-semibold tracking-tight">
              <span className="w-9 h-9 rounded-full grid place-items-center text-sm font-bold" style={{ background: p.color, color: p.ink }}>{p.l}</span>
              {p.name}
            </span>
          ))}
        </div>
      </div>

      {/* HOW */}
      <section id="como" className="py-28 scroll-mt-16 bg-[#F8F1E7]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <Reveal>
              <span className="inline-block rounded-full bg-[#EFE3D3] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#B8673F]">
                Como funciona
              </span>
              <h2 className="heading-font mt-4 text-4xl md:text-5xl font-bold tracking-[-0.02em] max-w-2xl text-[#3B2A22]">
                Construído no detalhe. <span className="text-[#B5332B]">Sem clichê.</span> Só o que sustenta a rotina.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="flex items-center gap-4 rounded-[24px] bg-[#EFE3D3]/80 border border-[#E3D1BE] px-5 py-4 max-w-sm warm-shadow">
              <img
                src={assetUrl("tuamor-mascot.png")}
                alt="João-de-Barro do Tuamor"
                className="mascot-sway w-20 h-auto object-contain shrink-0"
              />
              <p className="text-xs font-semibold leading-relaxed text-[#5C4133]">
                Assim como o João-de-Barro constrói a casa no cuidado diário, o Tuamor mantém a chama acesa um gesto por vez.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid md:grid-cols-4 gap-5">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} className="rounded-[24px] bg-[#FFFBF6] border border-[#E9DAC8] p-6 warm-shadow">
                <span
                  className="heading-font inline-flex w-9 h-9 rounded-full items-center justify-center text-xs font-bold"
                  style={{ background: PILLARS[i + 2].color, color: PILLARS[i + 2].ink }}
                >
                  {s.n}
                </span>
                <h3 className="heading-font mt-4 text-xl font-semibold text-[#3B2A22]">{s.t}</h3>
                <p className="mt-2 text-[15px] text-[#785E52] leading-relaxed">{s.d}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid md:grid-cols-5 gap-6">
            <Reveal className="md:col-span-3 rounded-[24px] bg-[#FFFBF6] border border-[#E9DAC8] p-7 md:p-9 warm-shadow">
              <div className="flex items-baseline justify-between">
                <h3 className="heading-font text-2xl font-semibold text-[#3B2A22]">Termômetro de domingo</h3>
                <span className="rounded-full bg-[#EFE3D3] px-3 py-1 text-xs font-bold text-[#B8673F]">nota 0–10</span>
              </div>
              <p className="mt-2 text-[#785E52] text-[15px]">Areia: antes. Cor quente: depois de agir. A diferença aparece sozinha.</p>
              <div className="mt-8"><Thermometer /></div>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-2 rounded-[24px] bg-[#3B2A22] text-[#F8F1E7] p-7 md:p-9 flex flex-col justify-between warm-shadow-lg">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2A65A]">Comparativo · 30 dias</p>
                <div className="mt-6 space-y-5">
                  {[["Conversas sem celular", 2, 11], ["Gestos percebidos", 4, 19], ["Domingos acima de 7", 0, 3]].map(([l, a, b], i) => (
                    <div key={l as string}>
                      <div className="flex justify-between text-sm font-semibold">
                        <span className="text-[#F8F1E7]/85">{l}</span>
                        <span>
                          <span className="text-[#F8F1E7]/45">{a} →</span>{" "}
                          <span style={{ color: PILLARS[i * 2].color }}>{b}</span>
                        </span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-[#F8F1E7]/12 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full origin-left"
                          style={{
                            background: "linear-gradient(90deg, #F4C9BE 0%, #E8836B 55%, #B5332B 100%)",
                            width: "100%",
                          }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: (b as number) / 20 }}
                          transition={{ duration: 0.7, ease, delay: 0.1 + i * 0.08 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-8 text-xs text-[#F8F1E7]/55">Exemplo ilustrativo de um casal no Dia 30.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="preco" className="bg-[#3B2A22] text-[#F8F1E7] py-28 scroll-mt-16 relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-2"
          style={{ background: "linear-gradient(90deg, #F4C9BE 0%, #E8836B 50%, #B5332B 100%)" }}
        />
        <div className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[480px] rounded-full bg-[#F2A65A]/12 blur-3xl" />

        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-center relative">
          <Reveal>
            <span className="inline-block rounded-full bg-[#F8F1E7]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#F2A65A]">
              Preço
            </span>
            <h2 className="heading-font mt-4 text-4xl md:text-[54px] leading-[1.06] font-bold tracking-[-0.02em]">
              Só pague se realmente <span className="text-[#F2A65A]">ver valor</span> no seu relacionamento.
            </h2>
            <div className="mt-10 flex items-end gap-3">
              <span className="heading-font text-7xl font-bold tracking-[-0.03em]" data-testid="text-price">R$ 9,90</span>
              <span className="pb-3 text-[#F8F1E7]/65 font-semibold">/mês</span>
            </div>
            <ul className="mt-8 space-y-3.5 text-[15px] text-[#F8F1E7]/85">
              {["Comece grátis — o Raio-X e a primeira semana são seus", "Pix ou cartão", "Cancele quando quiser, em dois toques", "Menos que um café por semana"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#F2A65A]/20 grid place-items-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#F2A65A]" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="relative rounded-[24px] bg-[#F8F1E7]/[0.07] border border-[#F8F1E7]/14 p-7 md:p-9 warm-shadow-lg">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="heading-font text-2xl font-semibold">Garanta seu lugar</h3>
                <p className="mt-1 text-[#F8F1E7]/70 text-[15px]">Os primeiros da lista entram antes e com o primeiro mês por nossa conta.</p>
              </div>
              <div className="relative hidden sm:block shrink-0">
                <div className="flame-pulse absolute inset-1 rounded-full bg-[#F2A65A]/35 blur-xl" />
                <img
                  src={assetUrl("tuamor-mascot.png")}
                  alt="João-de-Barro com a chama acesa"
                  className="mascot-sway relative w-24 h-auto object-contain"
                />
              </div>
            </div>
            <LeadForm source="pricing" dark />
          </Reveal>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-20 bg-[#EFE3D3]/60">
        <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-3 gap-6">
          {[
            [ShieldCheck, "Feito para funcionar", "Cada micro-ação é específica, prática e fácil de aplicar hoje."],
            [Clock, "Cabe na rotina real", "Pensado para a vida como ela é: trabalho, filhos, cansaço."],
            [Heart, "Seus dados são seus", "Nada é compartilhado com seu par sem você decidir."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <Reveal key={t as string} className="rounded-[24px] bg-[#F8F1E7] border border-[#E3D1BE] p-6 warm-shadow">
                <span className="w-10 h-10 rounded-full bg-[#EFE3D3] grid place-items-center text-[#B8673F]">
                  <I className="w-5 h-5" />
                </span>
                <h4 className="heading-font mt-4 text-lg font-semibold text-[#3B2A22]">{t as string}</h4>
                <p className="mt-1.5 text-sm text-[#785E52] leading-relaxed">{d as string}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#E3D1BE] bg-[#F8F1E7]">
        <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row gap-6 md:items-center justify-between text-sm text-[#785E52]">
          <div className="flex items-center gap-4">
            <Logo size="sm" />
            <span className="text-[#785E52]/80 font-semibold">tuamor.com.br</span>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed text-[#785E52]/80">
            Tuamor não substitui terapia. Em situação de violência, ligue <strong className="text-[#3B2A22]">180</strong> — gratuito e sigiloso.
          </p>
          <Link href="/demanda" className="text-xs font-semibold opacity-60 hover:opacity-100" data-testid="link-demanda">Fundadores</Link>
        </div>
      </footer>

      <Link
        href="/v1"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#3B2A22] hover:bg-[#4e382e] text-[#F8F1E7] px-4 py-2.5 text-xs font-bold warm-shadow-lg transition-all"
        data-testid="link-switch-v1"
      >
        <ArrowLeftRight className="w-3.5 h-3.5 text-[#F2A65A]" />
        Versão atual · Comparar com anterior
      </Link>
    </div>
  );
}
