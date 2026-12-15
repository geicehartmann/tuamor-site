import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock3, Clock, Heart, Pause, Play, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { LeadForm } from "@/components/lead-form";
import ProgressDemo from "@/components/progress-demo";
import { Logo } from "@/components/wordmark";
import { PILLARS } from "@/lib/brand";
import { setPageMetadata } from "@/lib/metadata";

/* ---------- Conteúdo editável ---------- */

const PLANS = {
  free: {
    name: "Gratuito",
    price: "R$ 0",
    note: "Para conhecer o TuAmor",
    items: [
      "Raio-X da relação",
      "Micro-ações nos 3 primeiros dias de cada semana",
      "A casinha pausa no 3º dia",
    ],
  },
  premium: {
    name: "Premium",
    badge: "7 dias grátis",
    price: "R$ 9,90",
    period: "/mês",
    note: "Menos de um café por semana",
    items: [
      "Os 7 dias da semana, sem pausa",
      "Casinha completa com a chama acesa",
      "Termômetro de domingo e comparativo de 30 dias",
      "Todas as dimensões do TuAmor",
      "Pix ou cartão. Cancele quando quiser.",
    ],
    cta: "Começar meus 7 dias grátis",
  },
  disclaimer:
    "Os 7 primeiros dias são Premium e grátis. A partir do 8º dia, você escolhe: assina por R$ 9,90/mês ou continua no plano Gratuito, com funções limitadas.",
};

const FAQ: [string, string][] = [
  ["O que é o TuAmor?", "Uma jornada de micro-ações diárias para ajudar você a cuidar da relação com mais intenção, organizada em seis dimensões e uma reflexão de 30 dias."],
  ["Preciso fazer as ações junto com meu par?", "As ações são propostas para você praticar. Seu percurso é pessoal; compartilhar o que registrou fica a seu critério."],
  ["Quanto vai custar?", "Você começa com 7 dias de Premium grátis. Depois, escolhe entre o Premium por R$ 9,90 por mês (menos de um café por semana) ou o plano Gratuito, com funções limitadas: Raio-X da relação e micro-ações nos 3 primeiros dias de cada semana."],
  ["O que acontece depois dos 7 dias grátis?", "Você escolhe: assina o Premium por R$ 9,90/mês ou continua no Gratuito, com funções limitadas."],
  ["Posso cancelar quando quiser?", "Sim, em poucos toques, sem multa."],
  ["E se meu par não quiser participar?", "Ele não precisa. O TuAmor foi feito para uma pessoa só começar, e a mudança aparece na relação."],
  ["Quanto tempo leva por dia?", "Cerca de 5 minutos."],
  ["É só para casais héteros?", "Não, o TuAmor é para qualquer casal."],
  ["O TuAmor substitui terapia?", "Não. O TuAmor é uma ferramenta de apoio para o cuidado cotidiano e não substitui terapia. Em situação de violência, ligue 180, gratuito e sigiloso."],
];

const TRUST = [
  { icon: "shield", title: "Feito para funcionar", text: "Cada micro-ação é específica, prática e fácil de aplicar hoje." },
  { icon: "clock", title: "Cabe na rotina real", text: "Pensado para a vida como ela é: trabalho, filhos, cansaço." },
  { icon: "heart", title: "Seus dados são seus", text: "Nada é compartilhado com seu par sem você decidir." },
] as const;

const THERMO = [
  { day: "DOM 1", before: 3, after: 4 },
  { day: "DOM 2", before: 3, after: 5 },
  { day: "DOM 3", before: 4, after: 6 },
  { day: "DOM 4", before: 4, after: 8 },
  { day: "DOM 5", before: 4, after: 9 },
];
const THERMO_COLORS = ["#F3C969", "#E99E52", "#DC7844", "#D45534", "#D81E28"];

const COMPARE = [
  { label: "Conversas sem celular", from: 2, to: 11 },
  { label: "Gestos percebidos", from: 4, to: 19 },
  { label: "Domingos acima de 7", from: 0, to: 3 },
];

