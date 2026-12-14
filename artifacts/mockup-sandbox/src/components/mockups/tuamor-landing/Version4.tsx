import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Clock3,
  Heart,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import "./_group.css";

const ACTIONS = [
  {
    category: "PRESENÇA",
    minutes: "5 min",
    text: "Pergunte como foi o dia. Escute até o fim.",
    note: "Um começo simples, sem precisar resolver nada.",
  },
  {
    category: "TEMPO",
    minutes: "15 min",
    text: "Deixe o celular de lado e conversem sem pauta.",
    note: "Às vezes, estar junto já é o gesto.",
  },
  {
    category: "MEMÓRIA",
    minutes: "2 min",
    text: "Envie uma foto antiga e conte o que lembra.",
    note: "Uma lembrança boa também abre conversa.",
  },
];

function Brand() {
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
      <div
        className="flex items-start gap-3 rounded-2xl border border-[#b8c6a9] bg-[#f1f4e9] p-4 text-left"
        role="status"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#dce7d0] text-[#53634a]">
          <Check className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-[#3e4937]">Você está na lista.</p>
          <p className="mt-1 text-xs leading-relaxed text-[#68745e]">
            Esta é uma prévia visual; o formulário real continua no site.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
      className="grid gap-2.5 sm:grid-cols-[1fr_1fr_auto]"
    >
      <label className="sr-only" htmlFor="v4-name">
        Seu nome
      </label>
      <input
        id="v4-name"
        required
        minLength={2}
        placeholder="Seu nome"
        className="h-12 min-w-0 rounded-xl border border-[#ded2c2] bg-white px-4 text-sm text-[#38271f] outline-none transition placeholder:text-[#9b8c7c] focus:border-[#b04a32] focus:ring-2 focus:ring-[#b04a32]/15"
      />
      <label className="sr-only" htmlFor="v4-email">
        Seu e-mail
      </label>
      <input
        id="v4-email"
        required
        type="email"
        placeholder="Seu e-mail"
        className="h-12 min-w-0 rounded-xl border border-[#ded2c2] bg-white px-4 text-sm text-[#38271f] outline-none transition placeholder:text-[#9b8c7c] focus:border-[#b04a32] focus:ring-2 focus:ring-[#b04a32]/15"
      />
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#a6422d] px-5 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#843522]"
      >
        Quero saber <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

export function Version4() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [actionIndex, setActionIndex] = useState(0);
  const action = ACTIONS[actionIndex];
  const nextAction = () => setActionIndex((current) => (current + 1) % ACTIONS.length);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="tuamor-mockup min-h-[100dvh] overflow-x-hidden bg-[#fbf7ef] text-[#38271f]">
      <header className="relative z-20 border-b border-[#e6dccd] bg-[#fbf7ef]">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-9">
          <a href="#inicio" aria-label="Tuamor, início">
            <Brand />
          </a>
          <nav className="hidden items-center gap-7 text-[13px] text-[#756454] md:flex">
            <a className="transition hover:text-[#a6422d]" href="#como">
              Como funciona
            </a>
            <a className="transition hover:text-[#a6422d]" href="#primeiro-gesto">
              Um primeiro gesto
            </a>
            <a className="transition hover:text-[#a6422d]" href="#lista">
              Lista de espera
            </a>
          </nav>
          <a
            href="#lista"
            className="hidden items-center gap-2 rounded-full bg-[#38271f] px-5 py-2.5 text-xs font-semibold text-[#fff8ed] transition hover:bg-[#a6422d] sm:inline-flex"
          >
            Receber novidades <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#dfd3c2] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="grid gap-1 border-t border-[#e6dccd] px-5 py-3 md:hidden">
            {[
              ["Como funciona", "#como"],
              ["Um primeiro gesto", "#primeiro-gesto"],
              ["Lista de espera", "#lista"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm text-[#554636] hover:bg-[#f0e7da]"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="inicio">
        <section className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-10 sm:px-9 sm:pb-24 sm:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
            <div className="max-w-[620px]">
              <p className="landing-kicker">
                <span className="h-2 w-2 rounded-full bg-[#b04a32]" />
                UMA IDEIA SIMPLES PARA A VIDA REAL
              </p>
              <h1 className="landing-title mt-7 !text-[clamp(3.1rem,6.5vw,6.6rem)]">
                Cuidar também pode ser <span>pequeno.</span>
              </h1>
              <p className="mt-7 max-w-[500px] text-base leading-relaxed text-[#6e5d4b] sm:text-lg">
                O Tuamor traz uma ideia de cuidado por dia, para você escolher o que faz sentido
                no seu ritmo — sem cobrança, nota ou julgamento.
              </p>
              <div className="mt-8 rounded-[1.5rem] border border-[#e4d9c9] bg-white/80 p-4 shadow-[0_20px_60px_-45px_rgba(56,39,31,.35)] sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.13em] text-[#a34b32]">
                  <Heart className="h-3.5 w-3.5" /> Acompanhe a chegada
                </div>
                <WaitlistForm />
                <p className="mt-3 text-[11px] leading-relaxed text-[#8a7865]">
                  O app está sendo preparado. Deixe seu contato para receber novidades.
                </p>
              </div>
              <a
                href="#como"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#806a54] transition hover:text-[#a6422d]"
              >
                Entender a proposta <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>

            <div
              id="primeiro-gesto"
              className="relative mx-auto w-full max-w-[490px] lg:justify-self-end"
            >
              <div className="absolute -inset-x-4 inset-y-8 rounded-[42%] bg-[#ead8bb] sm:-inset-x-10" />
              <div className="relative overflow-hidden rounded-[2rem] border border-[#e4d2b6] bg-[#f4e7d2] p-5 sm:rounded-[2.5rem] sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#fffaf1] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#765d45]">
                    <Sparkles className="h-3.5 w-3.5 text-[#b04a32]" /> UMA IDEIA PARA HOJE
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-[#866f56]">
                    <Clock3 className="h-3 w-3" /> {action.minutes}
                  </span>
                </div>
                <div className="mt-8 grid min-h-[340px] grid-cols-[.8fr_1.2fr] items-center gap-2 sm:min-h-[390px]">
                  <div className="relative z-10 -mr-6 self-end pb-4 sm:-mr-10">
                    <img
                      src="/__mockup/images/tuamor-mascot.png"
                      alt="João-de-Barro do Tuamor"
                      className="w-full drop-shadow-[0_16px_16px_rgba(58,34,20,.14)]"
                    />
                  </div>
                  <div className="rounded-[1.5rem] border border-[#dec8a9] bg-[#fffaf1] p-4 shadow-[0_18px_40px_-28px_rgba(56,39,31,.4)] sm:p-5">
                    <p className="mono text-[9px] tracking-[.14em] text-[#a34b32]">
                      {action.category} · UM GESTO POSSÍVEL
                    </p>
                    <p className="serif mt-4 text-[27px] leading-[1.04] text-[#402d22] sm:text-[32px]">
                      {action.text}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#806b55]">{action.note}</p>
                    <button
                      type="button"
                      onClick={nextAction}
                      className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d8c5aa] px-3.5 py-2 text-[11px] font-semibold text-[#8e422e] transition hover:border-[#a6422d] hover:bg-[#fbf1e2]"
                    >
                      Ver outra ideia <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#dfcdb2] pt-4">
                  <span className="text-[10px] text-[#806a53]">T · U · A · M · O · R</span>
                  <span className="text-[10px] font-semibold text-[#806a53]">Seu ritmo, seu caminho</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-3 border-t border-[#e3d8c8] pt-5 text-xs text-[#796854] sm:grid-cols-3">
            {[
              "Comece por você",
              "Um gesto de cada vez",
              "Sem perfeição como meta",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#a34b32]" /> {item}
              </span>
            ))}
          </div>
        </section>

        <section id="como" className="border-y border-[#e2d4bf] bg-[#f0e6d7]">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:px-9 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div className="max-w-md">
              <p className="landing-kicker text-[#a34b32]">SEM VIRAR MAIS UMA TAREFA</p>
              <h2 className="serif mt-5 text-5xl leading-[.98] text-[#38271f] sm:text-6xl">
                Cuidado que cabe no cotidiano.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#6e5d4b] sm:text-base">
                Uma jornada de 30 dias para experimentar pequenas ações, observar o que faz
                sentido e construir constância sem buscar perfeição.
              </p>
            </div>
            <div className="grid gap-0 border-t border-[#d7c5ad] sm:grid-cols-3 sm:border-l">
              {[
                ["01", "Perceba seu agora", "Um ponto de partida seu, sem nota e sem comparação."],
                ["02", "Escolha uma ideia", "Ações pequenas para adaptar ao seu dia."],
                ["03", "Siga no seu ritmo", "Uma jornada para observar o caminho, não cobrar resultado."],
              ].map(([number, title, text]) => (
                <article key={number} className="border-b border-[#d7c5ad] py-5 sm:border-l sm:px-6 sm:py-7">
                  <span className="mono text-[10px] text-[#a75a3b]">{number} / 03</span>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-.04em]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#735f4c]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1280px] gap-7 px-5 py-14 sm:px-9 sm:py-20 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="mono text-[10px] tracking-[.15em] text-[#a34b32]">O APP AINDA ESTÁ A CAMINHO</p>
            <p className="serif mt-3 max-w-3xl text-4xl leading-[1.03] text-[#38271f] sm:text-5xl">
              Um convite para cuidar sem esperar o momento perfeito.
            </p>
          </div>
          <a
            href="#lista"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#a6422d] px-5 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#843522]"
          >
            Quero acompanhar <ArrowRight className="h-4 w-4" />
          </a>
        </section>
      </main>

      <footer id="lista" className="border-t border-[#e2d8ca] bg-[#38271f] text-[#fff7e9]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-9 sm:px-9 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <a href="#inicio" aria-label="Voltar ao início">
              <Brand />
            </a>
            <p className="mt-3 text-xs text-[#e5d4bf]/70">Cuidado em pequenos gestos.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#e5d4bf]/75">
            <span>App Store · Em breve</span>
            <span aria-hidden="true">·</span>
            <span>Google Play · Em breve</span>
          </div>
        </div>
      </footer>
      <div className="bg-[#38271f] pb-5 text-center text-[10px] text-[#e5d4bf]/50">
        Versão 4 · Alternativa para comparação — formulário demonstrativo
      </div>
    </div>
  );
}
