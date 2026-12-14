import { useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronRight, Clock3, Heart, Menu, RotateCw, X } from "lucide-react";
import "./_group.css";

const ACTIONS = [
  { label: "Atenção", time: "5 min", text: "Pergunte como foi o dia. Escute até o fim.", hint: "Presença também é deixar o outro terminar." },
  { label: "Tempo", time: "15 min", text: "Deixe o celular de lado e só converse. Sem pauta.", hint: "Um intervalo pequeno, inteiro de vocês." },
  { label: "União", time: "10 min", text: "Escolham juntos uma decisão pequena da semana.", hint: "O jantar de sexta já pode ser um começo." },
  { label: "Memória", time: "2 min", text: "Mande uma foto antiga de vocês com uma linha sobre aquele dia.", hint: "Uma lembrança boa também aproxima." },
  { label: "Olhar", time: "1 min", text: "Diga uma coisa específica que você admira hoje.", hint: "Específica. Daquelas que só você poderia notar." },
  { label: "Recomeço", time: "10 min", text: "Retome aquela conversa que ficou pela metade. Com calma.", hint: "Não precisa resolver tudo hoje." },
];

const PILLARS = [
  ["T", "Tempo"], ["U", "União"], ["A", "Atenção"],
  ["M", "Memória"], ["O", "Olhar"], ["R", "Recomeço"],
];

function Brand() {
  return <img src="/__mockup/images/tuamor-logo-horizontal.png" alt="Tuamor" className="h-auto w-[136px] sm:w-[154px]" />;
}

function WaitlistForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return <div className="rounded-2xl border border-[#b5c1a4] bg-[#edf0e4] p-5 text-[#374332]" role="status">
      <div className="flex items-center gap-2 font-semibold"><Check className="h-4 w-4" /> Você está na lista.</div>
      <p className="mt-1 text-sm text-[#63715d]">Quando o Tuamor chegar, a gente avisa por aqui.</p>
    </div>;
  }
  return <form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
    <label className="sr-only" htmlFor="appfirst-name">Seu nome</label>
    <input id="appfirst-name" required minLength={2} placeholder="Seu nome" className="h-12 min-w-0 rounded-xl border border-[#d6cbb8] bg-[#fffaf1] px-4 text-sm outline-none transition focus:border-[#b85a3e] focus:ring-2 focus:ring-[#b85a3e]/15" />
    <label className="sr-only" htmlFor="appfirst-email">Seu e-mail</label>
    <input id="appfirst-email" required type="email" placeholder="seu@email.com" className="h-12 min-w-0 rounded-xl border border-[#d6cbb8] bg-[#fffaf1] px-4 text-sm outline-none transition focus:border-[#b85a3e] focus:ring-2 focus:ring-[#b85a3e]/15" />
    <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#a63f2b] px-5 text-sm font-semibold text-[#fff7e9] transition hover:-translate-y-0.5 hover:bg-[#873321]">Quero saber <ArrowRight className="h-4 w-4" /></button>
  </form>;
}