const MICRO_ACTIONS: Record<string, string[]> = {
  T: ["Separem dez minutos sem telas para estarem juntos, sem precisar resolver nada.", "Façam uma pausa curta e conversem sobre algo que deixou o dia mais leve.", "Escolham um momento tranquilo para estar lado a lado, mesmo que seja breve."],
  U: ["Escolham juntos uma coisa simples para deixar a semana mais leve.", "Planejem um próximo momento juntos que caiba na rotina de vocês.", "Dividam uma pequena tarefa e reservem alguns minutos para ficar juntos."],
  A: ["Pergunte como foi a melhor parte do dia e escute até o fim.", "Pergunte do que a pessoa precisa agora: conversa, ajuda ou companhia.", "Agradeça por algo específico que seu par fez hoje."],
  M: ["Mande uma foto antiga de vocês com uma linha sobre aquele dia.", "Escolha uma música que lembre um momento bom e conte por quê.", "Relembre uma história que ainda faz vocês sorrirem."],
  O: ["Diga uma coisa pequena que você gostou de viver junto.", "Repare em um detalhe bonito da rotina de vocês e compartilhe.", "Diga uma qualidade que você admira na pessoa."],
  R: ["Retome uma conversa que ficou pela metade, com calma.", "Escolha um gesto simples para tentar de novo nesta semana.", "Conversem sobre uma pequena coisa que gostariam de fazer diferente."],
};
const PILLAR_MINUTES: Record<string, number> = { T: 10, U: 10, A: 5, M: 3, O: 2, R: 5 };
const PILLAR_MEANINGS: Record<string, string> = {
  T: "Tempo é criar espaço para estar presente, sem distrações.",
  U: "União é construir parceria nas escolhas e tarefas do cotidiano.",
  A: "Atenção é perceber, escutar e reconhecer o que acontece com a pessoa.",
  M: "Memória é resgatar lembranças que fortalecem a história de vocês.",
  O: "Olhar é reconhecer qualidades e gestos que merecem ser vistos.",
  R: "Recomeço é abrir espaço para novas conversas e tentativas, com calma.",
};
const FEATURED_ACTIONS = [
  { dimension: "Atenção", minutes: 5, phrase: "Pergunte como foi a melhor parte do dia. Escute até o fim." },
  { dimension: "Tempo", minutes: 10, phrase: "Separem dez minutos sem telas para estarem juntos." },
  { dimension: "União", minutes: 10, phrase: "Escolham juntos algo simples para deixar a semana mais leve." },
  { dimension: "Memória", minutes: 3, phrase: "Envie uma foto antiga com uma lembrança daquele dia." },
  { dimension: "Olhar", minutes: 2, phrase: "Diga uma coisa que você admira na pessoa." },
  { dimension: "Recomeço", minutes: 5, phrase: "Retome uma conversa que ficou pela metade, com calma." },
];
const ROTATION_MS = 5000;

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function goToForm(e?: React.MouseEvent) {
  e?.preventDefault();
  document.getElementById("lista")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

const ease = [0.22, 1, 0.36, 1] as const;
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65, ease, delay }} className={className}>
      {children}
    </motion.div>
  );
}

const CTA_PRIMARY = "inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#a63f2b] px-7 text-sm font-semibold text-[#fff8ed] shadow-[0_16px_32px_-18px_rgba(166,63,43,.7)] transition hover:-translate-y-0.5 hover:bg-[#873321] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]";

function TrustIcon({ name }: { name: "shield" | "clock" | "heart" }) {
  const cls = "h-6 w-6";
  if (name === "shield") return <ShieldCheck className={cls} strokeWidth={1.6} aria-hidden="true" />;
  if (name === "clock") return <Clock className={cls} strokeWidth={1.6} aria-hidden="true" />;
  return <Heart className={cls} strokeWidth={1.6} aria-hidden="true" />;
}

