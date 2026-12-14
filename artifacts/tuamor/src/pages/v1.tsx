import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check, ShieldCheck, Clock, Heart, ArrowDown, ArrowLeftRight } from "lucide-react";
import { LeadForm } from "@/components/lead-form";

const ease = [0.22, 1, 0.36, 1] as const;
const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;

const V1_PILLARS = [
  { l: "T", name: "Tempo", color: "#F3C969", ink: "#332017", action: "Desligue o celular por 15 minutos e só converse. Sem pauta." },
  { l: "U", name: "União", color: "#E99E52", ink: "#332017", action: "Escolham juntos uma decisão pequena da semana: o jantar de sexta." },
  { l: "A", name: "Atenção", color: "#DC7844", ink: "#FFFBF4", action: "Pergunte: \"o que foi a melhor parte do seu dia?\" e escute até o fim." },
  { l: "M", name: "Memória", color: "#D45534", ink: "#FFFBF4", action: "Mande uma foto antiga de vocês com uma linha sobre aquele dia." },
  { l: "O", name: "Olhar", color: "#D62E2B", ink: "#FFFBF4", action: "Diga uma coisa específica que você admira nele(a) hoje. Específica." },
  { l: "R", name: "Recomeço", color: "#D81E28", ink: "#FFFBF4", action: "Retome aquela conversa que ficou pela metade. Com calma." },
] as const;

const STEPS = [
  { n: "00", t: "Raio-X em 2 minutos", d: "12 perguntas diretas. No mesmo dia, sua primeira ação." },
  { n: "01", t: "Um gesto por dia", d: "Concreto, pequeno e fácil de encaixar na rotina. Nada de textão." },
  { n: "02", t: "Seu amor percebeu?", d: "Um toque para registrar a reação. Domingo, o termômetro." },
  { n: "03", t: "30 dias depois", d: "O antes e o depois, lado a lado. Com números, não impressões." },
];

function V1Logo({ size = "md", showMascot = true }: { size?: "xs" | "sm" | "md"; showMascot?: boolean }) {
  const textSize = size === "xs" ? "text-[14px]" : size === "sm" ? "text-[17px]" : "text-[21px]";
  const mascotSize = size === "xs" ? "h-6" : size === "sm" ? "h-8" : "h-10";
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {showMascot && <img src={assetUrl("tuamor-mascot.png")} alt="" aria-hidden="true" className={`${mascotSize} w-auto object-contain shrink-0`} />}
      <span className={`${textSize} tracking-[0.01em] leading-none inline-flex items-baseline font-black`} style={{ fontFamily: "'Nunito', sans-serif" }}>
        <span className="text-[#D18156]">TU</span>
        <span className="text-[#D81E28]">AMOR</span>
      </span>
    </span>
  );
}

