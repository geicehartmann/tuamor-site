import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Clock3, Heart, Menu, X } from "lucide-react";
import "./_group.css";

const PILLARS = [
  { l: "T", name: "Tempo", color: "#F3C969", ink: "#332017", action: "Desligue o celular por 15 minutos e só converse. Sem pauta." },
  { l: "U", name: "União", color: "#E99E52", ink: "#332017", action: "Escolham juntos uma decisão pequena da semana: o jantar de sexta." },
  { l: "A", name: "Atenção", color: "#DC7844", ink: "#FFFBF4", action: 'Pergunte: "o que foi a melhor parte do seu dia?" e escute até o fim.' },
  { l: "M", name: "Memória", color: "#D45534", ink: "#FFFBF4", action: "Mande uma foto antiga de vocês com uma linha sobre aquele dia." },
  { l: "O", name: "Olhar", color: "#D62E2B", ink: "#FFFBF4", action: "Diga uma coisa específica que você admira nele(a) hoje. Específica." },
  { l: "R", name: "Recomeço", color: "#D81E28", ink: "#FFFBF4", action: "Retome aquela conversa que ficou pela metade. Com calma." },
];

function Logo({ small = false }: { small?: boolean }) {
  return <img src="/__mockup/images/tuamor-logo-horizontal.png" alt="Tuamor" className="h-auto" style={{ width: small ? 132 : 158 }} />;
}

