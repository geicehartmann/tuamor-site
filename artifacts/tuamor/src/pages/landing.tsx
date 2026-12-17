import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowDown, ArrowRight, Check, Clock3, Heart, Menu, Pause, Play, RefreshCw, X } from "lucide-react";
import { motion } from "framer-motion";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { LeadForm } from "@/components/lead-form";
import ProgressDemo from "@/components/progress-demo";
import { Logo } from "@/components/wordmark";
import { PILLARS } from "@/lib/brand";
import { setPageMetadata } from "@/lib/metadata";
import { goToSection, useInitialSectionScroll, useScrolled } from "@/lib/section-nav";

const ease = [0.22, 1, 0.36, 1] as const;
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65, ease, delay }} className={className}>
      {children}
    </motion.div>
  );
}

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const MICRO_ACTIONS: Record<string, string[]> = {
  T: [
    "Separem dez minutos sem telas para estarem juntos, sem precisar resolver nada.",
    "Façam uma pausa curta e conversem sobre algo que deixou o dia mais leve.",
    "Escolham um momento tranquilo para estar lado a lado, mesmo que seja breve.",
  ],
  U: [
    "Escolham juntos uma coisa simples para deixar a semana mais leve.",
    "Planejem um próximo momento juntos que caiba na rotina de vocês.",
    "Dividam uma pequena tarefa e reservem alguns minutos para ficar juntos.",
  ],
  A: [
    "Pergunte como foi a melhor parte do dia e escute até o fim.",
    "Pergunte do que a pessoa precisa agora: conversa, ajuda ou companhia.",
    "Agradeça por algo específico que seu par fez hoje.",
  ],
  M: [
    "Mande uma foto antiga de vocês com uma linha sobre aquele dia.",
    "Escolha uma música que lembre um momento bom e conte por quê.",
    "Relembre uma história que ainda faz vocês sorrirem.",
  ],
  O: [
    "Diga uma coisa pequena que você gostou de viver junto.",
    "Repare em um detalhe bonito da rotina de vocês e compartilhe.",
    "Diga uma qualidade que você admira na pessoa.",
  ],
  R: [
    "Retome uma conversa que ficou pela metade, com calma.",
    "Escolha um gesto simples para tentar de novo nesta semana.",
    "Conversem sobre uma pequena coisa que gostariam de fazer diferente.",
  ],
};
const PILLAR_MINUTES: Record<string, number> = { T: 10, U: 10, A: 5, M: 3, O: 2, R: 5 };
const ROTATION_INTERVAL_MS = 5000;
const FEATURED_ACTIONS = [
  { dimension: "Atenção", minutes: 5, phrase: "Pergunte como foi a melhor parte do dia. Escute até o fim." },
  { dimension: "Tempo", minutes: 10, phrase: "Separem dez minutos sem telas para estarem juntos." },
  { dimension: "União", minutes: 10, phrase: "Escolham juntos algo simples para deixar a semana mais leve." },
  { dimension: "Memória", minutes: 3, phrase: "Envie uma foto antiga com uma lembrança daquele dia." },
  { dimension: "Olhar", minutes: 2, phrase: "Diga uma coisa que você admira na pessoa." },
  { dimension: "Recomeço", minutes: 5, phrase: "Retome uma conversa que ficou pela metade, com calma." },
];
const PILLAR_MEANINGS: Record<string, string> = {
  T: "Tempo é criar espaço para estar presente, sem distrações.",
  U: "União é construir parceria nas escolhas e tarefas do cotidiano.",
  A: "Atenção é perceber, escutar e reconhecer o que acontece com a pessoa.",
  M: "Memória é resgatar lembranças que fortalecem a história de vocês.",
  O: "Olhar é reconhecer qualidades e gestos que merecem ser vistos.",
  R: "Recomeço é abrir espaço para novas conversas e tentativas, com calma.",
};

