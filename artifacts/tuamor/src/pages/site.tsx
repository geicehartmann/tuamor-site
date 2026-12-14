import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowLeft, ArrowRight, Check, Clock3, Heart,
  LockKeyhole, Menu, MessageCircle, Smartphone, Sparkles, X,
} from "lucide-react";
import { PILLARS } from "@/lib/brand";
import { LeadForm } from "@/components/lead-form";
import { Logo } from "@/components/wordmark";
import { setPageMetadata } from "@/lib/metadata";

const ease = [0.22, 1, 0.36, 1] as const;
const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const steps = [
  { num: "01", title: "Entenda o seu ponto de partida", text: "Um Raio-X de 12 perguntas ajuda a olhar para a relação como ela está hoje. Sem nota, sem julgamento.", icon: Sparkles },
  { num: "02", title: "Receba um gesto possível", text: "Uma micro-ação objetiva por dia, conectada a uma das seis dimensões do Tuamor.", icon: Heart },
  { num: "03", title: "Faça no seu tempo", text: "Pequena o bastante para caber num dia comum. Feita por você, com intenção.", icon: Clock3 },
  { num: "04", title: "Repare no que mudou", text: "Ao longo de 30 dias, registre como você percebe a relação e compare seu próprio caminho.", icon: MessageCircle },
];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65, ease, delay }} className={className}>
      {children}
    </motion.div>
  );
}

function PhonePreview() {
  const [active, setActive] = useState(2);
  const [complete, setComplete] = useState(false);
  const [reaction, setReaction] = useState("");
  const pillar = PILLARS[active];
  useEffect(() => { setComplete(false); setReaction(""); }, [active]);

  return (
    <div className="relative mx-auto w-full max-w-[350px]">
      <div className="absolute -inset-10 rounded-full bg-[#e8b87a]/25 blur-3xl" />
      <div className="relative rounded-[2.6rem] bg-[#382319] p-[10px] soft-shadow ring-1 ring-[#382319]/20">
        <div className="min-h-[500px] rounded-[2rem] bg-[#fffaf1] p-5 flex flex-col">
          <div className="flex justify-between items-center">
            <span className="mono text-[10px] tracking-[.16em] text-[#806d5f]">TUAMOR · DIA {active + 1}</span>
            <span className="w-16 h-1.5 rounded-full bg-[#e8dfd2]" />
            <span className="text-[10px] text-[#806d5f]">30 dias</span>
          </div>
          <div className="mt-7 flex gap-1.5" role="tablist" aria-label="Dimensões do Tuamor">
            {PILLARS.map((item, index) => (
              <button key={item.l} type="button" role="tab" aria-selected={active === index} aria-label={`Ver ${item.name}`} onClick={() => setActive(index)} data-testid={`button-preview-pillar-${item.l}`}
                className="h-9 flex-1 rounded-lg text-sm font-bold transition-transform hover:-translate-y-0.5"
                style={{ background: active === index ? item.color : "#f0e8dc", color: active === index ? item.ink : "#76685c" }}>
                {item.l}
              </button>
            ))}
          </div>
          <motion.div key={active} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .3 }} className="mt-9 flex-1">
            <p className="mono text-[10px] uppercase tracking-[.16em]" style={{ color: pillar.color }}>MICRO-AÇÃO · {pillar.name}</p>
            <h3 className="mt-4 text-[25px] leading-[1.13] font-semibold tracking-[-.035em] text-[#382319]">{pillar.action}</h3>
            <div className="mt-5 flex items-center gap-2 text-xs text-[#887666]"><Clock3 className="w-3.5 h-3.5" /> Um gesto para hoje</div>
          </motion.div>
          {!complete ? (
            <button type="button" onClick={() => setComplete(true)} data-testid="button-preview-done" className="h-12 rounded-xl bg-[#382319] text-[#fffaf1] font-semibold hover:bg-[#543827] transition-colors">Fiz isso</button>
          ) : (
            <div className="animate-in fade-in">
              <p className="text-sm font-semibold mb-2 text-[#382319]">Como foi para você?</p>
              <div className="grid grid-cols-3 gap-2">
                {["Foi bom", "Foi difícil", "Ainda não"].map((label) => (
                  <button type="button" key={label} onClick={() => setReaction(label)} data-testid={`button-preview-reaction-${label}`} className="rounded-lg border border-[#e5d7c5] py-2 text-[11px] hover:border-[#b76a47]" style={reaction === label ? { background: pillar.color, borderColor: pillar.color, color: pillar.ink } : { color: "#604b3d" }}>{label}</button>
                ))}
              </div>
              <p className="mt-3 h-4 text-xs text-[#887666]">{reaction ? "Registrado no seu percurso de hoje." : "Sua resposta fica com você."}</p>
            </div>
          )}
        </div>
      </div>
      <img src={assetUrl("tuamor-mascot.png")} alt="João-de-Barro do Tuamor cuidando da sua casinha" className="absolute -bottom-12 -left-14 hidden sm:block w-36 drop-shadow-[0_12px_20px_rgba(49,30,18,.2)]" />
    </div>
  );
}

