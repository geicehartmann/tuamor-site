import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  Menu,
  X,
} from "lucide-react";
import "./_group.css";

const DAYS = [
  {
    day: "01",
    phase: "COMEÇO",
    title: "Repare no que já existe.",
    action: "Hoje, diga uma coisa pequena que você gostou de viver junto.",
    duration: "2 min",
    color: "#d55b3f",
  },
  {
    day: "06",
    phase: "PRESENÇA",
    title: "Abra espaço para escutar.",
    action: "Pergunte como foi a melhor parte do dia. Escute até o fim.",
    duration: "5 min",
    color: "#b86643",
  },
  {
    day: "14",
    phase: "MEMÓRIA",
    title: "Volte a um lugar bom.",
    action: "Mande uma foto antiga de vocês com uma linha sobre aquele dia.",
    duration: "3 min",
    color: "#a64c38",
  },
  {
    day: "22",
    phase: "CUIDADO",
    title: "Faça caber na vida real.",
    action: "Escolham juntos uma coisa simples para deixar a semana mais leve.",
    duration: "10 min",
    color: "#794c37",
  },
  {
    day: "30",
    phase: "CONTINUA",
    title: "Perceba o caminho.",
    action: "O que você quer levar destes dias para os próximos?",
    duration: "5 min",
    color: "#d55b3f",
  },
];

const PILLARS = [
  ["T", "Tempo", "#f1c66d"],
  ["U", "União", "#e99e52"],
  ["A", "Atenção", "#dc7844"],
  ["M", "Memória", "#d45534"],
  ["O", "Olhar", "#c53e31"],
  ["R", "Recomeço", "#a52f2e"],
];

function Logo() {
  return (
    <img
      src="/__mockup/images/tuamor-logo-horizontal.png"
      alt="Tuamor"
      className="h-auto w-[142px]"
    />
  );
}

function WaitlistForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="rounded-2xl border border-[#d7c6b0] bg-[#f7f0e5] p-6 text-center">
        <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#dce4d2] text-[#53634a]">
          <Check className="h-5 w-5" />
        </span>
        <p className="serif mt-3 text-2xl">Combinado.</p>
        <p className="mt-1 text-sm text-[#766656]">Você está na lista para acompanhar a chegada do Tuamor.</p>
      </div>
    );
  }
  return (
    <form
      className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <input
        required
        minLength={2}
        aria-label="Seu nome"
        placeholder="Seu nome"
        className="h-12 min-w-0 rounded-xl border border-[#d7c6b0] bg-[#fffaf1] px-4 text-sm outline-none transition focus:border-[#c65a3e] focus:ring-2 focus:ring-[#c65a3e]/15"
      />
      <input
        required
        type="email"
        aria-label="Seu e-mail"
        placeholder="seu@email.com"
        className="h-12 min-w-0 rounded-xl border border-[#d7c6b0] bg-[#fffaf1] px-4 text-sm outline-none transition focus:border-[#c65a3e] focus:ring-2 focus:ring-[#c65a3e]/15"
      />
      <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#39271e] px-5 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#5b3a29]">
        Quero acompanhar <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

export function JourneyLed() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(1);
  const selected = DAYS[activeDay];

  const selectDay = (index: number) => setActiveDay((index + DAYS.length) % DAYS.length);

  return (
    <div className="tuamor-mockup min-h-[100dvh] overflow-x-hidden bg-[#f7f0e5] text-[#39271e]">
      <header className="relative z-20 border-b border-[#d9cbb9]">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-9">
          <a href="#inicio" aria-label="Tuamor, início"><Logo /></a>
          <nav className="hidden items-center gap-8 text-[13px] text-[#735f4e] md:flex">
            <a href="#jornada" className="transition hover:text-[#c25238]">A jornada</a>
            <a href="#um-gesto" className="transition hover:text-[#c25238]">Um gesto por dia</a>
            <a href="#lista" className="transition hover:text-[#c25238]">Lista de espera</a>
          </nav>
          <a href="#lista" className="hidden rounded-full border border-[#cdbba5] px-5 py-2.5 text-xs font-semibold transition hover:border-[#c25238] hover:text-[#c25238] sm:inline-flex">Acompanhar o Tuamor</a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#d9cbb9] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="grid gap-1 border-t border-[#d9cbb9] px-5 py-3 md:hidden">
            {[["A jornada", "#jornada"], ["Um gesto por dia", "#um-gesto"], ["Lista de espera", "#lista"]].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm hover:bg-[#eee2d2]">{label}</a>
            ))}
          </nav>
        )}
      </header>

      <main id="inicio">
        <section className="relative mx-auto max-w-[1320px] px-5 pb-16 pt-10 sm:px-9 sm:pb-20 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <p className="landing-kicker"><span className="h-2 w-2 rounded-full bg-[#d45534]" /> 30 DIAS DE CUIDADO COTIDIANO</p>
              <h1 className="landing-title mt-7 text-[clamp(3.25rem,6.3vw,6.8rem)]">
                Você faz a sua parte.<br /><span>O amor faz o resto.</span>
              </h1>
              <p className="mt-7 max-w-[480px] text-lg leading-relaxed text-[#705d4c] sm:text-xl">
                Trinta dias. Um gesto possível de cada vez. Uma forma de trazer o cuidado para perto, no meio da vida como ela é.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#jornada" className="inline-flex h-13 min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#39271e] px-6 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#5b3a29]">
                  Conheça os 30 dias <ArrowDown className="h-4 w-4" />
                </a>
                <span className="text-xs text-[#907b65]">Pequeno não é pouco.</span>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#806c59]">
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#bc6845]" /> Sem nota ou comparação</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#bc6845]" /> Começa por você</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="relative mx-auto w-full max-w-[650px]"
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-[#d9c9b5] bg-[#eee1cf] p-5 sm:p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="mono text-[9px] tracking-[.19em] text-[#987856]">CADERNO DE JORNADA</p>
                    <p className="serif mt-2 text-3xl leading-none sm:text-4xl">Uma casa se faz aos poucos.</p>
                  </div>
                  <div className="hidden rounded-full border border-[#cbb69b] px-3 py-1.5 text-[10px] text-[#8c7258] sm:block">30 dias · no seu ritmo</div>
                </div>
                <div className="relative mt-8 grid grid-cols-[42px_1fr] gap-x-3 sm:grid-cols-[54px_1fr] sm:gap-x-5">
                  <div className="absolute bottom-6 left-[20px] top-6 w-px bg-[#c9b39b] sm:left-[26px]" />
                  <div className="relative z-10 flex flex-col justify-between py-2">
                    {DAYS.map((item, index) => (
                      <button
                        key={item.day}
                        onClick={() => selectDay(index)}
                        aria-label={`Ver dia ${item.day}: ${item.phase.toLowerCase()}`}
                        aria-pressed={activeDay === index}
                        className={`grid h-10 w-10 place-items-center rounded-full border text-[10px] font-semibold transition duration-200 sm:h-[52px] sm:w-[52px] ${activeDay === index ? "scale-105 border-[#d45534] bg-[#d45534] text-[#fff8ed] shadow-[0_5px_14px_rgba(150,70,44,.2)]" : "border-[#c9b39b] bg-[#eee1cf] text-[#8c7258] hover:border-[#d45534] hover:text-[#b34834]"}`}
                      >
                        {item.day}
                      </button>
                    ))}
                  </div>
                  <div className="min-h-[322px] rounded-[1.5rem] bg-[#fbf6ed] p-5 shadow-[0_18px_35px_-28px_rgba(55,35,22,.45)] sm:min-h-[350px] sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="mono text-[9px] tracking-[.18em]" style={{ color: selected.color }}>{selected.phase} · DIA {selected.day}</span>
                      <span className="flex items-center gap-1 text-[10px] text-[#987e63]"><Clock3 className="h-3 w-3" /> {selected.duration}</span>
                    </div>
                    <motion.div key={selected.day} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
                      <h2 className="serif mt-8 max-w-[390px] text-[2.3rem] leading-[.98] text-[#432e22] sm:text-[3.25rem]">{selected.title}</h2>
                      <p className="mt-5 max-w-[410px] text-sm leading-relaxed text-[#745f4d] sm:text-base">{selected.action}</p>
                    </motion.div>
                    <div className="mt-7 flex items-center justify-between border-t border-[#e6d9c8] pt-4">
                      <span className="text-[10px] text-[#9b826b]">Uma ideia simples para hoje</span>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => selectDay(activeDay - 1)} aria-label="Dia anterior" className="grid h-8 w-8 place-items-center rounded-full border border-[#ddcbb5] transition hover:bg-[#eee1cf]"><ChevronLeft className="h-4 w-4" /></button>
                        <button type="button" onClick={() => selectDay(activeDay + 1)} aria-label="Próximo dia" className="grid h-8 w-8 place-items-center rounded-full border border-[#ddcbb5] transition hover:bg-[#eee1cf]"><ChevronRight className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#d8c5ae] pt-4">
                  <span className="mono text-[9px] tracking-[.16em] text-[#8a7057]">UM GESTO. DEPOIS OUTRO.</span>
                  <span className="text-[10px] text-[#8a7057]">01 <span className="mx-1 text-[#c4a98b]">/</span> 30</span>
                </div>
              </div>
              <div className="absolute -right-1 top-8 hidden w-[118px] rotate-3 rounded-[45%] border border-[#c5a580] bg-[#f2e6d5] p-4 text-center sm:block">
                <img src="/__mockup/images/tuamor-mascot.png" alt="João-de-Barro do Tuamor" className="mx-auto w-[74px]" />
                <p className="mono mt-1 text-[8px] tracking-[.1em] text-[#80664f]">CONSTRUIR É CUIDAR</p>
              </div>
            </motion.div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-[#d9cbb9] pt-4 text-[9px] uppercase tracking-[.16em] text-[#927b64] sm:mt-16">
            <span>Uma jornada de pequenos gestos</span><span className="hidden sm:block">T · U · A · M · O · R</span>
          </div>
        </section>

        <section id="jornada" className="border-y border-[#d9cbb9] bg-[#eee4d5]">
          <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-9 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
              <div className="max-w-md">
                <p className="landing-kicker text-[#b05a3c]">UM CAMINHO, NÃO UMA META</p>
                <h2 className="serif mt-6 text-5xl leading-[.95] sm:text-6xl">Trinta dias para reparar no que importa.</h2>
                <p className="mt-6 leading-relaxed text-[#705d4c]">Não é sobre fazer tudo certo. É sobre abrir pequenas pausas para a atenção, o tempo e a conversa aparecerem nos dias comuns.</p>
                <p className="mt-5 text-sm leading-relaxed text-[#806c59]">O Tuamor acompanha essa prática com ideias diárias e um jeito simples de perceber como você está vivendo esse cuidado.</p>
              </div>
              <div className="relative">
                <div className="absolute left-[19px] top-4 hidden h-[calc(100%-2rem)] w-px bg-[#cbb89f] sm:block" />
                {[
                  ["01", "Comece pelo agora", "Um Raio-X breve ajuda você a perceber seu ponto de partida. Sem nota e sem comparação."],
                  ["02", "Receba uma ideia por dia", "Uma ação pequena e concreta para experimentar, escolhida entre diferentes dimensões do cuidado."],
                  ["03", "Observe o seu caminho", "Ao longo de 30 dias, perceba o que fez sentido para você. No seu tempo, sem cobrança."],
                ].map(([number, title, body]) => (
                  <article key={number} className="relative grid gap-3 border-t border-[#cdbba5] py-6 sm:grid-cols-[40px_1fr] sm:gap-6 sm:py-7">
                    <span className="mono z-10 grid h-10 w-10 place-items-center rounded-full border border-[#cbb89f] bg-[#eee4d5] text-[10px] text-[#ac6244]">{number}</span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-.035em] sm:text-2xl">{title}</h3>
                      <p className="mt-2 max-w-[520px] text-sm leading-relaxed text-[#735e4c]">{body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="um-gesto" className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-9 sm:py-24 lg:grid-cols-[.78fr_1.22fr] lg:items-center lg:gap-20">
          <div>
            <p className="landing-kicker text-[#b05a3c]">SEIS DIMENSÕES DE CUIDADO</p>
            <h2 className="mt-6 max-w-[480px] text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-5xl">Não precisa ser grandioso para fazer diferença.</h2>
            <p className="mt-5 max-w-[460px] leading-relaxed text-[#705d4c]">As letras de Tuamor abrem caminhos diferentes para cuidar. Escolha uma para ver uma ideia possível — sem transformar afeto em tarefa.</p>
            <div className="mt-7 flex flex-wrap gap-2" aria-label="Dimensões de cuidado">
              {PILLARS.map(([letter, name, color]) => (
                <button key={letter} type="button" onClick={() => setActiveDay(Number(letter.charCodeAt(0) % DAYS.length))} className="group inline-flex items-center gap-2 rounded-full border border-[#d8c5ae] bg-[#f3eadc] px-3.5 py-2 text-xs transition hover:-translate-y-0.5 hover:border-[#bc7555]">
                  <span className="grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold" style={{ backgroundColor: color, color: "#fff8ed" }}>{letter}</span>{name}
                </button>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#39271e] p-7 text-[#fff8ed] sm:p-10">
            <span className="serif absolute -right-4 -top-12 text-[240px] leading-none text-[#fff8ed]/[.06]" aria-hidden="true">T</span>
            <div className="relative">
              <p className="mono text-[9px] tracking-[.18em] text-[#e8a16f]">UM GESTO PARA HOJE · 5 MIN</p>
              <p className="serif mt-8 max-w-[560px] text-4xl leading-[1.02] sm:text-5xl">Pergunte como foi a melhor parte do dia. Escute até o fim.</p>
              <div className="mt-9 flex items-center gap-3 border-t border-white/15 pt-5 text-xs text-[#e1d2c2]/75">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20"><Heart className="h-4 w-4 text-[#e8a16f]" /></span>
                Uma ideia curta, para caber na vida real.
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#d45534] px-5 py-12 text-[#fff7eb] sm:px-9 sm:py-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-7 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mono text-[9px] uppercase tracking-[.2em] text-[#ffe2c7]/80">PEQUENO NÃO É POUCO</p>
              <p className="serif mt-4 max-w-3xl text-4xl leading-[1.02] sm:text-5xl">O cuidado não precisa esperar o momento perfeito.</p>
            </div>
            <a href="#lista" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#fff7eb]/55 px-5 text-sm font-semibold transition hover:bg-[#fff7eb] hover:text-[#a83e2b]">Quero acompanhar <ArrowRight className="h-4 w-4" /></a>
          </div>
        </section>

        <section id="lista" className="bg-[#e9dfd0] px-5 py-16 sm:px-9 sm:py-24">
          <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-center lg:gap-20">
            <div>
              <p className="landing-kicker text-[#b05a3c]">A GENTE AVISA QUANDO CHEGAR</p>
              <h2 className="serif mt-6 max-w-lg text-5xl leading-[.96] sm:text-6xl">A casa acolhedora se constrói aos poucos.</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-[#705d4c]">O Tuamor está sendo preparado. Entre na lista para acompanhar a chegada e receber novidades sobre essa jornada de cuidado cotidiano.</p>
              <div className="mt-6 flex items-center gap-3 text-xs text-[#806c59]"><Heart className="h-4 w-4 text-[#bd6845]" /> Sem promessas inventadas. Só notícias quando houver novidades.</div>
            </div>
            <div className="rounded-[1.7rem] border border-[#d7c6b0] bg-[#f2e9dc] p-5 sm:p-8">
              <p className="mono mb-5 text-[9px] tracking-[.17em] text-[#a35a3e]">LISTA DE ESPERA TUAMOR</p>
              <WaitlistForm />
              <p className="mt-4 text-center text-[10px] text-[#8c7761]">Prévia de layout · formulário demonstrativo, sem envio de dados.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#d9cbb9] bg-[#f2e9dc]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <a href="#inicio" aria-label="Voltar ao início"><Logo /></a>
          <span className="text-xs text-[#806c59]">Cuidado em pequenos gestos, no seu tempo.</span>
          <a href="#lista" className="text-xs text-[#806c59] transition hover:text-[#a94f34]">Lista de espera</a>
        </div>
      </footer>
    </div>
  );
}