export function AppFirst() {
  const [actionIndex, setActionIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const action = ACTIONS[actionIndex];
  const nextAction = () => setActionIndex((current) => (current + 1) % ACTIONS.length);
  const closeMenu = () => setMenuOpen(false);

  return <div className="tuamor-mockup min-h-[100dvh] overflow-x-hidden bg-[#f7f1e6] text-[#35291f]">
    <header className="relative z-20 border-b border-[#dfd4c2]">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-9">
        <a href="#inicio" aria-label="Tuamor, início"><Brand /></a>
        <nav className="hidden items-center gap-7 text-[13px] text-[#726352] md:flex">
          <a className="transition hover:text-[#a63f2b]" href="#como-funciona">Como funciona</a>
          <a className="transition hover:text-[#a63f2b]" href="#dimensoes">Seis dimensões</a>
          <a className="transition hover:text-[#a63f2b]" href="#lista">Lista de espera</a>
        </nav>
        <a href="#lista" className="hidden items-center gap-2 rounded-full bg-[#35291f] px-5 py-2.5 text-xs font-semibold text-[#fff7e9] transition hover:bg-[#a63f2b] sm:inline-flex">Acompanhar chegada <ArrowRight className="h-3.5 w-3.5" /></a>
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} className="grid h-10 w-10 place-items-center rounded-full border border-[#d8cbb8] md:hidden">
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {menuOpen && <nav className="grid gap-1 border-t border-[#dfd4c2] px-5 py-3 md:hidden">
        {[["Como funciona", "#como-funciona"], ["Seis dimensões", "#dimensoes"], ["Lista de espera", "#lista"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm text-[#554636] hover:bg-[#eee4d4]">{label}</a>)}
      </nav>}
    </header>

    <main id="inicio">
      <section className="relative mx-auto max-w-[1320px] px-5 pb-16 pt-9 sm:px-9 sm:pb-24 sm:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.03fr_.97fr] lg:gap-16">
          <div className="order-2 max-w-[590px] lg:order-1">
            <p className="landing-kicker"><span className="h-2 w-2 rounded-full bg-[#b64a32]" /> UM GESTO POSSÍVEL, HOJE</p>
            <h1 className="landing-title mt-7 !text-[clamp(3.2rem,6.7vw,6.8rem)]">Você faz a sua parte.<br /><span>O amor faz o resto.</span></h1>
            <p className="mt-7 max-w-[500px] text-base leading-relaxed text-[#6e5d4b] sm:text-lg">O Tuamor transforma cuidado em pequenas ações para a vida real. Abra, escolha uma ideia e faça do seu jeito.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#lista" className="inline-flex h-13 min-h-12 items-center justify-center gap-2 rounded-full bg-[#a63f2b] px-6 text-sm font-semibold text-[#fff7e9] transition hover:-translate-y-0.5 hover:bg-[#873321]">Quero acompanhar de perto <ArrowRight className="h-4 w-4" /></a>
              <a href="#como-funciona" className="inline-flex h-12 items-center justify-center gap-2 px-4 text-sm font-semibold text-[#745e4b] transition hover:text-[#a63f2b]">Conhecer a ideia <ArrowDown className="h-4 w-4" /></a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#806d59]">
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#a34b32]" /> Sem nota ou comparação</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#a34b32]" /> Comece por você</span>
            </div>
          </div>

          <div className="order-1 relative mx-auto w-full max-w-[555px] lg:order-2">
            <div className="absolute -inset-x-8 -inset-y-4 rounded-[46%] bg-[#e8d6b9]/70 blur-2xl" aria-hidden="true" />
            <div className="relative grid min-h-[530px] grid-cols-[.72fr_1fr] items-center gap-3 sm:min-h-[590px] sm:gap-5">
              <div className="relative z-10 -mr-6 self-end pb-10 sm:-mr-10 sm:pb-12">
                <div className="relative mx-auto w-[150px] rotate-[-7deg] rounded-[27px] border-[5px] border-[#49382d] bg-[#49382d] p-[4px] shadow-[0_24px_60px_-24px_rgba(54,36,22,.55)] sm:w-[184px]">
                  <div className="overflow-hidden rounded-[20px] bg-[#f8f2e8]">
                    <div className="flex h-7 items-center justify-center"><span className="h-1 w-9 rounded-full bg-[#514136]" /></div>
                    <div className="px-3 pb-4 sm:px-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] font-semibold text-[#705a46] sm:text-[10px]">Olá, Ana</span>
                        <Heart className="h-3 w-3 text-[#b64a32]" />
                      </div>
                      <div className="mt-4 rounded-xl bg-[#e9d8bd] p-3 sm:mt-5 sm:p-4">
                        <span className="mono text-[6px] tracking-[.12em] text-[#80694f] sm:text-[7px]">SEU CUIDADO DE HOJE</span>
                        <div className="mt-3 grid h-8 w-8 place-items-center rounded-full bg-[#a64c34] text-xs font-bold text-[#fff6e8]">A</div>
                        <p className="serif mt-2 text-[18px] leading-[1.04] text-[#433225] sm:text-[23px]">Uma ideia, sem pressa.</p>
                        <div className="mt-3 flex items-center gap-1 text-[7px] text-[#78644f]"><Clock3 className="h-2.5 w-2.5" /> Leva 5 minutos</div>
                        <div className="mt-3 h-1 rounded-full bg-[#d4c1a6]"><div className="h-1 w-1/3 rounded-full bg-[#a64c34]" /></div>
                      </div>
                      <div className="mt-3 flex items-center justify-between rounded-lg border border-[#ded1bf] px-2 py-2">
                        <span className="text-[7px] text-[#715f4c] sm:text-[8px]">Seu ritmo, seu caminho</span><ChevronRight className="h-3 w-3 text-[#a64c34]" />
                      </div>
                    </div>
                    <div className="grid h-8 grid-cols-3 border-t border-[#e3d8c8] text-[6px] text-[#806e59]">
                      <span className="grid place-items-center text-[#a64c34]">Hoje</span><span className="grid place-items-center">Jornada</span><span className="grid place-items-center">Meu olhar</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -right-1 top-1/2 h-[82%] w-[105%] -translate-y-1/2 rounded-[48%] bg-[#e7cda8]" aria-hidden="true" />
                <div className="relative flex min-h-[445px] flex-col items-center justify-center overflow-hidden rounded-[46%_46%_30px_30px] border border-[#ddc8a9] bg-[#f0dfc4] px-3 pb-5 pt-8 sm:min-h-[515px] sm:px-6 sm:pt-10">
                  <span className="mono text-center text-[8px] tracking-[.14em] text-[#876e53] sm:text-[9px]">PEQUENO NÃO É POUCO</span>
                  <img src="/__mockup/images/tuamor-mascot.png" alt="João-de-Barro, símbolo do cuidado que se constrói aos poucos" className="relative z-10 mt-3 w-[78%] max-w-[290px] drop-shadow-[0_16px_16px_rgba(58,34,20,.14)] sm:mt-5" />
                  <div className="relative z-10 -mt-1 w-full max-w-[300px] rounded-2xl border border-[#d7c2a7] bg-[#fffaf1] p-3 shadow-[0_12px_24px_-20px_rgba(50,30,19,.55)] sm:p-4">
                    <div className="flex items-center justify-between">
                      <span className="mono text-[8px] uppercase tracking-[.13em] text-[#987856]">Prévia do dia · {action.label}</span>
                      <span className="flex items-center gap-1 text-[9px] text-[#826d57]"><Clock3 className="h-3 w-3" /> {action.time}</span>
                    </div>
                    <p key={action.text} className="serif mt-2 text-[21px] leading-[1.07] text-[#493426] sm:text-[25px]">{action.text}</p>
                    <p className="mt-2 text-[10px] leading-relaxed text-[#806c57]">{action.hint}</p>
                    <button type="button" onClick={nextAction} className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#a44730] transition hover:gap-2.5">Outra ideia <RotateCw className="h-3 w-3" /></button>
                  </div>
                </div>
                <span className="absolute -right-2 top-[8%] hidden -rotate-6 rounded-full bg-[#ad4930] px-3 py-2 text-[9px] font-semibold text-[#fff5e6] shadow-md sm:block">um dia de cada vez</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[#dfd4c2] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[9px] tracking-[.12em] text-[#8a755d]">O APP AINDA ESTÁ A CAMINHO</p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d9cbb7] px-4 py-2 text-[11px] font-semibold text-[#76624d]"><span className="grid h-5 w-5 place-items-center rounded-md bg-[#e9decc] text-[10px]">A</span> App Store <span className="font-normal text-[#a08c74]">· Em breve</span></span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d9cbb7] px-4 py-2 text-[11px] font-semibold text-[#76624d]"><span className="grid h-5 w-5 place-items-center rounded-md bg-[#e9decc] text-[10px]">G</span> Google Play <span className="font-normal text-[#a08c74]">· Em breve</span></span>
          </div>
          <span className="hidden text-[10px] text-[#927e67] lg:block">Um projeto brasileiro de cuidado cotidiano</span>
        </div>
      </section>

      <section id="como-funciona" className="border-y border-[#d8c7ad] bg-[#e9ddc9]">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-9 sm:py-20 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div className="max-w-md">
            <p className="landing-kicker text-[#a34b32]">UM APP PARA A VIDA COMO ELA É</p>
            <h2 className="serif mt-5 text-5xl leading-[.97] text-[#3c2c20] sm:text-6xl">Cuidar não precisa virar mais uma tarefa.</h2>
            <p className="mt-5 text-sm leading-relaxed text-[#6d5a46] sm:text-base">O Tuamor oferece uma pequena ação por dia. Você escolhe o que faz sentido, no seu tempo, sem nota, cobrança ou julgamento.</p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#a34b32]"><Heart className="h-4 w-4" /> Começa com uma pessoa: você.</p>
          </div>
          <div className="grid gap-0 border-t border-[#cdbba5] sm:grid-cols-3 sm:border-l">
            {[
              ["01", "Perceba seu agora", "Um Raio-X breve para olhar para o seu ponto de partida. Sem nota e sem comparação."],
              ["02", "Escolha um gesto", "Uma ideia pequena, concreta e conectada a uma dimensão de cuidado."],
              ["03", "Observe o caminho", "Ao longo de 30 dias, acompanhe a sua experiência com curiosidade."],
            ].map(([n, title, text]) => <article key={n} className="border-b border-[#cdbba5] py-5 sm:border-l sm:px-6 sm:py-7">
              <span className="mono text-[10px] text-[#a75a3b]">{n} / 03</span>
              <h3 className="mt-5 text-xl font-semibold tracking-[-.04em]">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#735f4c] sm:text-sm">{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="dimensoes" className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-9 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20">
        <div>
          <p className="landing-kicker text-[#a34b32]">SEIS DIMENSÕES DE CUIDADO</p>
          <h2 className="mt-5 max-w-lg text-4xl font-semibold leading-[1.02] tracking-[-.06em] sm:text-6xl">Um jeito de cuidar que cabe no cotidiano.</h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#6e5d4b] sm:text-base">As letras do Tuamor lembram que relação se faz de muitas formas. Escolha uma para conhecer — ou deixe a curiosidade escolher por você.</p>
          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Dimensões de cuidado">
            {PILLARS.map(([letter, name], index) => <button key={letter} type="button" role="tab" aria-selected={actionIndex === index} onClick={() => setActionIndex(index)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition hover:-translate-y-0.5 ${actionIndex === index ? "border-[#a6452e] bg-[#a6452e] text-[#fff7e9]" : "border-[#d7c9b5] bg-[#fffaf1] text-[#725d49] hover:border-[#b24b31]"}`}>{name}</button>)}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] bg-[#382a20] p-7 text-[#fff7e9] sm:p-10">
          <span className="serif absolute -right-2 -top-16 text-[250px] leading-none text-white/[.06]" aria-hidden="true">{PILLARS[actionIndex][0]}</span>
          <div className="relative flex min-h-[250px] flex-col justify-between">
            <div>
              <p className="mono text-[9px] uppercase tracking-[.18em] text-[#e5a36d]">{action.label} · UMA IDEIA PARA HOJE</p>
              <p key={`large-${action.text}`} className="serif mt-7 max-w-xl text-4xl leading-[1.04] sm:text-5xl">{action.text}</p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#e4d5c2]/70">{action.hint}</p>
            </div>
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/15 pt-4">
              <span className="flex items-center gap-2 text-xs text-[#e4d5c2]/75"><Clock3 className="h-4 w-4 text-[#e5a36d]" /> {action.time} · Pequena o bastante para hoje</span>
              <button type="button" onClick={nextAction} aria-label="Ver outra ideia" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 transition hover:bg-white/10"><RotateCw className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#b74c32] px-5 py-12 text-[#fff6e8] sm:px-9 sm:py-16">
        <div className="mx-auto grid max-w-[1320px] items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mono text-[9px] uppercase tracking-[.18em] text-[#f7d7bd]/80">UMA JORNADA DE 30 DIAS, NO SEU RITMO</p>
            <p className="serif mt-3 max-w-3xl text-4xl leading-[1.02] sm:text-5xl">Menos de um café por semana.</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#fff0df]/80">Uma proposta simples para levar pequenos gestos para mais dias. O Tuamor ainda está sendo preparado.</p>
          </div>
          <a href="#lista" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#fff6e8]/55 px-5 text-sm font-semibold transition hover:bg-[#fff6e8] hover:text-[#9d3f2b]">Quero saber quando chegar <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      <section id="lista" className="bg-[#f2e9da]">
        <div className="mx-auto grid max-w-[1320px] gap-9 px-5 py-16 sm:px-9 sm:py-20 lg:grid-cols-[.82fr_1.18fr] lg:items-center lg:gap-20">
          <div>
            <p className="landing-kicker text-[#a34b32]">A GENTE AVISA QUANDO CHEGAR</p>
            <h2 className="serif mt-5 max-w-lg text-5xl leading-[.98] text-[#3c2c20] sm:text-6xl">Uma casa se constrói aos poucos.</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#6e5d4b] sm:text-base">O João-de-Barro sabe disso. Entre na lista para acompanhar a chegada do Tuamor e receber novidades, sem promessas inventadas.</p>
            <div className="mt-6 flex items-center gap-3 text-xs text-[#796651]"><span className="grid h-9 w-9 place-items-center rounded-full border border-[#d7c6ad]"><Heart className="h-4 w-4 text-[#aa4931]" /></span> Seu cuidado é seu. Seus dados também.</div>
          </div>
          <div className="rounded-[1.7rem] border border-[#d9cbb7] bg-[#fbf6ec] p-5 sm:p-8">
            <p className="mono mb-4 text-[9px] uppercase tracking-[.17em] text-[#a34b32]">Lista de espera Tuamor</p>
            <WaitlistForm />
            <p className="mt-4 text-center text-[10px] text-[#8e7a63]">Prévia de layout. Entrar na lista é grátis.</p>
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-[#dfd4c2] bg-[#eae0d1]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">
        <a href="#inicio" aria-label="Voltar ao início"><Brand /></a>
        <span className="text-xs text-[#806c57]">Cuidado em pequenos gestos.</span>
        <a href="#lista" className="inline-flex items-center gap-1 text-xs font-semibold text-[#8e422e] hover:gap-2">Lista de espera <ChevronRight className="h-3.5 w-3.5" /></a>
      </div>
    </footer>
  </div>;
}