function MockLeadForm() {
  const [submitted, setSubmitted] = useState(false);
  if (submitted) return <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-[#fff8ed]">Obrigado! Você está na lista de espera.</div>;

  return (
    <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
      <div className="grid gap-3 sm:grid-cols-2">
        <input required minLength={2} placeholder="Seu nome" className="h-12 w-full rounded-xl border border-white/15 bg-white/[.06] px-4 text-[15px] text-[#fff8ed] outline-none placeholder:text-[#e1d2c2]/45" />
        <input required type="email" placeholder="seu@email.com" className="h-12 w-full rounded-xl border border-white/15 bg-white/[.06] px-4 text-[15px] text-[#fff8ed] outline-none placeholder:text-[#e1d2c2]/45" />
      </div>
      <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#d81e28] font-semibold text-[#fff8ed] transition hover:bg-[#c01821]">Entrar na lista <ArrowRight className="h-4 w-4" /></button>
      <p className="text-center text-[11px] text-[#e1d2c2]/50">Prévia de layout — o formulário real continua no site.</p>
    </form>
  );
}

export function Current() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const pillar = PILLARS[active];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="tuamor-mockup min-h-screen overflow-x-hidden bg-[#f7f0e5] text-[#382319]">
      <header className="relative z-20 border-b border-[#d9cbb9]">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <a href="#topo" aria-label="Tuamor, início"><Logo /></a>
          <nav className="hidden items-center gap-8 text-sm text-[#725d4c] md:flex">
            <a href="#como-funciona" className="hover:text-[#c6442e]">Como funciona</a>
            <a href="#um-gesto" className="hover:text-[#c6442e]">Um gesto por dia</a>
            <a href="#lista" className="hover:text-[#c6442e]">Lista de espera</a>
          </nav>
          <a href="#como-funciona" className="hidden rounded-full border border-[#cdbba5] px-5 py-2.5 text-xs font-semibold text-[#654e3b] transition hover:border-[#bc5137] hover:text-[#bc5137] sm:inline-flex">Conheça o Tuamor</a>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-[#d9cbb9] md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && <nav className="grid gap-1 border-t border-[#d9cbb9] px-5 py-3 md:hidden">
          {[["Como funciona", "#como-funciona"], ["Um gesto por dia", "#um-gesto"], ["Lista de espera", "#lista"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm text-[#493629] hover:bg-[#eee2d2]">{label}</a>)}
        </nav>}
      </header>

      <main id="topo">
        <section className="landing-hero relative mx-auto max-w-[1440px] px-5 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-16">
          <div className="landing-orbit" aria-hidden="true" />
          <div className="relative grid min-h-[680px] items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
            <div className="relative z-10 max-w-[780px]">
              <p className="landing-kicker"><span className="h-2 w-2 rounded-full bg-[#d45534]" /> UM CUIDADO QUE CABE NO DIA</p>
              <h1 className="landing-title mt-8">Você faz a sua parte.<br /><span>O amor faz o resto.</span></h1>
              <p className="mt-8 max-w-[530px] text-lg leading-relaxed text-[#6d5949] sm:text-xl">Uma ideia simples para cuidar da relação no meio da vida real: um gesto possível, hoje. E outro amanhã.</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="#lista" className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#382319] px-7 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#563725]">Quero acompanhar de perto <ArrowRight className="h-4 w-4" /></a>
                <a href="#como-funciona" className="inline-flex h-12 items-center gap-2 text-sm font-semibold text-[#795f49] hover:text-[#c6442e]">Entender a ideia <ArrowDown className="h-4 w-4" /></a>
              </div>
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
                    <img src="/__mockup/images/tuamor-mascot.png" alt="João-de-Barro do Tuamor" className="relative z-10 w-[73%] drop-shadow-[0_18px_20px_rgba(58,34,20,.16)]" />
                  </div>
                  <div className="relative z-10 mx-auto -mt-2 max-w-[310px] rounded-2xl border border-[#d8c2a8] bg-[#fbf5eb] p-4 text-left shadow-[0_16px_36px_-28px_rgba(50,30,19,.5)]">
                    <div className="flex items-center justify-between">
                      <span className="mono text-[9px] uppercase tracking-[.16em] text-[#987856]">Uma micro-ação</span>
                      <span className="flex items-center gap-1 text-[10px] text-[#92775f]"><Clock3 className="h-3 w-3" /> 5 min</span>
                    </div>
                    <p className="serif mt-2 text-[23px] leading-tight text-[#493426]">Pergunte como foi o dia. Escute até o fim.</p>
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

        <section id="como-funciona" className="border-y border-[#d9cbb9] bg-[#efe4d3]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div className="max-w-lg">
              <p className="landing-kicker text-[#b05a3c]">SEM GRANDES PROMESSAS</p>
              <h2 className="serif mt-6 text-5xl leading-[.98] text-[#382319] sm:text-6xl">A relação também vive nos dias comuns.</h2>
              <p className="mt-6 text-base leading-relaxed text-[#6d5949] sm:text-lg">O Tuamor existe para tirar o cuidado do campo da intenção e trazer para perto. Sem esperar uma crise. Sem precisar acertar tudo.</p>
              <a href="#lista" className="mt-8 inline-flex items-center gap-2 border-b border-[#b86a4b] pb-1 text-sm font-semibold text-[#a34c34] transition hover:gap-3">Veja como a jornada funciona <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="grid gap-0 border-t border-[#cdbba5] sm:grid-cols-3 sm:border-l">
              {[
                ["01", "Olhe para o agora", "Um Raio-X breve ajuda a perceber seu ponto de partida. Sem nota e sem comparação."],
                ["02", "Escolha um gesto", "Uma ação pequena, concreta e conectada a uma dimensão de cuidado."],
                ["03", "Perceba o caminho", "Ao longo de 30 dias, observe sua própria experiência com curiosidade."],
              ].map(([number, title, text]) => <article key={number} className="border-b border-[#cdbba5] py-6 sm:border-l sm:px-7 sm:py-8">
                <span className="mono text-xs text-[#b16a49]">{number} / 03</span>
                <h3 className="mt-7 text-2xl font-semibold tracking-[-.04em]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#735e4c]">{text}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="um-gesto" className="relative overflow-hidden py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <div>
              <p className="landing-kicker text-[#b05a3c]">SEIS LETRAS. MUITAS FORMAS DE CUIDAR.</p>
              <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl">Um gesto pode mudar o tom do dia.</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-[#6d5949]">As seis dimensões do Tuamor dão ideias para estar presente sem transformar amor em tarefa. Escolha uma letra para ver um exemplo.</p>
              <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Dimensões de cuidado">
                {PILLARS.map((item, index) => <button key={item.l} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className="grid h-12 w-12 place-items-center rounded-xl text-lg font-bold transition-transform hover:-translate-y-1" style={{ background: active === index ? item.color : "#eee2d2", color: active === index ? item.ink : "#745e4c" }}>{item.l}</button>)}
              </div>
            </div>
            <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative min-h-[310px] overflow-hidden rounded-[2rem] bg-[#382319] p-7 text-[#fff8ed] sm:p-11">
              <span className="serif absolute -right-2 -top-14 text-[250px] leading-none opacity-[.08]" aria-hidden="true">{pillar.l}</span>
              <div className="relative flex h-full min-h-[250px] flex-col justify-between">
                <div>
                  <p className="mono text-[10px] uppercase tracking-[.18em]" style={{ color: pillar.color }}>{pillar.name} · UMA IDEIA PARA HOJE</p>
                  <p className="serif mt-8 max-w-xl text-4xl leading-[1.04] sm:text-5xl">{pillar.action}</p>
                </div>
                <div className="mt-10 flex items-center gap-3 text-xs text-[#e3d0bc]/70"><Heart className="h-4 w-4 text-[#e99e52]" /> Pequena o bastante para caber na vida real.</div>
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
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#e1d2c2]/75">O João-de-Barro sabe disso. O Tuamor também. Entre na lista para acompanhar a chegada e receber notícias, sem promessas inventadas.</p>
              <div className="mt-8 flex items-center gap-3 text-sm text-[#e1d2c2]/65"><span className="grid h-10 w-10 place-items-center rounded-full border border-[#e1d2c2]/20"><Heart className="h-4 w-4 text-[#e5a36d]" /></span> Seus dados ficam com a gente. Seu cuidado é seu.</div>
            </div>
            <div className="rounded-[1.8rem] border border-[#fff8ed]/15 bg-[#fff8ed]/[.06] p-5 sm:p-8">
              <p className="mono mb-5 text-[10px] uppercase tracking-[.17em] text-[#e5a36d]">Lista de espera Tuamor</p>
              <MockLeadForm />
              <p className="mt-4 text-center text-[11px] text-[#e1d2c2]/50">Entrar na lista é grátis. WhatsApp é opcional.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#d9cbb9] bg-[#f2e9dc]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-center gap-4"><a href="#topo" aria-label="Voltar ao início"><Logo small /></a><span className="text-xs text-[#806c59]">Cuidado em pequenos gestos.</span></div>
          <a href="#lista" className="text-xs text-[#806c59] hover:text-[#a94f34]">Lista de espera</a>
        </div>
      </footer>
    </div>
  );
}