function PhoneCard() {
  const [day, setDay] = useState(2);
  const [done, setDone] = useState(false);
  const [reaction, setReaction] = useState<string | null>(null);
  const p = V1_PILLARS[day];

  useEffect(() => {
    setDone(false);
    setReaction(null);
  }, [day]);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="absolute -inset-8 rounded-[3rem] blur-3xl transition-all duration-700" style={{ background: p.color, opacity: 0.2 + day * 0.045 }} />
      <div className="relative rounded-[2.2rem] bg-[#332017] p-3 shadow-[0_40px_80px_-30px_rgba(51,32,23,.5)] ring-1 ring-[#F4E1C1]/15">
        <div className="rounded-[1.7rem] bg-[#FBF6EE] p-5 min-h-[520px] flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#7B5D4D]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>SEMANA 3 · DIA {day + 1}</span>
            <V1Logo size="xs" showMascot={false} />
          </div>
          <div className="mt-6 flex gap-1.5" role="tablist">
            {V1_PILLARS.map((x, i) => (
              <button
                key={x.l}
                onClick={() => setDay(i)}
                className="flex-1 h-10 rounded-lg font-bold text-sm transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: i === day ? x.color : i < day ? `${x.color}30` : "#F3E7D7",
                  color: i === day ? x.ink : i < day ? (i <= 1 ? "#8A5E18" : x.color) : "#33201755",
                  boxShadow: i === day && i === 5 ? "0 6px 20px -4px rgba(216, 30, 40, 0.55)" : undefined,
                }}
              >
                {x.l}
              </button>
            ))}
          </div>
          <motion.div key={day} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }} className="mt-7 flex-1">
            <p className="text-[11px] uppercase tracking-widest font-medium" style={{ fontFamily: "'JetBrains Mono', monospace", color: day === 0 ? "#A6731A" : p.color }}>
              Micro-ação de hoje · {p.name}
            </p>
            <p className="mt-3 text-[22px] leading-[1.2] font-semibold tracking-tight text-[#332017]">{p.action}</p>
            <p className="mt-3 text-xs text-[#7B5D4D] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Cabe na rotina · feito com intenção
            </p>
          </motion.div>
          {!done ? (
            <button onClick={() => setDone(true)} className="h-12 rounded-xl bg-[#332017] hover:bg-[#472d21] text-[#FBF6EE] font-semibold active:scale-[0.98] transition-all">
              Fiz isso
            </button>
          ) : (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-sm font-semibold text-[#332017] mb-2">Seu amor percebeu?</p>
              <div className="grid grid-cols-3 gap-2">
                {["Nem notou", "Sorriu", "Retribuiu"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setReaction(r)}
                    className="h-11 rounded-xl text-sm border transition-all"
                    style={reaction === r ? { background: p.color, borderColor: p.color, color: p.ink, fontWeight: 600 } : { borderColor: "#E9DAC8" }}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#7B5D4D] h-4">{reaction ? `Registrado. A letra ${p.l} acendeu.` : ""}</p>
            </motion.div>
          )}
        </div>
      </div>

      <img
        src={assetUrl("tuamor-mascot.png")}
        alt="Mascote João-de-Barro do Tuamor"
        className="hidden sm:block pointer-events-none select-none absolute -left-20 -bottom-10 w-44 drop-shadow-[0_14px_24px_rgba(51,32,23,0.22)]"
      />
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
            <div className="flex-1 rounded-md bg-[#332017]/10" style={{ height: `${before[i] * 10}%` }} />
            <div className="flex-1 rounded-md" style={{ height: `${a * 10}%`, background: V1_PILLARS[i + 1].color }} />
          </div>
          <span className="text-[10px] text-[#7B5D4D]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>DOM {i + 1}</span>
        </div>
      ))}
    </div>
  );
}

