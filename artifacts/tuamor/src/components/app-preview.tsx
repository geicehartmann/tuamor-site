import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Flame, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { PILLARS } from "@/lib/brand";
import { PLAN_FREE, PLAN_PREMIUM } from "@/lib/plans";

const img = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const game = (name: string) => img(`assets/game/${name}`);
const ease = [0.22, 1, 0.36, 1] as const;

const GESTURE = "Pergunte como foi a melhor parte do dia e escute até o fim.";
const STEPS = [
  "Escolha um momento sem telas.",
  "Pergunte: qual foi a melhor parte do seu dia?",
  "Escute até o fim, sem interromper.",
];
const MOODS = ["Leve", "Gostoso", "Difícil, mas fiz"];
const CAPTIONS = [
  "1. Um gesto por dia",
  "2. Como fazer, passo a passo",
  "3. A casinha cresce",
  "4. Em 7 dias, a chama acende",
];

function Phone({ dark = false, label, children }: { dark?: boolean; label: string; children: React.ReactNode }) {
  return (
    <div role="img" aria-label={label} className="mx-auto w-[248px] rounded-[2.4rem] border-[7px] border-[#1f130c] bg-[#1f130c] shadow-[0_30px_60px_-28px_rgba(56,35,25,.6)]">
      <div className={`relative h-[500px] overflow-hidden rounded-[1.9rem] ${dark ? "bg-[#382319] text-[#fff8ed]" : "bg-[#f7f0e5] text-[#382319]"}`} aria-hidden="true">
        <span className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-[#1f130c]" />
        <div className="flex h-full flex-col px-4 pb-4 pt-9">{children}</div>
      </div>
    </div>
  );
}

function ScreenToday() {
  return (
    <Phone label="Tela Hoje: Oi, Ana. Sua casinha cresceu ontem. 4 dias de sequência, 120 pontos, casinha no dia 4 de 7 e o gesto de hoje, Atenção.">
      <p className="serif text-[21px] leading-[1.05]">Oi, Ana. Sua casinha cresceu ontem.</p>
      <div className="mt-3 flex gap-2 text-[11px] font-semibold">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#fbe3d0] px-2.5 py-1 text-[#a94f34]"><Flame className="h-3 w-3" /> 4 dias</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#fbe3d0] px-2.5 py-1 text-[#a94f34]"><Heart className="h-3 w-3" /> 120</span>
      </div>
      <div className="mt-3 rounded-2xl bg-[#f0dfc6] p-3">
        <img src={game("casinha-dia-4.png")} alt="" className="mx-auto h-[84px] w-auto" draggable={false} />
        <p className="mono mt-2 text-[9px] uppercase tracking-[.12em] text-[#876d55]">Semana 1 · Dia 4 de 7</p>
        <div className="mt-1.5 flex gap-1">{Array.from({ length: 7 }, (_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i < 4 ? "bg-[#d45534]" : "bg-[#d9c4a8]"}`} />)}</div>
      </div>
      <div className="mt-3 rounded-2xl bg-[#382319] p-3.5 text-[#fff8ed]">
        <p className="mono text-[9px] uppercase tracking-[.14em] text-[#e99e52]">Gesto de hoje · Atenção</p>
        <p className="serif mt-1.5 text-[16px] leading-tight">{GESTURE}</p>
      </div>
      <div className="mt-auto flex justify-between gap-1.5 pt-3">
        {PILLARS.map((p, i) => <span key={p.l} className="grid h-9 flex-1 place-items-center rounded-lg text-sm font-bold" style={i < 3 ? { background: p.color, color: p.ink } : { background: "#eadfce", color: "#a89480" }}>{p.l}</span>)}
      </div>
    </Phone>
  );
}

function ScreenGesture() {
  return (
    <Phone dark label="Tela Gesto do dia: letra A, Atenção, o gesto, como fazer em 3 passos e o botão Fiz este gesto.">
      <span className="serif pointer-events-none absolute -right-3 top-6 text-[190px] leading-none opacity-[.08]">A</span>
      <div className="relative flex h-full flex-col">
        <p className="mono text-[9px] uppercase tracking-[.14em] text-[#e5a36d]">Gesto do dia</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg text-lg font-bold" style={{ background: PILLARS[2].color, color: PILLARS[2].ink }}>A</span>
          <span className="serif text-[26px] text-[#e99e52]">Atenção</span>
        </div>
        <p className="serif mt-3 text-[24px] leading-[1.05]">{GESTURE}</p>
        <p className="mono mt-4 text-[9px] uppercase tracking-[.14em] text-[#e5a36d]">Como fazer</p>
        <ol className="mt-2 space-y-2">
          {STEPS.map((s, i) => <li key={s} className="flex items-start gap-2 text-[11.5px] leading-snug text-[#e3d0bc]"><span className="mt-px grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#e99e52] text-[9px] font-bold text-[#382319]">{i + 1}</span>{s}</li>)}
        </ol>
        <span className="mt-auto grid h-11 place-items-center rounded-full bg-[#d45534] text-[13px] font-semibold text-[#fff7eb]">Fiz este gesto</span>
      </div>
    </Phone>
  );
}

function ScreenDone() {
  return (
    <Phone label="Tela Gesto feito: Mais uma camada na casinha. Casinha no dia 5 com o pássaro, mais 15 pontos de afeto e a pergunta Como foi?">
      <p className="serif text-[24px] leading-[1.05]">Mais uma camada na casinha.</p>
      <div className="relative mt-3 grid place-items-center rounded-2xl bg-[#f0dfc6] py-4">
        <span className="app-glow absolute inset-0 rounded-2xl" />
        <img src={game("casinha-dia-5.png")} alt="" className="app-glow-img relative h-[118px] w-auto" draggable={false} />
        <img src={game("passaro-pousado.png")} alt="" className="absolute bottom-2 left-3 h-[58px] w-auto" draggable={false} />
      </div>
      <span className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#d45534] px-3 py-1.5 text-[12px] font-semibold text-[#fff7eb]"><Heart className="h-3 w-3" /> +15 pontos de afeto</span>
      <p className="mono mt-4 text-[9px] uppercase tracking-[.14em] text-[#876d55]">Como foi?</p>
      <div className="mt-2 grid gap-1.5">
        {MOODS.map((m, i) => <span key={m} className={`rounded-xl border px-3 py-2 text-[12px] font-semibold ${i === 1 ? "border-[#d45534] bg-[#fbe3d0] text-[#a94f34]" : "border-[#d9cbb9] bg-[#fbf5eb] text-[#6d5949]"}`}>{m}</span>)}
      </div>
    </Phone>
  );
}

function ScreenDay8() {
  return (
    <Phone dark label="Tela Dia 8: casinha completa com a chama acesa, Sua primeira casinha está pronta, com os planos Premium e Gratuito.">
      <p className="mono text-[9px] uppercase tracking-[.14em] text-[#e5a36d]">Dia 8</p>
      <div className="relative mt-2 grid place-items-center">
        <span className="absolute h-28 w-28 rounded-full bg-[#e99e52]/25 blur-2xl" />
        <img src={game("casinha-dia-7.png")} alt="" className="relative h-[120px] w-auto" draggable={false} />
      </div>
      <p className="serif mt-3 text-center text-[23px] leading-[1.05]">Sua primeira casinha está pronta.</p>
      <div className="mt-auto space-y-2">
        <div className="rounded-2xl border-2 border-[#d62e2b] bg-[#fff6e8] p-3 text-[#382319]">
          <div className="flex items-baseline justify-between"><span className="mono text-[9px] uppercase tracking-[.14em] text-[#a94f34]">{PLAN_PREMIUM.name}</span><span className="text-[13px] font-semibold text-[#b8432b]">{PLAN_PREMIUM.price}{PLAN_PREMIUM.period}</span></div>
          <p className="mt-1 text-[11px] leading-snug text-[#6d5949]">Todo dia, até virar Lar.</p>
        </div>
        <div className="rounded-2xl border border-white/20 bg-white/5 p-3">
          <div className="flex items-baseline justify-between"><span className="mono text-[9px] uppercase tracking-[.14em] text-[#e5a36d]">{PLAN_FREE.name}</span><span className="text-[13px] font-semibold">{PLAN_FREE.price}</span></div>
          <p className="mt-1 text-[11px] leading-snug text-[#e3d0bc]">1 gesto a cada 3 dias.</p>
        </div>
      </div>
    </Phone>
  );
}

const SCREENS = [ScreenToday, ScreenGesture, ScreenDone, ScreenDay8];

export function AppPreview({ onCta }: { onCta?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const itemWidth = () => {
    const el = scroller.current;
    const first = el?.firstElementChild as HTMLElement | null;
    return first ? first.getBoundingClientRect().width : 1;
  };
  const goTo = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const next = Math.max(0, Math.min(SCREENS.length - 1, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * itemWidth(), behavior: reduce ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const el = scroller.current;
    if (el) setActive(Math.round(el.scrollLeft / itemWidth()));
  };

  return (
    <section id="app-por-dentro" className="border-y border-[#d9cbb9] bg-[#efe4d3] py-16 sm:py-24" aria-labelledby="app-por-dentro-titulo" data-testid="section-app-preview">
      <style>{`
        .app-scroller{scrollbar-width:none;-ms-overflow-style:none}
        .app-scroller::-webkit-scrollbar{display:none}
        @keyframes app-glow{0%,100%{opacity:.25;transform:scale(.96)}50%{opacity:.8;transform:scale(1.04)}}
        @keyframes app-glow-img{0%,100%{filter:drop-shadow(0 0 0 rgba(233,158,82,0))}50%{filter:drop-shadow(0 0 14px rgba(233,158,82,.75))}}
        .app-glow{background:radial-gradient(circle,rgba(233,158,82,.55),transparent 65%);animation:app-glow 3.6s ease-in-out infinite}
        .app-glow-img{animation:app-glow-img 3.6s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.app-glow,.app-glow-img{animation:none}}
      `}</style>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="app-por-dentro-titulo" className="serif text-4xl leading-[1.02] text-[#382319] sm:text-6xl">Veja o app por dentro</h2>
          <p className="mt-5 text-base leading-relaxed text-[#6d5949] sm:text-lg">É assim que o TuAmor vai estar no seu celular: um gesto por dia e uma casinha que cresce com vocês.</p>
        </div>

        <div className="relative mt-12">
          <div ref={scroller} onScroll={onScroll} className="app-scroller flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible" role="group" aria-roledescription="carrossel" aria-label="Telas do app">
            {SCREENS.map((Screen, i) => (
              <motion.figure key={CAPTIONS[i]} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: .7, ease, delay: i * .1 }} className="w-[78%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
                <Screen />
                <figcaption className="mt-5 text-center text-sm font-semibold text-[#493629]">{CAPTIONS[i]}</figcaption>
              </motion.figure>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 lg:hidden">
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Tela anterior" className="grid h-11 w-11 place-items-center rounded-full border border-[#c9a98b] text-[#a34c34] transition hover:bg-[#f7f0e5] disabled:opacity-35" data-testid="button-app-prev"><ChevronLeft className="h-5 w-5" /></button>
            <div className="flex gap-2" role="tablist" aria-label="Escolher tela">
              {SCREENS.map((_, i) => <button key={i} type="button" role="tab" aria-selected={active === i} aria-label={`Ir para a tela ${i + 1}`} onClick={() => goTo(i)} className="grid h-6 w-6 place-items-center"><span className={`h-2.5 rounded-full transition-all ${active === i ? "w-6 bg-[#d45534]" : "w-2.5 bg-[#c9b8a2]"}`} /></button>)}
            </div>
            <button type="button" onClick={() => goTo(active + 1)} disabled={active === SCREENS.length - 1} aria-label="Próxima tela" className="grid h-11 w-11 place-items-center rounded-full border border-[#c9a98b] text-[#a34c34] transition hover:bg-[#f7f0e5] disabled:opacity-35" data-testid="button-app-next"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href="#lista" onClick={onCta} className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#a63f2b] px-7 text-sm font-semibold text-[#fff8ed] shadow-[0_16px_32px_-18px_rgba(166,63,43,.7)] transition hover:-translate-y-0.5 hover:bg-[#873321] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]" data-testid="button-app-preview-cta">Quero meus 7 dias grátis <ArrowRight className="h-4 w-4" /></a>
          <p className="mt-4 text-xs text-[#806c59]">Telas ilustrativas. O app ainda está em preparação.</p>
        </div>
      </div>
    </section>
  );
}