export default function Comece() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const [actionIndex, setActionIndex] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const topRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);
  const flags = useRef({ topVisible: true, formVisible: false });

  const featured = FEATURED_ACTIONS[featuredIndex];
  const pillar = PILLARS[active];
  const actions = MICRO_ACTIONS[pillar.l];

  useEffect(() => {
    setPageMetadata("TuAmor — Comece hoje, 7 dias de Premium grátis", "5 minutos por dia, só você precisa fazer. Entre na lista de espera do TuAmor e ganhe 7 dias de Premium grátis.");
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setFeaturedIndex((i) => (i + 1) % FEATURED_ACTIONS.length), ROTATION_MS);
    return () => window.clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const t = window.setTimeout(() => { setActive((i) => (i + 1) % PILLARS.length); setActionIndex(0); }, ROTATION_MS * 2);
    return () => window.clearTimeout(t);
  }, [active]);

  useEffect(() => {
    const update = () => setShowBar(!flags.current.topVisible && !flags.current.formVisible);
    const obs = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === topRef.current) flags.current.topVisible = entry.isIntersecting;
        if (entry.target === formRef.current) flags.current.formVisible = entry.isIntersecting;
      }
      update();
    }, { threshold: 0.05 });
    if (topRef.current) obs.observe(topRef.current);
    if (formRef.current) obs.observe(formRef.current);
    return () => obs.disconnect();
  }, []);

  const marquee = [...PILLARS, ...PILLARS, ...PILLARS, ...PILLARS];

  return (
    <div className="landing-shell min-h-[100dvh] overflow-x-hidden bg-[#f7f0e5] pb-0 text-[#382319]">
      <style>{`
        @keyframes cm-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .cm-track { display: flex; width: max-content; animation: cm-marquee 48s linear infinite; }
        .cm-marquee:hover .cm-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .cm-track { animation: none !important; }
          .cm-marquee { overflow-x: auto; }
        }
      `}</style>

      <header className="relative z-20 border-b border-[#d9cbb9]">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <a href="#topo" aria-label="TuAmor, início"><Logo size="md" /></a>
          <a href="#lista" onClick={goToForm} className="hidden h-11 items-center rounded-full border border-[#c9a98b] px-5 text-sm font-semibold text-[#a34c34] transition hover:bg-[#eee2d2] sm:inline-flex">Entrar na lista de espera</a>
        </div>
      </header>

      <main id="topo">
        {/* 1. TOPO */}
        <section ref={topRef} className="landing-hero relative mx-auto max-w-[1440px] px-5 pb-14 pt-12 sm:px-10 sm:pb-20 sm:pt-16">
          <div className="landing-orbit" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-[900px] text-center">
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }} className="landing-title mx-auto" data-testid="text-comece-headline">
              Você faz a sua parte.<br /><span>O amor faz o resto.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .15 }} className="mx-auto mt-8 max-w-[620px] text-lg leading-relaxed text-[#6d5949] sm:text-xl">
              5 minutos por dia, só você precisa fazer, sem o parceiro precisar baixar nada.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .25 }} className="mt-9 flex flex-col items-center gap-3">
              <a href="#lista" onClick={goToForm} className={CTA_PRIMARY} data-testid="button-comece-hero">Entrar na lista de espera <ArrowRight className="h-4 w-4" /></a>
              <p className="text-xs text-[#806c59]">7 dias de Premium grátis.</p>
            </motion.div>
          </div>
        </section>

        {/* 2. PASSARINHO + CASINHA + MICRO-AÇÕES */}
        <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="landing-sun" />
            <div className="relative overflow-hidden rounded-[48%_48%_30px_30px] border border-[#e7d6bf] bg-[#f0dfc6] px-6 pb-4 pt-10 sm:px-10 sm:pt-14">
              <div className="absolute left-1/2 top-8 h-[78%] w-[78%] -translate-x-1/2 rounded-full border border-[#c9a57f]/50" />
              <div className="relative z-10 text-center">
                <p className="mono text-[10px] tracking-[.2em] text-[#876d55]">A CASA SE FAZ ASSIM</p>
                <div className="relative mx-auto mt-7 grid aspect-square w-full max-w-[310px] place-items-center rounded-full bg-[#e7c59b]">
                  <div className="absolute inset-[13%] rounded-full border border-[#af7f58]/50" />
                  <div className="absolute inset-[25%] rounded-full border border-[#af7f58]/40" />
                  <img src={assetUrl("assets/game/casinha-dia-7.png")} alt="Casinha de barro do João-de-Barro, completa" className="relative z-10 w-[62%] drop-shadow-[0_18px_20px_rgba(58,34,20,.16)]" />
                  <img src={assetUrl("assets/game/passaro-pousado.png")} alt="João-de-Barro pousado ao lado da casinha" className="absolute bottom-[8%] left-[2%] z-20 w-[34%] drop-shadow-[0_10px_12px_rgba(58,34,20,.2)]" />
                </div>
                <div className="relative z-10 mx-auto -mt-2 max-w-[310px] rounded-2xl border border-[#d8c2a8] bg-[#fbf5eb] p-4 text-left shadow-[0_16px_36px_-28px_rgba(50,30,19,.5)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono text-[9px] uppercase tracking-[.16em] text-[#987856]">Micro-ação · {featured.dimension}</span>
                    <span className="flex shrink-0 items-center gap-1 text-[10px] text-[#92775f]"><Clock3 className="h-3 w-3" aria-hidden="true" /> {featured.minutes} min</span>
                  </div>
                  <motion.p key={featuredIndex} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }} className="serif mt-2 text-[23px] leading-tight text-[#493426]">{featured.phrase}</motion.p>
                  <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Retomar troca automática de frases" : "Pausar troca automática de frases"} aria-pressed={paused} className="mt-3 inline-flex min-h-8 items-center gap-1.5 text-[10px] font-semibold text-[#a34c34] transition hover:text-[#7f3628] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]">
                    {paused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
                    {paused ? "Retomar frases" : "Pausar frases"}
                  </button>
                </div>
                <p className="mono relative z-10 mt-7 pb-3 text-[9px] tracking-[.15em] text-[#876d55]">PEQUENO NÃO É POUCO</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROBLEMA */}
        <section className="border-y border-[#d9cbb9] bg-[#efe4d3] px-5 py-16 sm:px-10 sm:py-20" data-testid="section-comece-problema">
          <Reveal className="mx-auto max-w-[640px] text-center">
            <img src={assetUrl("tuamor-mascot.png")} alt="João-de-barro, mascote do TuAmor" className="mx-auto h-16 w-auto object-contain" draggable={false} />
            <p className="landing-kicker mt-4 justify-center text-[#b05a3c]">POR QUE O TUAMOR EXISTE</p>
            <h2 className="serif mt-5 text-3xl leading-[1.05] text-[#382319] sm:text-5xl">O amor não acaba de uma vez. Ele esfria aos poucos.</h2>
            <p className="mt-6 text-base leading-relaxed text-[#6d5949] sm:text-lg">Em 2024, o Brasil teve mais de <strong className="font-bold text-[#c1472f]">428 mil</strong> divórcios. E muitos casais que continuam juntos já vivem uma solidão a dois.</p>
            <p className="mt-4 text-base leading-relaxed text-[#6d5949] sm:text-lg">A gente acredita que relações profundas se constroem com pequenos gestos, todos os dias. Como o João-de-barro, de barrinho em barrinho.</p>
          </Reveal>
        </section>

        {/* 4. SOLUÇÃO */}
        <section className="bg-[#f7f0e5]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div className="max-w-lg">
              <p className="landing-kicker text-[#b05a3c]">SEM GRANDES PROMESSAS</p>
              <h2 className="serif mt-6 text-4xl leading-[.98] text-[#382319] sm:text-5xl">7 dias para reparar no que importa e 30 dias para transformar a relação.</h2>
              <p className="mt-6 text-base leading-relaxed text-[#6d5949] sm:text-lg">O TuAmor existe para tirar o cuidado do campo da intenção e trazer para perto. Sem esperar uma crise. Sem precisar acertar tudo.</p>
            </div>
            <div className="grid gap-0 border-t border-[#cdbba5] sm:grid-cols-3 sm:border-l">
              {[
                ["01", "Olhe para o agora", "Um Raio-X breve ajuda a perceber seu ponto de partida. Sem nota e sem comparação."],
                ["02", "Escolha um gesto", "Uma ação pequena, concreta e conectada a uma dimensão de cuidado."],
                ["03", "Perceba o caminho", "Ao longo de 7 dias, observe sua própria experiência com curiosidade."],
              ].map(([number, title, text]) => <article key={number} className="border-b border-[#cdbba5] py-6 sm:border-l sm:px-7 sm:py-8">
                <span className="mono text-xs text-[#b16a49]">{number} / 03</span>
                <h3 className="mt-7 text-2xl font-semibold tracking-[-.04em]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#735e4c]">{text}</p>
              </article>)}
            </div>
          </div>
        </section>

        {/* 5. FAIXA ESCURA COM AS DIMENSÕES */}
        <section className="bg-[#382319] py-8" aria-label="Dimensões do TuAmor">
          <div className="cm-marquee overflow-hidden" data-testid="marquee-dimensoes">
            <div className="cm-track" aria-hidden="false">
              {[...marquee, ...marquee].map((p, i) => (
                <div key={`${p.l}-${i}`} className="mx-6 flex shrink-0 items-center gap-3 sm:mx-8" aria-hidden={i >= PILLARS.length ? "true" : undefined}>
                  <span className="grid h-10 w-10 place-items-center rounded-lg text-lg font-bold" style={{ background: p.color, color: p.ink }}>{p.l}</span>
                  <span className="serif text-2xl text-[#fff8ed] sm:text-3xl">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. DEMONSTRAÇÃO */}
        <div className="bg-[#f7f0e5] px-5 py-14 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-[1440px]">
            <ProgressDemo />
            <div className="mt-10 text-center">
              <a href="#lista" onClick={goToForm} className={CTA_PRIMARY} data-testid="button-comece-demo">Quero construir a minha casinha <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        {/* 7. T-U-A-M-O-R */}
        <section className="relative overflow-hidden py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <div>
              <p className="landing-kicker text-[#b05a3c]">SEIS LETRAS. MUITAS FORMAS DE CUIDAR.</p>
              <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl">Um gesto por dia, no seu tempo.</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-[#6d5949]">As seis dimensões do TuAmor dão ideias para estar presente sem transformar amor em tarefa. Escolha Tempo, União ou outra dimensão para explorar sugestões que cabem no seu dia.</p>
              <div className="mt-8 grid max-w-[360px] grid-cols-6 gap-2" role="tablist" aria-label="Dimensões de cuidado">
                {PILLARS.map((item, index) => <button key={item.l} type="button" role="tab" aria-selected={active === index} aria-label={`Ver micro-ações de ${item.name}`} onClick={() => { setActive(index); setActionIndex(0); }} className="grid h-11 w-11 place-items-center rounded-xl text-lg font-bold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237] sm:h-12 sm:w-12 sm:text-xl" style={{ background: active === index ? item.color : "#eee2d2", color: active === index ? item.ink : "#745e4c" }}>{item.l}</button>)}
              </div>
            </div>
            <motion.div key={`${active}-${actionIndex}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-[#382319] p-7 text-[#fff8ed] sm:min-h-[500px] sm:p-11">
              <span className="serif absolute -right-2 -top-14 text-[250px] leading-none opacity-[.08]" aria-hidden="true">{pillar.l}</span>
              <div className="relative flex h-full min-h-[330px] flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="mono text-[10px] uppercase tracking-[.18em]" style={{ color: pillar.color }}>UMA TAREFA PARA HOJE</p>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs text-[#e3d0bc]/80"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> {PILLAR_MINUTES[pillar.l]} min</span>
                  </div>
                  <h3 className="serif mt-6 text-4xl leading-[1.02] text-[#e99e52] sm:text-5xl">{pillar.name}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#e3d0bc]/75 sm:text-base">{PILLAR_MEANINGS[pillar.l]}</p>
                  <p className="serif mt-5 max-w-xl text-4xl leading-[1.04] sm:text-5xl" aria-live="polite">{actions[actionIndex % actions.length]}</p>
                </div>
                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <span className="flex items-center gap-3 text-xs text-[#e3d0bc]/70"><Heart className="h-4 w-4 text-[#e99e52]" aria-hidden="true" /> Pequena o bastante para caber na vida real.</span>
                  <button type="button" onClick={() => setActionIndex((i) => (i + 1) % actions.length)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e99e52]/70 px-4 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#e99e52]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e99e52]">Outra sugestão</button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 8. RESULTADOS */}
        <section className="border-y border-[#e7d3bf] bg-[#eee0cd] px-5 py-20 sm:px-10 sm:py-28" data-testid="section-comece-resultados">
          <div className="mx-auto max-w-[1100px]">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="landing-kicker justify-center text-[#b05a3c]">SEU AMOR PERCEBEU?</p>
              <h2 className="serif mt-5 text-4xl leading-[1.02] text-[#382319] sm:text-6xl">A diferença aparece sozinha.</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Reveal className="rounded-[2rem] border border-[#e0b999] bg-gradient-to-b from-[#fff6e8] to-[#fbe7d0] p-7 shadow-[0_30px_70px_-40px_rgba(169,79,52,.45)] sm:p-9">
                <p className="mono text-[10px] uppercase tracking-[.18em] text-[#a94f34]">Termômetro de domingo</p>
                <p className="mt-2 text-sm text-[#735e4c]">Nota de 0 a 10 para o clima da relação.</p>
                <div className="mt-8 flex h-56 items-end justify-between gap-2 border-b border-[#d9c4a8] sm:gap-4" role="img" aria-label="Gráfico de exemplo: notas de domingo antes e depois de agir, subindo de 4 para 9 ao longo de 5 domingos">
                  {THERMO.map((d, i) => (
                    <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end">
                      <div className="flex h-full w-full items-end justify-center gap-1">
                        <motion.div initial={{ height: 0 }} whileInView={{ height: `${d.before * 10}%` }} viewport={{ once: true, amount: .4 }} transition={{ duration: .9, ease, delay: i * .08 }} className="w-[38%] max-w-[22px] rounded-t-md bg-[#cfc4b6]" />
                        <motion.div initial={{ height: 0 }} whileInView={{ height: `${d.after * 10}%` }} viewport={{ once: true, amount: .4 }} transition={{ duration: 1.1, ease, delay: .15 + i * .08 }} className="w-[38%] max-w-[22px] rounded-t-md" style={{ background: THERMO_COLORS[i] }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-between gap-2 sm:gap-4">
                  {THERMO.map((d) => <span key={d.day} className="mono flex-1 text-center text-[9px] tracking-[.08em] text-[#876d55] sm:text-[10px]">{d.day}</span>)}
                </div>
                <p className="mt-5 text-xs text-[#806c59]">Cinza: antes. Cor: depois de agir.</p>
              </Reveal>

              <Reveal delay={.1} className="rounded-[2rem] bg-[#382319] p-7 text-[#fff8ed] sm:p-9">
                <p className="mono text-[10px] uppercase tracking-[.18em] text-[#e5a36d]">Comparativo · 30 dias</p>
                <div className="mt-8 space-y-7">
                  {COMPARE.map((row, i) => {
                    const max = Math.max(...COMPARE.map((r) => r.to));
                    return (
                      <div key={row.label}>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm text-[#e3d0bc]">{row.label}</span>
                          <span className="serif text-3xl"><span className="text-[#e3d0bc]/60">{row.from}</span> <span className="text-[#e99e52]">→</span> <span className="text-[#e99e52]">{row.to}</span></span>
                        </div>
                        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div initial={{ width: 0 }} whileInView={{ width: `${(row.to / max) * 100}%` }} viewport={{ once: true, amount: .6 }} transition={{ duration: 1.1, ease, delay: i * .12 }} className="h-full rounded-full bg-gradient-to-r from-[#F3C969] via-[#DC7844] to-[#D81E28]" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
            <p className="mt-6 text-center text-xs text-[#806c59]">Exemplo ilustrativo de um casal no Dia 30.</p>
          </div>
        </section>

        {/* 9. OFERTA */}
        <section id="oferta" className="relative overflow-hidden bg-[#f7f0e5] py-20 sm:py-28">
          <div className="absolute inset-x-0 top-0 flex h-1.5">{PILLARS.map((p) => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
          <div className="mx-auto max-w-[980px] px-5 sm:px-10">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="serif text-4xl leading-[1.02] text-[#382319] sm:text-6xl">Comece com 7 dias de Premium. Grátis.</h2>
              <p className="mt-5 text-base text-[#6d5949] sm:text-lg">Construa sua primeira casinha completa e só decida depois.</p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2 md:items-stretch">
              <Reveal className="flex rounded-[2rem] border border-[#d9cbb9] bg-[#fbf5eb] p-8 sm:p-10">
                <div className="flex w-full flex-col">
                  <p className="mono text-[10px] uppercase tracking-[.18em] text-[#876d55]">{PLANS.free.name}</p>
                  <p className="mt-4 text-5xl font-semibold tracking-[-.05em] text-[#382319]">{PLANS.free.price}</p>
                  <p className="mt-2 text-sm text-[#806c59]">{PLANS.free.note}</p>
                  <ul className="mt-8 space-y-3 text-sm text-[#604b3d]">
                    {PLANS.free.items.map((t) => <li key={t} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d9cbb9] text-[#5a4434]"><Check className="h-3 w-3" strokeWidth={3} /></span>{t}</li>)}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={.1} className="relative flex rounded-[2rem] border-2 border-[#d62e2b] bg-gradient-to-b from-[#fff6e8] to-[#fbe7d0] p-8 shadow-[0_30px_70px_-30px_rgba(169,79,52,.5)] sm:p-10">
                <span className="absolute -top-3.5 right-6 rounded-full bg-[#d62e2b] px-4 py-1.5 text-[11px] font-semibold text-[#fff7eb] shadow-lg">{PLANS.premium.badge}</span>
                <div className="flex w-full flex-col">
                  <p className="mono text-[10px] uppercase tracking-[.18em] text-[#a94f34]">{PLANS.premium.name}</p>
                  <p className="mt-4 flex items-baseline gap-2"><span className="text-5xl font-semibold tracking-[-.05em] text-[#b8432b]">{PLANS.premium.price}</span><span className="text-lg font-medium text-[#a94f34]">{PLANS.premium.period}</span></p>
                  <p className="mt-2 text-sm text-[#9b8470]">{PLANS.premium.note}</p>
                  <ul className="mt-8 space-y-3 text-sm text-[#604b3d]">
                    {PLANS.premium.items.map((t) => <li key={t} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d45534] text-[#fff7eb]"><Check className="h-3 w-3" strokeWidth={3} /></span>{t}</li>)}
                  </ul>
                  <a href="#lista" onClick={goToForm} className="mt-9 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#d45534] px-6 text-sm font-semibold text-[#fff7eb] transition hover:bg-[#b8432b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]" data-testid="button-comece-premium">{PLANS.premium.cta} <ArrowRight className="h-4 w-4" /></a>
                </div>
              </Reveal>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#6d5949]">{PLANS.disclaimer}</p>
          </div>
        </section>

        {/* 10. FECHAMENTO / LISTA DE ESPERA */}
        <section id="lista" ref={formRef} className="scroll-mt-4 bg-[#382319] py-20 text-[#fff8ed] sm:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-[.85fr_1fr] lg:items-center lg:gap-20">
            <div>
              <p className="landing-kicker text-[#e5a36d]">A GENTE AVISA QUANDO CHEGAR</p>
              <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl">Uma casa acolhedora se constrói aos poucos.</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#e1d2c2]/75">O João-de-Barro sabe disso. O TuAmor também. Entre na lista para acompanhar a chegada e receber notícias, sem promessas inventadas.</p>
              <div className="mt-6 flex flex-wrap gap-3" aria-label="Disponibilidade nas lojas">
                <a href="#lista" onClick={goToForm} aria-label="App Store, em breve; entre na lista de espera" className="inline-flex min-w-[180px] items-center gap-3 rounded-xl border border-[#fff8ed]/20 bg-[#fff8ed] px-4 py-3 text-[#382319] transition hover:border-[#e5a36d]">
                  <SiApple className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span><span className="block text-sm font-semibold">App Store</span><span className="block text-[10px] text-[#a94f34]">Em breve · entrar na lista</span></span>
                </a>
                <a href="#lista" onClick={goToForm} aria-label="Google Play, em breve; entre na lista de espera" className="inline-flex min-w-[180px] items-center gap-3 rounded-xl border border-[#fff8ed]/20 bg-[#fff8ed] px-4 py-3 text-[#382319] transition hover:border-[#e5a36d]">
                  <SiGoogleplay className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span><span className="block text-sm font-semibold">Google Play</span><span className="block text-[10px] text-[#a94f34]">Em breve · entrar na lista</span></span>
                </a>
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-[#fff8ed]/15 bg-[#fff8ed]/[.06] p-5 sm:p-8">
              <p className="mb-5 rounded-xl bg-[#e5a36d]/15 px-4 py-3 text-sm font-medium leading-snug text-[#f6dcc0]">Os primeiros da lista entram antes no beta, com 7 dias de Premium grátis.</p>
              <p className="mono mb-5 text-[10px] uppercase tracking-[.17em] text-[#e5a36d]">Lista de espera TuAmor</p>
              <LeadForm source="comece" dark />
              <p className="mt-4 text-center text-[11px] text-[#e1d2c2]/50">Entrar na lista é grátis. WhatsApp é opcional.</p>
            </div>
          </div>
        </section>

        {/* 11. CONFIANÇA */}
        <section className="bg-[#efe4d3] px-5 py-16 sm:px-10 sm:py-20" aria-label="Confiança">
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-3">
            {TRUST.map((t, i) => (
              <Reveal key={t.title} delay={i * .08}>
                <span className="grid h-12 w-12 place-items-center rounded-full border border-[#c9a98b] text-[#a34c34]"><TrustIcon name={t.icon} /></span>
                <h3 className="mt-5 text-xl font-semibold tracking-[-.03em] text-[#382319]">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6d5949]">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 12. DÚVIDAS */}
        <section className="bg-[#f7f0e5] py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.7fr_1fr] lg:gap-24 lg:px-10">
            <Reveal>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#b56b43]">Antes de começar</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.05em] text-[#382319] sm:text-5xl">Dúvidas honestas.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-[#6b5849]">O TuAmor está em preparação. Veja o que já dá para contar.</p>
            </Reveal>
            <div className="divide-y divide-[#dfd2c1]">
              {FAQ.map(([q, a]) => <details key={q} className="faq-item group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-[#382319] [&::-webkit-details-marker]:hidden">
                  {q}<span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d7c6b2] text-[#a94f34]"><span className="text-xl font-normal leading-none">+</span></span>
                </summary>
                <p className="max-w-2xl pr-12 pt-3 text-sm leading-relaxed text-[#735f4e]">{a}</p>
              </details>)}
            </div>
          </div>
        </section>

        {/* 13. CHAMADA FINAL */}
        <section className="bg-[#d45534] px-5 py-16 text-center text-[#fff7eb] sm:px-10 sm:py-24">
          <h2 className="serif mx-auto max-w-3xl text-4xl leading-[1.05] sm:text-6xl">Você faz a sua parte. A gente te ajuda a lembrar.</h2>
          <a href="#lista" onClick={goToForm} className="mt-9 inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#fff7eb] px-8 text-sm font-semibold text-[#a83e2b] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" data-testid="button-comece-final">Começar meus 7 dias grátis <ArrowRight className="h-4 w-4" /></a>
        </section>
      </main>

      {/* 14. RODAPÉ */}
      <footer className="border-t border-[#d9cbb9] bg-[#f2e9dc] pb-24 md:pb-0">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-center gap-4"><a href="#topo" aria-label="Voltar ao início"><Logo size="sm" /></a></div>
          <p className="text-xs text-[#806c59]">TuAmor não substitui terapia. Em situação de violência, ligue 180, gratuito e sigiloso.</p>
        </div>
      </footer>

      {/* Barra fixa mobile */}
      <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#d9cbb9] bg-[#f7f0e5]/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!showBar}>
        <a href="#lista" onClick={goToForm} tabIndex={showBar ? 0 : -1} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a63f2b] text-sm font-semibold text-[#fff8ed]" data-testid="button-comece-sticky">Entrar na lista <ArrowRight className="h-4 w-4" /></a>
      </div>
    </div>
  );
}