export default function V1() {
  return (
    <div className="grain min-h-[100dvh] bg-[#FBF6EE] text-[#332017] overflow-x-hidden" style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}>
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#FBF6EE]/85 border-b border-[#E9DAC8]/70">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top"><V1Logo size="md" /></a>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#como" className="hidden sm:inline text-[#7B5D4D] hover:text-[#332017] transition-colors">Como funciona</a>
            <a href="#preco" className="hidden sm:inline text-[#7B5D4D] hover:text-[#332017] transition-colors">Preço</a>
            <a href="#lista" className="h-9 px-4 rounded-full bg-[#332017] hover:bg-[#472d21] text-[#FBF6EE] font-medium inline-flex items-center transition-colors">Entrar na lista</a>
          </nav>
        </div>
      </header>

      <section id="top" className="pt-32 pb-28 md:pt-40">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[1.1fr_1fr] gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#7B5D4D] flex items-center gap-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D81E28] animate-pulse" /> Lista de espera aberta · Brasil
            </p>
            <h1 className="mt-6 text-[44px] sm:text-6xl lg:text-[74px] leading-[0.95] font-bold tracking-[-0.045em] text-[#332017]">
              Um gesto por dia.
              <br />
              <span className="italic font-normal tracking-[-0.02em] text-[#D81E28]" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>Vocês vão perceber.</span>
            </h1>
            <p className="mt-6 text-lg text-[#7B5D4D] max-w-md leading-relaxed">
              Cuidar de uma relação exige constância, não perfeição. Uma micro-ação objetiva por dia para manter o vínculo vivo na rotina.
            </p>
            <div id="lista" className="mt-9 max-w-lg scroll-mt-28">
              <LeadForm source="hero-v1" />
              <p className="mt-4 text-xs text-[#7B5D4D]">Comece grátis. Sem cartão para entrar na lista.</p>
            </div>
          </div>
          <div className="md:pl-8">
            <PhoneCard />
            <p className="mt-10 sm:mt-12 text-center text-xs text-[#7B5D4D] flex items-center justify-center gap-1.5">
              <ArrowDown className="w-3 h-3" /> Toque nas letras. A cada dia cumprido, a semana esquenta.
            </p>
          </div>
        </div>
      </section>

      <div className="border-y border-[#4A2E20] bg-[#261710] text-[#FBF6EE] overflow-hidden py-5">
        <div className="marquee flex gap-12 whitespace-nowrap w-max">
          {[...V1_PILLARS, ...V1_PILLARS, ...V1_PILLARS, ...V1_PILLARS].map((p, i) => (
            <span key={i} className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
              <span className="w-8 h-8 rounded-lg grid place-items-center text-sm font-bold" style={{ background: p.color, color: p.ink }}>{p.l}</span>
              {p.name}
            </span>
          ))}
        </div>
      </div>

      <section id="como" className="py-28 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C97343]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Como funciona</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-[-0.04em] max-w-2xl text-[#332017]">
                Construído no detalhe. <span className="italic font-normal text-[#D81E28]" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>Sem clichê.</span> Só o que sustenta a rotina.
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-4 rounded-2xl bg-[#F6E9D7]/70 border border-[#E9DAC8] px-5 py-3.5 max-w-sm">
              <img src={assetUrl("tuamor-mascot.png")} alt="João-de-Barro do Tuamor" className="w-20 h-auto object-contain shrink-0" />
              <p className="text-xs leading-relaxed text-[#5C4133]">
                Assim como o João-de-Barro constrói a casa no cuidado diário, o Tuamor mantém a chama acesa um gesto por vez.
              </p>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-4 border-t border-[#E9DAC8]">
            {STEPS.map((s, i) => (
              <div key={s.n} className="pt-6 pr-6 pb-8 md:border-r border-[#E9DAC8] last:border-r-0 border-b md:border-b-0">
                <span className="text-xs font-medium" style={{ fontFamily: "'JetBrains Mono', monospace", color: V1_PILLARS[i + 2].color }}>{s.n}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#332017]">{s.t}</h3>
                <p className="mt-2 text-[15px] text-[#7B5D4D]">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid md:grid-cols-5 gap-5">
            <div className="md:col-span-3 rounded-3xl bg-[#FFFBF4] border border-[#E9DAC8] p-7 md:p-9">
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-semibold tracking-tight text-[#332017]">Termômetro de domingo</h3>
                <span className="text-xs text-[#7B5D4D]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>nota 0–10</span>
              </div>
              <p className="mt-2 text-[#7B5D4D] text-[15px]">Cinza: antes. Cor: depois de agir. A diferença aparece sozinha.</p>
              <div className="mt-8"><Thermometer /></div>
            </div>
            <div className="md:col-span-2 rounded-3xl bg-[#261710] text-[#FBF6EE] p-7 md:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#F6E9D7]/55" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Comparativo · 30 dias</p>
                <div className="mt-6 space-y-5">
                  {[["Conversas sem celular", 2, 11], ["Gestos percebidos", 4, 19], ["Domingos acima de 7", 0, 3]].map(([l, a, b], i) => (
                    <div key={l as string}>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#F6E9D7]/75">{l}</span>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace" }}><span className="text-[#F6E9D7]/40">{a} →</span> <span style={{ color: V1_PILLARS[i + 2].color }}>{b}</span></span>
                      </div>
                      <div className="mt-2 h-1.5 rounded-full bg-[#F6E9D7]/10 overflow-hidden">
                        <div className="h-full rounded-full" style={{ background: V1_PILLARS[i + 2].color, width: `${((b as number) / 20) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-8 text-sm text-[#F6E9D7]/50">Exemplo ilustrativo de um casal no Dia 30.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="preco" className="bg-[#261710] text-[#FBF6EE] py-28 scroll-mt-16 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1.5 flex">{V1_PILLARS.map((p) => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E99E52]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Preço</p>
            <h2 className="mt-4 text-4xl md:text-[56px] leading-[1] font-bold tracking-[-0.04em]">
              Só pague se realmente <span className="italic font-normal text-[#FF4B55]" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>ver valor</span> no seu relacionamento.
            </h2>
            <div className="mt-10 flex items-end gap-3">
              <span className="text-7xl font-bold tracking-[-0.05em]">R$ 9,90</span>
              <span className="pb-3 text-[#F6E9D7]/60">/mês</span>
            </div>
            <ul className="mt-8 space-y-3 text-[15px] text-[#F6E9D7]/85">
              {["Comece grátis — o Raio-X e a primeira semana são seus", "Pix ou cartão", "Cancele quando quiser, em dois toques", "Menos que um café por semana"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="w-5 h-5 text-[#F3C969] shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl bg-[#F6E9D7]/[0.05] border border-[#F6E9D7]/12 p-7 md:p-9">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">Garanta seu lugar</h3>
                <p className="mt-1 text-[#F6E9D7]/60 text-[15px]">Os primeiros da lista entram antes e com o primeiro mês por nossa conta.</p>
              </div>
              <img src={assetUrl("tuamor-mascot.png")} alt="João-de-Barro com a chama acesa" className="hidden sm:block w-24 h-auto object-contain shrink-0 drop-shadow-[0_8px_18px_rgba(216,30,40,0.3)]" />
            </div>
            <LeadForm source="pricing-v1" dark />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-3 gap-8">
          {[
            [ShieldCheck, "Feito para funcionar", "Cada micro-ação é específica, prática e fácil de aplicar hoje."],
            [Clock, "Cabe na rotina real", "Pensado para a vida como ela é: trabalho, filhos, cansaço."],
            [Heart, "Seus dados são seus", "Nada é compartilhado com seu par sem você decidir."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <div key={t as string}>
                <I className="w-5 h-5 text-[#C97343]" />
                <h4 className="mt-3 font-semibold text-[#332017]">{t as string}</h4>
                <p className="mt-1 text-sm text-[#7B5D4D]">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#E9DAC8]">
        <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row gap-6 md:items-center justify-between text-sm text-[#7B5D4D]">
          <div className="flex items-center gap-4">
            <V1Logo size="sm" />
            <span className="text-[#7B5D4D]/70">tuamor.com.br</span>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed text-[#7B5D4D]/75">
            Tuamor não substitui terapia. Em situação de violência, ligue <strong className="text-[#332017]">180</strong> — gratuito e sigiloso.
          </p>
          <Link href="/demanda" className="text-xs opacity-50 hover:opacity-100">Fundadores</Link>
        </div>
      </footer>

      <Link
        href="/v2"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#332017] hover:bg-[#472d21] text-[#FBF6EE] px-4 py-2.5 text-xs font-semibold shadow-lg transition-all"
        data-testid="link-switch-current"
      >
        <ArrowLeftRight className="w-3.5 h-3.5 text-[#F3C969]" />
        Versão anterior · Comparar com nova
      </Link>
    </div>
  );
}