const PLAN_FREE = {
  name: "Gratuito",
  price: "R$ 0",
  cta: "Entrar na lista de espera",
  items: [
    "Raio-X do casal no primeiro dia",
    "1 gesto a cada 3 dias",
    "A casinha do João-de-barro cresce devagar",
    "Mandar gestos para o seu amor pelo WhatsApp",
  ],
};
const PLAN_PREMIUM = {
  name: "Premium",
  badge: "7 dias grátis",
  price: "R$ 9,90",
  cta: "Quero meus 7 dias grátis",
  items: [
    "Raio-X do casal no primeiro dia e de novo a cada mês, para comparar o antes e o depois",
    "1 gesto novo todo dia, nas 6 dimensões T-U-A-M-O-R",
    "Trocar o gesto do dia por outra sugestão",
    "A casinha cresce todo dia até virar Lar",
    "Jornada de 30 dias com as fases Faísca, Chama, Fogueira, Lareira e Lar",
    "Mandar gestos para o seu amor pelo WhatsApp",
    "Só uma pessoa do casal assina",
  ],
};
const PRICE_DISCLAIMER = "Experimente o Premium grátis por 7 dias. A partir do 8º dia, são R$ 9,90 por mês no cartão de crédito. Cancele antes disso e você não paga nada.";
const FAQ_ITEMS: [string, string][] = [
  ["O que é o TuAmor?", "Uma jornada de micro-ações diárias para ajudar você a cuidar da relação com mais intenção, organizada em seis dimensões e uma reflexão de 30 dias."],
  ["Preciso fazer as ações junto com meu par?", "As ações são propostas para você praticar. Seu percurso é pessoal; compartilhar o que registrou fica a seu critério."],
  ["Quanto vai custar?", "Tem o plano Gratuito e o Premium, de R$ 9,90 por mês. Você pode experimentar o Premium grátis por 7 dias. Menos de um café por semana."],
  ["O que acontece depois dos 7 dias grátis?", "A partir do 8º dia, o Premium passa a custar R$ 9,90 por mês no cartão de crédito. Se não quiser continuar, é só cancelar antes e seguir no plano Gratuito, sem pagar nada."],
  ["Posso cancelar quando quiser?", "Sim. Você cancela quando quiser, direto no app, e continua no plano Gratuito."],
  ["Serve para qualquer casal?", "Sim. O TuAmor é para qualquer casal, de qualquer formato, namorando ou casados há anos."],
  ["O TuAmor substitui terapia?", "Não. O TuAmor é uma ferramenta de apoio para o cuidado cotidiano e não substitui terapia. Em situação de violência, ligue 180 — gratuito e sigiloso."],
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [actionIndex, setActionIndex] = useState(0);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [featuredPaused, setFeaturedPaused] = useState(false);
  const pillar = PILLARS[active];
  const actions = MICRO_ACTIONS[pillar.l] ?? [pillar.action];
  const currentAction = actions[actionIndex % actions.length];
  const featuredAction = FEATURED_ACTIONS[featuredIndex];
  useEffect(() => {
    if (featuredPaused) return;
    const timer = window.setInterval(() => {
      setFeaturedIndex((index) => (index + 1) % FEATURED_ACTIONS.length);
    }, ROTATION_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [featuredPaused]);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % PILLARS.length);
      setActionIndex(0);
    }, ROTATION_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [active]);
  useEffect(() => {
    setPageMetadata(
      "TuAmor — um gesto de cada vez",
      "Pequenas ações para cuidar da relação no meio da vida real. Entre na lista de espera do TuAmor.",
    );
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const scrolled = useScrolled();
  useInitialSectionScroll();

  return (
    <div className="landing-shell min-h-[100dvh] overflow-x-clip bg-[#f7f0e5] text-[#382319]">
      <header id="site-header" className={`sticky top-0 z-40 border-b border-[#d9cbb9] bg-[#f7f0e5] transition-shadow duration-200 ${scrolled ? "shadow-[0_8px_24px_-16px_rgba(56,35,25,.35)]" : ""}`}>
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <a href="#topo" aria-label="TuAmor, início"><Logo size="md" /></a>
          <nav className="hidden items-center gap-8 text-sm text-[#725d4c] md:flex">
            <a href="#como-funciona" onClick={(e) => goToSection(e, "como-funciona")} className="hover:text-[#c6442e]">Como funciona</a>
            <Link href="/nosso-porque" className="hover:text-[#c6442e]" data-testid="link-nav-porque">Nosso porquê</Link>
            <a href="#um-gesto" onClick={(e) => goToSection(e, "um-gesto")} className="hover:text-[#c6442e]">Um gesto por dia</a>
            <a href="#lista" onClick={(e) => goToSection(e, "lista")} className="hover:text-[#c6442e]">Lista de espera</a>
          </nav>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-[#d9cbb9] md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} data-testid="button-landing-menu">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && <nav className="grid gap-1 border-t border-[#d9cbb9] px-5 py-3 md:hidden">
          {[["Como funciona", "#como-funciona"], ["Nosso porquê", "/nosso-porque"], ["Um gesto por dia", "#um-gesto"], ["Lista de espera", "#lista"]].map(([label, href]) => href.startsWith("/")
            ? <Link key={href} href={href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm text-[#493629] hover:bg-[#eee2d2]">{label}</Link>
            : <a key={href} href={href} onClick={(e) => goToSection(e, href.slice(1), closeMenu)} className="rounded-lg px-3 py-3 text-sm text-[#493629] hover:bg-[#eee2d2]">{label}</a>)}
        </nav>}
      </header>

      <main id="topo">
        <section className="landing-hero relative mx-auto max-w-[1440px] px-5 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-16">
          <div className="landing-orbit" aria-hidden="true" />
          <div className="relative grid min-h-[680px] items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
            <div className="relative z-10 max-w-[780px]">
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="landing-kicker">
                <span className="h-2 w-2 rounded-full bg-[#d45534]" /> UM CUIDADO QUE CABE NO DIA
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .08 }} className="landing-title mt-8" data-testid="text-landing-headline">
                Você faz a sua parte.<br />
                <span>O amor faz o resto.</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .18 }} className="mt-8 max-w-[530px] text-lg leading-relaxed text-[#6d5949] sm:text-xl">
                Uma ideia simples para cuidar da relação no meio da vida real: um gesto possível, hoje. E outro amanhã.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .27 }} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="#lista" className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#a63f2b] px-7 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#873321]" data-testid="link-landing-join">Quero acompanhar de perto <ArrowRight className="h-4 w-4" /></a>
                <a href="#como-funciona" className="inline-flex h-12 items-center gap-2 text-sm font-semibold text-[#795f49] hover:text-[#c6442e]">Entender a ideia <ArrowDown className="h-4 w-4" /></a>
              </motion.div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#806c59]">
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#bd6845]" /> Sem nota, cobrança ou julgamento</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#bd6845]" /> Feito para começar por você</span>
              </div>
            </div>

            <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .15 }} className="relative mx-auto w-full max-w-[500px]">
              <div className="landing-sun" />
              <div className="relative overflow-hidden rounded-[48%_48%_30px_30px] border border-[#e7d6bf] bg-[#f0dfc6] px-6 pb-4 pt-10 sm:px-10 sm:pt-14">
                <div className="absolute left-1/2 top-8 h-[78%] w-[78%] -translate-x-1/2 rounded-full border border-[#c9a57f]/50" />
                <div className="relative z-10 text-center">
                  <p className="mono text-[10px] tracking-[.2em] text-[#876d55]">A CASA SE FAZ ASSIM</p>
                  <div className="relative mx-auto mt-7 grid aspect-square w-full max-w-[310px] place-items-center rounded-full bg-[#e7c59b]">
                    <div className="absolute inset-[13%] rounded-full border border-[#af7f58]/50" />
                    <div className="absolute inset-[25%] rounded-full border border-[#af7f58]/40" />
                    <img src={assetUrl("tuamor-mascot.png")} alt="João-de-Barro do TuAmor, símbolo de cuidado construído aos poucos" className="relative z-10 w-[73%] drop-shadow-[0_18px_20px_rgba(58,34,20,.16)]" />
                  </div>
                  <div className="relative z-10 mx-auto -mt-2 max-w-[310px] rounded-2xl border border-[#d8c2a8] bg-[#fbf5eb] p-4 text-left shadow-[0_16px_36px_-28px_rgba(50,30,19,.5)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="mono text-[9px] uppercase tracking-[.16em] text-[#987856]">Micro-ação · {featuredAction.dimension}</span>
                      <span className="flex shrink-0 items-center gap-1 text-[10px] text-[#92775f]"><Clock3 className="h-3 w-3" aria-hidden="true" /> {featuredAction.minutes} min</span>
                    </div>
                    <motion.p key={featuredIndex} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }} className="serif mt-2 text-[23px] leading-tight text-[#493426]" data-testid="text-featured-micro-action">{featuredAction.phrase}</motion.p>
                    <button type="button" onClick={() => setFeaturedPaused((paused) => !paused)} aria-label={featuredPaused ? "Retomar troca automática de frases" : "Pausar troca automática de frases"} aria-pressed={featuredPaused} className="mt-3 inline-flex min-h-8 items-center gap-1.5 text-[10px] font-semibold text-[#a34c34] transition hover:text-[#7f3628] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]" data-testid="button-toggle-featured-actions">
                      {featuredPaused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
                      {featuredPaused ? "Retomar frases" : "Pausar frases"}
                    </button>
                  </div>
                  <p className="mono relative z-10 mt-7 pb-3 text-[9px] tracking-[.15em] text-[#876d55]">PEQUENO NÃO É POUCO</p>
                </div>
              </div>
              <span className="absolute -right-2 top-[15%] hidden -rotate-6 rounded-full bg-[#d45534] px-4 py-2 text-[11px] font-semibold text-[#fff7eb] shadow-lg sm:block">feito de intenção</span>
            </motion.div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#d9cbb9] pt-5 text-[10px] uppercase tracking-[.17em] text-[#927b64]">
            <span>Um projeto brasileiro de cuidado cotidiano</span><span className="hidden sm:block">T · U · A · M · O · R</span>
          </div>
        </section>

        <section className="bg-[#f7f0e5] px-5 py-16 sm:px-10 sm:py-20" data-testid="section-porque">
          <div className="mx-auto max-w-[640px] text-center">
            <img src={assetUrl("tuamor-mascot.png")} alt="João-de-barro, mascote do TuAmor" className="mx-auto h-16 w-auto object-contain" draggable={false} />
            <p className="landing-kicker mt-4 text-[#b05a3c]">POR QUE O TUAMOR EXISTE</p>
            <h2 className="serif mt-5 text-3xl leading-[1.05] text-[#382319] sm:text-5xl">O amor não acaba de uma vez. Ele esfria aos poucos.</h2>
            <p className="mt-6 text-base leading-relaxed text-[#6d5949] sm:text-lg">Em 2024, o Brasil teve mais de <strong className="font-bold text-[#c1472f]">428 mil</strong> divórcios. E muitos casais que continuam juntos já vivem uma solidão a dois.</p>
            <p className="mt-4 text-base leading-relaxed text-[#6d5949] sm:text-lg">A gente acredita que relações profundas se constroem com pequenos gestos, todos os dias. Como o João-de-barro, de barrinho em barrinho.</p>
            <Link href="/nosso-porque" className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#a63f2b] px-7 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#873321]" data-testid="link-landing-porque">Leia nosso porquê completo <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        <section id="como-funciona" className="border-y border-[#d9cbb9] bg-[#efe4d3]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div className="max-w-lg">
              <p className="landing-kicker text-[#b05a3c]">SEM GRANDES PROMESSAS</p>
              <h2 className="serif mt-6 text-4xl leading-[.98] text-[#382319] sm:text-5xl">7 dias para reparar no que importa e 30 dias para transformar a relação.</h2>
              <p className="mt-6 text-base leading-relaxed text-[#6d5949] sm:text-lg">O TuAmor existe para tirar o cuidado do campo da intenção e trazer para perto. Sem esperar uma crise. Sem precisar acertar tudo.</p>
              <a href="#casinha" onClick={(e) => goToSection(e, "casinha")} className="mt-8 inline-flex items-center gap-2 border-b border-[#b86a4b] pb-1 text-sm font-semibold text-[#a34c34] transition hover:gap-3" data-testid="link-landing-how-it-works">Veja como a jornada funciona <ArrowRight className="h-4 w-4" /></a>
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

        <div id="casinha" className="bg-[#f7f0e5] px-5 py-14 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-[1440px]">
            <ProgressDemo />
          </div>
        </div>

        <section id="um-gesto" className="relative overflow-hidden py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <div>
              <p className="landing-kicker text-[#b05a3c]">SEIS LETRAS. MUITAS FORMAS DE CUIDAR.</p>
              <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl">Um gesto por dia, no seu tempo.</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-[#6d5949]">As seis dimensões do TuAmor dão ideias para estar presente sem transformar amor em tarefa. Escolha Tempo, União ou outra dimensão para explorar sugestões que cabem no seu dia.</p>
              <div className="mt-8 grid max-w-[360px] grid-cols-6 gap-2" role="tablist" aria-label="Dimensões de cuidado">
                {PILLARS.map((item, index) => <button key={item.l} type="button" role="tab" aria-selected={active === index} aria-label={`Ver micro-ações de ${item.name}`} onClick={() => { setActive(index); setActionIndex(0); }} className="grid h-11 w-11 place-items-center rounded-xl text-lg font-bold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237] sm:h-12 sm:w-12 sm:text-xl" style={{ background: active === index ? item.color : "#eee2d2", color: active === index ? item.ink : "#745e4c" }} data-testid={`button-landing-pillar-${item.l}`}>{item.l}</button>)}
              </div>
            </div>
            <motion.div key={`${active}-${actionIndex}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-[#382319] p-7 text-[#fff8ed] sm:min-h-[500px] sm:p-11">
              <span className="serif absolute -right-2 -top-14 text-[250px] leading-none opacity-[.08]" aria-hidden="true">{pillar.l}</span>
              <div className="relative flex h-full min-h-[330px] flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="mono text-[10px] uppercase tracking-[.18em]" style={{ color: pillar.color }}>UMA TAREFA PARA HOJE</p>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs text-[#e3d0bc]/80"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> {PILLAR_MINUTES[pillar.l] ?? 5} min</span>
                  </div>
                  <h3 className="serif mt-6 text-4xl leading-[1.02] text-[#e99e52] sm:text-5xl" data-testid="text-landing-pillar-name">{pillar.name}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#e3d0bc]/75 sm:text-base" data-testid="text-landing-pillar-meaning">{PILLAR_MEANINGS[pillar.l]}</p>
                  <p key={`${pillar.l}-${actionIndex}`} className="serif mt-5 max-w-xl text-4xl leading-[1.04] sm:text-5xl" aria-live="polite" data-testid="text-landing-micro-action">{currentAction}</p>
                </div>
                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <span className="flex items-center gap-3 text-xs text-[#e3d0bc]/70"><Heart className="h-4 w-4 text-[#e99e52]" aria-hidden="true" /> Pequena o bastante para caber na vida real.</span>
                  <button type="button" onClick={() => setActionIndex((index) => (index + 1) % actions.length)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e99e52]/70 px-4 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#e99e52]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e99e52]" data-testid="button-next-landing-action">
                    Outra sugestão <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#d45534] px-5 py-14 text-[#fff7eb] sm:px-10 sm:py-20">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mono text-[10px] uppercase tracking-[.18em] text-[#ffe2c7]/75">UMA JORNADA COM PÉ NO CHÃO</p>
              <p className="serif mt-4 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">Menos teoria para guardar. Mais cuidado para fazer.</p>
            </div>
            <a href="#lista" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#fff7eb]/50 px-6 text-sm font-semibold transition hover:bg-[#fff7eb] hover:text-[#a83e2b]">Quero receber novidades <ArrowRight className="h-4 w-4" /></a>
          </div>
        </section>

        <section id="lista" className="bg-[#382319] py-20 text-[#fff8ed] sm:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-[.85fr_1fr] lg:items-center lg:gap-20">
            <div>
              <p className="landing-kicker text-[#e5a36d]">A GENTE AVISA QUANDO CHEGAR</p>
              <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl">Uma casa acolhedora se constrói aos poucos.</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#e1d2c2]/75">O João-de-Barro sabe disso. O TuAmor também. Entre na lista para acompanhar a chegada e receber notícias, sem promessas inventadas.</p>
              <div className="mt-8 flex items-center gap-3 text-sm text-[#e1d2c2]/65"><span className="grid h-10 w-10 place-items-center rounded-full border border-[#e1d2c2]/20"><Heart className="h-4 w-4 text-[#e5a36d]" /></span> Seus dados ficam com a gente. Seu cuidado é seu.</div>
              <div className="mt-6 flex flex-wrap gap-3" aria-label="Disponibilidade nas lojas">
                <a href="#lista" aria-label="App Store — em breve; entre na lista de espera" className="inline-flex min-w-[180px] items-center gap-3 rounded-xl border border-[#fff8ed]/20 bg-[#fff8ed] px-4 py-3 text-[#382319] transition hover:border-[#e5a36d]" data-testid="link-app-store">
                  <SiApple className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span><span className="block text-sm font-semibold">App Store</span><span className="block text-[10px] text-[#a94f34]">Em breve · entrar na lista</span></span>
                </a>
                <a href="#lista" aria-label="Google Play — em breve; entre na lista de espera" className="inline-flex min-w-[180px] items-center gap-3 rounded-xl border border-[#fff8ed]/20 bg-[#fff8ed] px-4 py-3 text-[#382319] transition hover:border-[#e5a36d]" data-testid="link-google-play">
                  <SiGoogleplay className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span><span className="block text-sm font-semibold">Google Play</span><span className="block text-[10px] text-[#a94f34]">Em breve · entrar na lista</span></span>
                </a>
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-[#fff8ed]/15 bg-[#fff8ed]/[.06] p-5 sm:p-8">
              <p className="mono mb-5 text-[10px] uppercase tracking-[.17em] text-[#e5a36d]">Lista de espera TuAmor</p>
              <LeadForm source="landing" dark />
              <p className="mt-4 text-center text-[11px] text-[#e1d2c2]/50">Entrar na lista é grátis. WhatsApp é opcional.</p>
            </div>
          </div>
        </section>

        <section id="preco" className="relative overflow-hidden border-y border-[#e7d3bf] bg-[#eee0cd] py-24 sm:py-32">
          <div className="absolute inset-x-0 top-0 flex h-1.5">{PILLARS.map(p => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
          <div className="mx-auto max-w-5xl px-5 lg:px-10">
            <Reveal className="text-center">
              <h2 className="mx-auto max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] text-[#382319] sm:text-5xl">Cuidado que cabe na rotina. E no bolso.</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2 md:items-stretch">
              <Reveal className="flex">
                <div className="flex w-full flex-col rounded-[2rem] border border-[#d9cbb9] bg-[#fbf5eb] p-8 sm:p-10">
                  <p className="mono text-[10px] uppercase tracking-[.18em] text-[#876d55]">{PLAN_FREE.name}</p>
                  <p className="mt-4 text-5xl font-semibold tracking-[-.05em] text-[#382319]" data-testid="text-price-free">{PLAN_FREE.price}</p>
                  <ul className="mt-8 flex-1 space-y-3 text-left text-sm text-[#604b3d]">
                    {PLAN_FREE.items.map(text => <li key={text} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d9cbb9] text-[#5a4434]"><Check className="h-3 w-3" strokeWidth={3} /></span>{text}</li>)}
                  </ul>
                  <a href="#lista" className="mt-9 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#c9a98b] px-6 text-sm font-semibold text-[#a34c34] transition hover:bg-[#eee2d2]" data-testid="link-price-free-waitlist">{PLAN_FREE.cta} <ArrowRight className="h-4 w-4" /></a>
                </div>
              </Reveal>
              <Reveal delay={.1} className="flex">
                <div className="relative flex w-full flex-col rounded-[2rem] border-2 border-[#d62e2b] bg-gradient-to-b from-[#fff6e8] to-[#fbe7d0] p-8 shadow-[0_30px_70px_-30px_rgba(169,79,52,.45)] sm:p-10">
                  <span className="absolute -top-3.5 right-6 rounded-full bg-[#d62e2b] px-4 py-1.5 text-[11px] font-semibold text-[#fff7eb] shadow-lg">{PLAN_PREMIUM.badge}</span>
                  <p className="mono text-[10px] uppercase tracking-[.18em] text-[#a94f34]">{PLAN_PREMIUM.name}</p>
                  <div className="mt-4 flex items-baseline gap-2"><span className="text-5xl font-semibold tracking-[-.05em] text-[#b8432b] sm:text-6xl" data-testid="text-price">{PLAN_PREMIUM.price}</span><span className="text-lg font-medium text-[#a94f34]">/mês</span></div>
                  <p className="mt-2 text-sm text-[#9b8470]">Menos de um café por semana.</p>
                  <ul className="mt-8 flex-1 space-y-3 text-left text-sm text-[#604b3d]">
                    {PLAN_PREMIUM.items.map(text => <li key={text} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d45534] text-[#fff7eb]"><Check className="h-3 w-3" strokeWidth={3} /></span>{text}</li>)}
                  </ul>
                  <a href="#lista" className="mt-9 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#d45534] px-6 text-sm font-semibold text-[#fff7eb] transition hover:bg-[#b8432b]" data-testid="link-price-waitlist">{PLAN_PREMIUM.cta} <ArrowRight className="h-4 w-4" /></a>
                </div>
              </Reveal>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#6d5949]" data-testid="text-price-disclaimer">{PRICE_DISCLAIMER}</p>
          </div>
        </section>

        <section id="duvidas" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.7fr_1fr] lg:gap-24 lg:px-10">
            <Reveal>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#b56b43]">Antes de começar</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.05em] text-[#382319] sm:text-5xl">Dúvidas honestas.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-[#6b5849]">O TuAmor está em preparação. Veja o que já dá para contar.</p>
            </Reveal>
            <div className="divide-y divide-[#dfd2c1]">
              {FAQ_ITEMS.map(([question, answer]) => <details key={question} className="faq-item group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-[#382319] [&::-webkit-details-marker]:hidden" data-testid={`faq-${question.slice(0, 8).replaceAll(" ", "-")}`}>
                  {question}<span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d7c6b2] text-[#a94f34]"><span className="text-xl font-normal leading-none">+</span></span>
                </summary>
                <p className="max-w-2xl pt-3 pr-12 text-sm leading-relaxed text-[#735f4e]">{answer}</p>
              </details>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#d9cbb9] bg-[#f2e9dc]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-center gap-4"><a href="#topo" aria-label="Voltar ao início"><Logo size="sm" /></a><span className="text-xs text-[#806c59]">Cuidado em pequenos gestos.</span></div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#806c59]">
            <a href="#lista" className="hover:text-[#a94f34]">Lista de espera</a>
            <Link href="/demanda" className="hover:text-[#a94f34]" data-testid="link-landing-demanda">Fundadores</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