function LetterJourney() {
  const [selected, setSelected] = useState(0);
  const selectedPillar = PILLARS[selected];
  return (
    <div className="rounded-[2rem] border border-[#dacbb8] bg-[#fffaf1] p-5 sm:p-8 soft-shadow">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="As seis dimensões">
        {PILLARS.map((p, i) => (
          <button key={p.l} type="button" role="tab" aria-selected={selected === i} onClick={() => setSelected(i)} data-testid={`button-letter-${p.l}`}
            className="w-12 h-12 rounded-xl grid place-items-center text-lg font-bold transition-all hover:-translate-y-0.5"
            style={{ background: selected === i ? p.color : "#f2e9dc", color: selected === i ? p.ink : "#735f4e" }}>{p.l}</button>
        ))}
      </div>
      <motion.div key={selected} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }} className="mt-7 grid sm:grid-cols-[100px_1fr] gap-4 items-start">
        <span className="serif italic text-[88px] leading-[.8]" style={{ color: selectedPillar.color }}>{selectedPillar.l}</span>
        <div>
          <p className="mono text-[10px] uppercase tracking-[.18em] text-[#8f7864]">UMA DAS SEIS DIMENSÕES</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight text-[#382319]">{selectedPillar.name}</h3>
          <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[#665548]">{selectedPillar.action}</p>
          <p className="mt-5 text-xs text-[#8f7864]">Toque em outra letra para conhecer a próxima dimensão.</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    setPageMetadata(
      "Nossa história — Tuamor",
      "Conheça o propósito, o método e os princípios do Tuamor: uma jornada de pequenos gestos para cuidar da relação.",
    );
  }, []);
  return (
    <div className="tuamor-shell grain min-h-[100dvh] overflow-x-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d9cbb9]/70 bg-[#f8f1e6]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <Link href="/" aria-label="Voltar à página inicial" data-testid="link-logo-home"><Logo size="md" /></Link>
          <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#6d5b4b] md:flex">
            <a href="#metodo" className="hover:text-[#d45534]">O método</a>
            <a href="#dimensoes" className="hover:text-[#d45534]">As seis letras</a>
            <a href="#jornada" className="hover:text-[#d45534]">30 dias</a>
            <a href="#preco" className="hover:text-[#d45534]">Preço</a>
          </nav>
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-full border border-[#d9cbb9] px-3 py-2.5 text-xs font-semibold text-[#725b47] transition hover:border-[#b56b43] hover:text-[#a94f34] sm:px-4" data-testid="link-site-landing">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="lg:hidden">Início</span>
            <span className="hidden lg:inline">Voltar à página inicial</span>
          </Link>
          <a href="#lista" data-testid="link-header-waitlist" className="hidden rounded-full bg-[#382319] px-5 py-3 text-xs font-semibold text-[#fff8ed] transition hover:bg-[#563725] sm:inline-flex">Quero conhecer</a>
          <button type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-[#d9cbb9] text-[#382319] md:hidden" data-testid="button-mobile-menu">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
        {menuOpen && <nav className="grid gap-1 border-t border-[#d9cbb9] bg-[#f8f1e6] px-5 py-4 md:hidden">
          {[["O método", "#metodo"], ["As seis letras", "#dimensoes"], ["30 dias", "#jornada"], ["Preço", "#preco"], ["Entrar na lista", "#lista"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm text-[#493629] hover:bg-[#ede0cf]">{label}</a>)}
          <Link href="/" onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-[#a94f34]" data-testid="link-site-landing-mobile">Voltar à página inicial do Tuamor</Link>
        </nav>}
      </header>

      <main>
        <section id="inicio" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div className="paper-grid absolute inset-0 -z-10 opacity-40" />
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1fr_.9fr] lg:px-10">
            <div>
              <Reveal>
                <p className="mono flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-[#866d58]"><span className="h-2 w-2 rounded-full bg-[#d45534]" /> Uma ideia prática para cuidar da relação</p>
                <h1 className="mt-7 max-w-[760px] text-[clamp(3.3rem,7.1vw,6.7rem)] font-semibold leading-[.91] tracking-[-.065em] text-[#382319]" data-testid="text-hero-headline">
                  Você faz a sua parte.<br /><span className="serif font-normal italic tracking-[-.04em] text-[#d45534]">O amor faz o resto.</span>
                </h1>
                <p className="mt-7 max-w-[520px] text-lg leading-relaxed text-[#6a5748] sm:text-xl">Um gesto pequeno por dia. Um jeito mais intencional de cuidar do que vocês constroem juntos.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a href="#lista" className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#382319] px-7 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#563725]" data-testid="link-hero-waitlist">Quero saber quando chegar <ArrowRight className="h-4 w-4" /></a>
                  <a href="#metodo" className="inline-flex h-14 items-center justify-center gap-2 px-4 text-sm font-semibold text-[#745e4c] hover:text-[#d45534]">Entenda como funciona <ArrowDown className="h-4 w-4" /></a>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#856f5c]">
                  <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#b56b43]" /> Micro-ações para a vida real</span>
                  <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#b56b43]" /> Jornada de 30 dias</span>
                </div>
              </Reveal>
            </div>
            <Reveal delay={.13} className="relative">
              <div className="absolute -right-8 top-2 hidden h-28 w-28 rounded-full border border-[#d45534]/25 lg:block" />
              <PhonePreview />
              <p className="mt-16 text-center text-xs tracking-wide text-[#856f5c]">Uma prévia interativa de uma micro-ação Tuamor</p>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#382319] py-7 text-[#fff8ed]" aria-label="As seis dimensões do Tuamor">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-4 px-5 lg:justify-between lg:px-10">
            <span className="mono text-[10px] uppercase tracking-[.18em] text-[#e1cbb1]/60">Cuidado que se pratica</span>
            {PILLARS.map(p => <span key={p.l} className="flex items-center gap-2.5 text-sm font-medium"><b className="grid h-8 w-8 place-items-center rounded-lg text-xs" style={{ background: p.color, color: p.ink }}>{p.l}</b>{p.name}</span>)}
          </div>
        </section>

        <section id="intencao" className="py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.85fr_1fr] lg:gap-24 lg:px-10">
            <Reveal className="relative">
              <div className="absolute -left-5 -top-8 h-32 w-32 rounded-full bg-[#efdbbe] opacity-70" />
              <div className="relative rounded-[2rem] bg-[#eee0cb] p-8 sm:p-11">
                <p className="mono text-[10px] uppercase tracking-[.18em] text-[#956b4a]">A intenção</p>
                <h2 className="serif mt-6 max-w-sm text-5xl leading-[1.02] text-[#382319] sm:text-6xl">Amor também é aquilo que a gente pratica.</h2>
                <img src={assetUrl("tuamor-mascot.png")} alt="João-de-Barro construindo sua casinha, símbolo do cuidado cotidiano" className="ml-auto mt-6 w-36 sm:w-44" />
              </div>
            </Reveal>
            <Reveal delay={.12} className="flex flex-col justify-center">
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#b56b43]">Por que existe o Tuamor</p>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-[-.045em] text-[#382319] sm:text-5xl">Não precisa esperar uma crise para prestar atenção.</h2>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#6b5849]">A rotina ocupa espaço. As conversas ficam para depois, os gestos viram exceção. O Tuamor nasce para transformar cuidado em algo simples de começar: uma ação concreta, hoje, feita por você.</p>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#6b5849]">Não é uma promessa de relação perfeita nem uma lista de tarefas para o casal. É um convite para notar, escolher e agir um pouco de cada vez.</p>
              <a href="#dimensoes" className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#a94f34] hover:gap-3 transition-all">Conheça as seis letras <ArrowRight className="h-4 w-4" /></a>
            </Reveal>
          </div>
        </section>

        <section id="metodo" className="border-y border-[#dfd2c1] bg-[#f2e9dc] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#b56b43]">Um percurso simples</p>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.03] tracking-[-.05em] text-[#382319] sm:text-6xl">Menos teoria para guardar. Mais cuidado para fazer.</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#6b5849]">O Tuamor propõe uma sequência leve: começar com clareza, escolher um gesto e perceber o caminho com curiosidade.</p>
            </Reveal>
            <div className="mt-16 grid gap-x-10 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return <Reveal key={step.num} delay={i * .07} className="border-t border-[#cbb9a4] py-6 lg:py-7">
                  <div className="flex items-center justify-between">
                    <span className="mono text-xs text-[#a17857]">{step.num} / 04</span>
                    <Icon className="h-5 w-5 text-[#b56b43]" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-7 max-w-[230px] text-2xl font-semibold leading-tight tracking-[-.03em] text-[#382319]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#735f4e]">{step.text}</p>
                </Reveal>;
              })}
            </div>
          </div>
        </section>

        <section id="dimensoes" className="py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1fr] lg:items-center lg:gap-24 lg:px-10">
            <Reveal>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#b56b43]">T · U · A · M · O · R</p>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-.05em] text-[#382319] sm:text-6xl">Seis letras. Seis maneiras de estar presente.</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#6b5849]">Cada letra abre uma dimensão de cuidado. Toque para ver um exemplo de ação que pode fazer parte da jornada.</p>
              <div className="mt-8 flex items-center gap-3 text-xs text-[#826b57]"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#efe0cd]"><Sparkles className="h-4 w-4 text-[#b56b43]" /></span>As ações são pequenas por um motivo: precisam caber na vida como ela é.</div>
            </Reveal>
            <Reveal delay={.12}><LetterJourney /></Reveal>
          </div>
        </section>

        <section id="jornada" className="bg-[#382319] py-24 text-[#fff8ed] sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_.8fr] lg:items-center lg:px-10">
            <Reveal>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#e1a26b]">Olhar sem julgamento</p>
              <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] sm:text-6xl">Trinta dias para perceber o seu próprio caminho.</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#e1d2c2]/75">O ponto não é medir quem ama mais. É criar um momento para refletir sobre como você percebe a relação no começo e depois de praticar novos gestos.</p>
              <div className="mt-9 flex items-start gap-4 border-l border-[#d45534] pl-5">
                <LockKeyhole className="mt-1 h-5 w-5 shrink-0 text-[#e1a26b]" />
                <p className="max-w-md text-sm leading-relaxed text-[#e1d2c2]/70">Seu percurso é pessoal. O que você registra é seu; compartilhar com seu par fica a seu critério.</p>
              </div>
            </Reveal>
            <Reveal delay={.12} className="relative">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-[#d45534]/10 blur-2xl" />
              <div className="relative rounded-[2rem] border border-[#e7d4c1]/15 bg-[#fff8ed]/[.06] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="mono text-[10px] uppercase tracking-[.17em] text-[#e1d2c2]/60">Seu percurso</span>
                  <span className="mono text-xs text-[#e1a26b]">DIA 01 — 30</span>
                </div>
                <div className="mt-8 grid grid-cols-10 gap-2">
                  {Array.from({ length: 30 }, (_, i) => <span key={i} className="aspect-square rounded-md border border-[#e1d2c2]/15" style={i < 9 ? { background: PILLARS[i % 6].color, borderColor: PILLARS[i % 6].color, opacity: .88 } : undefined} />)}
                </div>
                <div className="mt-8 border-t border-[#e1d2c2]/15 pt-6">
                  <p className="text-sm text-[#e1d2c2]/60">Uma prática por dia.</p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <p className="text-2xl font-semibold tracking-tight">Um mês de atenção.</p>
                    <span className="serif italic text-5xl text-[#e1a26b]">30</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-[1fr_auto] sm:items-center lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#b56b43]">Um lembrete de casa</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#382319] sm:text-4xl">O João-de-Barro constrói aos poucos. A relação também merece cuidado cotidiano.</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-[#6b5849]">Nosso personagem lembra que uma casa acolhedora não aparece pronta. Ela se constrói com presença, atenção e pequenos gestos repetidos.</p>
            </Reveal>
            <Reveal delay={.1} className="flex justify-center">
              <img src={assetUrl("tuamor-mascot.png")} alt="João-de-Barro Tuamor, personagem que representa a construção cuidadosa do vínculo" className="w-44 drop-shadow-[0_15px_25px_rgba(49,30,18,.16)] sm:w-56" />
            </Reveal>
          </div>
        </section>

        <section id="preco" className="relative overflow-hidden border-y border-[#e7d3bf] bg-[#eee0cd] py-24 sm:py-32">
          <div className="absolute inset-x-0 top-0 flex h-1.5">{PILLARS.map(p => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_.84fr] lg:items-center lg:px-10">
            <Reveal>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#a56943]">Quando estiver disponível</p>
              <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] text-[#382319] sm:text-6xl">Cuidado que cabe na rotina. E no bolso.</h2>
              <div className="mt-9 flex items-baseline gap-3"><span className="text-6xl font-semibold tracking-[-.06em] text-[#382319] sm:text-7xl">R$ 9,90</span><span className="text-[#806c59]">/mês</span></div>
              <p className="serif mt-1 text-2xl italic text-[#a94f34]">Menos de um café por semana.</p>
              <ul className="mt-8 space-y-3 text-sm text-[#604b3d]">
                {["Comece grátis: Raio-X e primeira semana", "Pix ou cartão", "Cancele quando quiser"].map(text => <li key={text} className="flex items-center gap-3"><Check className="h-4 w-4 text-[#b56b43]" />{text}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={.12} className="relative rounded-[2rem] border border-[#d8c2aa] bg-[#fbf4e9] p-7 sm:p-9 soft-shadow">
              <img src={assetUrl("tuamor-mascot.png")} alt="" aria-hidden="true" className="absolute -right-4 -top-14 hidden w-28 sm:block" />
              <p className="mono text-[10px] uppercase tracking-[.18em] text-[#a56943]">O próximo passo começa por aqui</p>
              <h3 className="mt-4 max-w-sm text-3xl font-semibold leading-tight tracking-[-.035em] text-[#382319]">O Tuamor ainda está sendo preparado.</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#735f4e]">Entre na lista para acompanhar a chegada e receber notícias sobre o início da jornada.</p>
              <a href="#lista" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#382319] px-6 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#563725]" data-testid="link-price-waitlist">Entrar na lista <ArrowRight className="h-4 w-4" /></a>
            </Reveal>
          </div>
        </section>

        <section id="app" className="py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <Reveal className="flex flex-col gap-8 rounded-[2rem] bg-[#f3e9dc] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="max-w-xl">
                <p className="mono text-[10px] uppercase tracking-[.18em] text-[#a56943]">Aplicativo</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] text-[#382319]">Ainda não está nas lojas.</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#735f4e]">As versões para iPhone e Android estão marcadas como em breve. Enquanto isso, a lista de espera é o caminho.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {[["App Store", "iPhone"], ["Google Play", "Android"]].map(([store, platform]) => <a key={store} href="#lista" className="store-badge flex min-w-[158px] items-center gap-3 rounded-xl border border-[#d5c4af] bg-[#fbf4e9] px-4 py-3 transition hover:border-[#b9835c]" data-testid={`link-store-${platform.toLowerCase()}`}>
                  <Smartphone className="h-5 w-5 text-[#725b47]" />
                  <span><span className="block text-[10px] text-[#88715d]">{platform}</span><span className="block text-sm font-semibold text-[#382319]">{store}</span><span className="store-note block text-[10px] text-[#a94f34]">Em breve · entrar na lista</span></span>
                </a>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="duvidas" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.7fr_1fr] lg:gap-24 lg:px-10">
            <Reveal>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#b56b43]">Antes de começar</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.05em] text-[#382319] sm:text-5xl">Dúvidas honestas.</h2>
              <p className="mt-4 max-w-sm leading-relaxed text-[#6b5849]">O Tuamor está em preparação. Veja o que já dá para contar.</p>
            </Reveal>
            <div className="divide-y divide-[#dfd2c1]">
              {[
                ["O que é o Tuamor?", "Uma jornada de micro-ações diárias para ajudar você a cuidar da relação com mais intenção, organizada em seis dimensões e uma reflexão de 30 dias."],
                ["Preciso fazer as ações junto com meu par?", "As ações são propostas para você praticar. Seu percurso é pessoal; compartilhar o que registrou fica a seu critério."],
                ["O Tuamor já pode ser baixado?", "Ainda não. O aplicativo não está publicado. App Store e Google Play estão marcadas como “Em breve”; a lista de espera é o canal para acompanhar novidades."],
                ["Quanto vai custar?", "A comunicação atual prevê R$ 9,90 por mês, com Raio-X e primeira semana para começar grátis. Menos de um café por semana."],
                ["O Tuamor substitui terapia?", "Não. O Tuamor é uma ferramenta de apoio para o cuidado cotidiano e não substitui terapia. Em situação de violência, ligue 180 — gratuito e sigiloso."],
              ].map(([question, answer]) => <details key={question} className="faq-item group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-[#382319] [&::-webkit-details-marker]:hidden" data-testid={`faq-${question.slice(0, 8).replaceAll(" ", "-")}`}>
                  {question}<span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d7c6b2] text-[#a94f34]"><span className="text-xl font-normal leading-none">+</span></span>
                </summary>
                <p className="max-w-2xl pt-3 pr-12 text-sm leading-relaxed text-[#735f4e]">{answer}</p>
              </details>)}
            </div>
          </div>
        </section>

        <section id="lista" className="relative overflow-hidden bg-[#382319] py-20 text-[#fff8ed] sm:py-28">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#f6e9d7]/10" />
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#f6e9d7]/10" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.82fr_1fr] lg:items-center lg:gap-20 lg:px-10">
            <Reveal>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#e1a26b]">Lista de espera</p>
              <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] sm:text-6xl">Quando a gente cuida, alguma coisa começa.</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#e1d2c2]/75">Deixe seus dados para acompanhar a chegada do Tuamor. Sem promessa de lançamento inventada — a gente avisa quando houver novidade.</p>
              <div className="mt-8 flex items-center gap-3 text-sm text-[#e1d2c2]/65"><LockKeyhole className="h-4 w-4 text-[#e1a26b]" /> Seus dados ficam protegidos e não são compartilhados com seu par.</div>
            </Reveal>
            <Reveal delay={.1} className="rounded-[1.8rem] border border-[#fff8ed]/15 bg-[#fff8ed]/[.06] p-5 sm:p-8">
              <LeadForm source="hero" dark />
              <p className="mt-4 text-center text-[11px] text-[#e1d2c2]/50">Entrar na lista é grátis. Você pode deixar o WhatsApp em branco.</p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#f4ede2]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1fr_auto] md:items-center lg:px-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#inicio" aria-label="Voltar ao início" data-testid="link-footer-logo"><Logo size="sm" /></a>
            <span className="text-xs text-[#806c59]">Cuidado em pequenos gestos.</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[#806c59]">
            <a href="#metodo" className="hover:text-[#a94f34]">Como funciona</a>
            <a href="#duvidas" className="hover:text-[#a94f34]">Dúvidas</a>
            <Link href="/" className="font-semibold text-[#a94f34] hover:text-[#382319]" data-testid="link-site-landing-footer">Página inicial do Tuamor</Link>
            <Link href="/demanda" className="hover:text-[#a94f34]" data-testid="link-demanda">Fundadores</Link>
          </div>
          <p className="max-w-3xl text-[11px] leading-relaxed text-[#806c59] md:col-span-2">Tuamor não substitui terapia. Em situação de violência, ligue <strong className="text-[#493629]">180</strong> — gratuito e sigiloso.</p>
        </div>
      </footer>
    </div>
  );
}
