import { useState, type FormEvent } from 'react';
import { useCreateLead } from '@workspace/api-client-react';
import type { LeadCreateResult, LeadInput } from '@workspace/api-client-react';
import {
  ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight, Clock3,
  Heart, Menu, RefreshCw, X,
} from 'lucide-react';
import { SiApple, SiGoogleplay } from 'react-icons/si';

const BASE = import.meta.env.BASE_URL;

type SampleDay = {
  day: string;
  phase: string;
  title: string;
  actions: string[];
  duration: string;
  color: string;
};

const DAYS: SampleDay[] = [
  { day: '01', phase: 'COMEÇO', title: 'Repare no que já existe.', actions: ['Hoje, diga uma coisa pequena que você gostou de viver junto.', 'Lembre de um momento simples em que vocês se sentiram bem lado a lado.'], duration: '2 min', color: '#d55b3f' },
  { day: '06', phase: 'PRESENÇA', title: 'Abra espaço para escutar.', actions: ['Pergunte como foi a melhor parte do dia. Escute até o fim.', 'Pergunte o que trouxe leveza hoje e escute sem interromper.'], duration: '5 min', color: '#b86643' },
  { day: '14', phase: 'MEMÓRIA', title: 'Volte a um lugar bom.', actions: ['Mande uma foto antiga de vocês com uma linha sobre aquele dia.', 'Relembre uma história que ainda faz vocês sorrirem.'], duration: '3 min', color: '#a64c38' },
  { day: '22', phase: 'CUIDADO', title: 'Faça caber na vida real.', actions: ['Escolham juntos uma coisa simples para deixar a semana mais leve.', 'Ofereça ajuda em uma tarefa pequena que costuma pesar no dia.'], duration: '10 min', color: '#794c37' },
  { day: '30', phase: 'CONTINUA', title: 'Perceba o caminho.', actions: ['O que você quer levar destes dias para os próximos?', 'Escolha um gesto simples para repetir na próxima semana.'], duration: '5 min', color: '#d55b3f' },
];

const PILLARS = [
  { letter: 'T', name: 'Tempo', color: '#c8943e', day: 3, minutes: '10', actions: ['Reservem dez minutos sem telas para estarem juntos, sem precisar resolver nada.', 'Prepare uma pausa simples e convide seu par para estar presente com você.', 'Separem um momento tranquilo hoje, mesmo que seja curto.'] },
  { letter: 'U', name: 'União', color: '#df9152', day: 3, minutes: '10', actions: ['Escolham juntos uma coisa simples para deixar a semana mais leve.', 'Façam um plano pequeno para o próximo momento de vocês.', 'Dividam uma tarefa e guardem alguns minutos para ficar juntos.'] },
  { letter: 'A', name: 'Atenção', color: '#d7764d', day: 1, minutes: '5', actions: ['Pergunte como foi a melhor parte do dia. Escute até o fim.', 'Perceba algo que a pessoa fez hoje e agradeça com sinceridade.', 'Pergunte do que ela precisa agora: conversa, ajuda ou companhia.'] },
  { letter: 'M', name: 'Memória', color: '#c85d40', day: 2, minutes: '3', actions: ['Mande uma foto antiga de vocês com uma linha sobre aquele dia.', 'Escolha uma música que lembre um momento bom e conte por quê.', 'Relembre uma história que ainda faz vocês sorrirem.'] },
  { letter: 'O', name: 'Olhar', color: '#ad4939', day: 0, minutes: '2', actions: ['Hoje, diga uma coisa pequena que você gostou de viver junto.', 'Repare em um detalhe bonito da rotina de vocês e compartilhe.', 'Diga uma qualidade que você admira na pessoa.'] },
  { letter: 'R', name: 'Recomeço', color: '#87483b', day: 4, minutes: '5', actions: ['O que você quer levar destes dias para os próximos?', 'Escolha um gesto simples para tentar de novo nesta semana.', 'Conversem sobre uma pequena coisa que gostariam de fazer diferente.'] },
];

function Logo() {
  return <img src={`${BASE}images/tuamor-logo-horizontal.png`} alt="TuAmor" className="h-auto w-[142px]" />;
}

function WaitlistForm() {
  const create = useCreateLead();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [relationshipStage, setRelationshipStage] = useState('');
  const [willingToPay, setWillingToPay] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<LeadCreateResult | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Conte para a gente como podemos te chamar.');
      return;
    }
    const data: LeadInput = {
      name: name.trim(),
      email: email.trim(),
      source: 'tuamor-jornada',
      ...(whatsapp.trim() ? { whatsapp: whatsapp.trim() } : {}),
      ...(relationshipStage ? { relationshipStage } : {}),
      willingToPay,
    };
    create.mutate({ data }, {
      onSuccess: (response) => setResult(response),
      onError: () => setError('Não conseguimos concluir agora. Confira seus dados e tente mais uma vez.'),
    });
  };

  const inputClass = 'min-w-0 w-full rounded-xl border border-[#d7c6b0] bg-[#fffaf1] px-4 py-3 text-sm text-[#39271e] outline-none transition placeholder:text-[#9b8872] focus:border-[#c65a3e] focus:ring-2 focus:ring-[#c65a3e]/15';

  if (result) {
    return (
      <section className="rounded-2xl border border-[#d7c6b0] bg-[#f7f0e5] p-6 sm:p-7" aria-live="polite" data-testid="status-waitlist-success">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[#dce4d2] text-[#53634a]"><Check className="h-5 w-5" aria-hidden="true" /></span>
        <p className="serif mt-4 text-3xl text-[#39271e]">{result.alreadyRegistered ? 'Você já estava por aqui.' : 'Combinado. Estamos juntos.'}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#705d4c]">
          {result.alreadyRegistered ? 'Seu cadastro já estava na lista e continua valendo.' : 'Seu nome entrou na lista para acompanhar a chegada do TuAmor.'}
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#eee4d5] px-4 py-2 text-sm font-semibold text-[#5e4838]" data-testid="text-queue-position">
          Posição na lista <span className="mono text-[#bd563b]">nº {result.position.toLocaleString('pt-BR')}</span>
        </p>
      </section>
    );
  }

  return (
    <form className="space-y-3" onSubmit={submit} aria-busy={create.isPending} data-testid="form-waitlist">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="waitlist-name" className="mb-1.5 block text-xs font-semibold text-[#604c3a]">Seu nome</label>
          <input id="waitlist-name" required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Como podemos te chamar?" className={inputClass} data-testid="input-name" />
        </div>
        <div>
          <label htmlFor="waitlist-email" className="mb-1.5 block text-xs font-semibold text-[#604c3a]">Seu e-mail</label>
          <input id="waitlist-email" required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" className={inputClass} data-testid="input-email" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="waitlist-whatsapp" className="mb-1.5 block text-xs font-semibold text-[#604c3a]">WhatsApp <span className="font-normal text-[#9b8872]">(opcional)</span></label>
          <input id="waitlist-whatsapp" type="tel" autoComplete="tel" maxLength={32} value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} placeholder="(11) 99999-0000" className={inputClass} data-testid="input-whatsapp" />
        </div>
        <div>
          <label htmlFor="waitlist-stage" className="mb-1.5 block text-xs font-semibold text-[#604c3a]">Momento da relação <span className="font-normal text-[#9b8872]">(opcional)</span></label>
          <select id="waitlist-stage" value={relationshipStage} onChange={(event) => setRelationshipStage(event.target.value)} className={inputClass} data-testid="select-relationship-stage">
            <option value="">Escolha se quiser</option>
            <option value="Começando">Estamos começando</option>
            <option value="Construindo a vida juntos">Construindo a vida juntos</option>
            <option value="Em uma fase de mudanças">Em uma fase de mudanças</option>
            <option value="Juntos há bastante tempo">Juntos há bastante tempo</option>
          </select>
        </div>
      </div>
      <label className="flex cursor-pointer items-start gap-3 rounded-xl px-1 py-2 text-sm leading-relaxed text-[#705d4c]" data-testid="label-willing-to-pay">
        <input type="checkbox" checked={willingToPay} onChange={(event) => setWillingToPay(event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#c75237]" data-testid="checkbox-willing-to-pay" />
        <span>Pagaria R$ 9,90/mês se o TuAmor fizer diferença de verdade na minha relação.</span>
      </label>
      <button type="submit" disabled={create.isPending} className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#39271e] px-5 py-3 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#5b3a29] disabled:cursor-wait disabled:opacity-70" data-testid="button-submit-waitlist">
        {create.isPending ? <><span className="h-4 w-4 animate-pulse rounded-full border-2 border-[#fff8ed]/40 border-t-[#fff8ed]" aria-hidden="true" /> Entrando na lista…</> : <>Quero acompanhar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></>}
      </button>
      {error && <p role="alert" className="rounded-lg bg-[#f8e4de] px-3 py-2 text-sm text-[#963f2e]" data-testid="text-waitlist-error">{error}</p>}
      <p className="text-center text-[11px] leading-relaxed text-[#8c7761]">Seus dados ficam só com a gente. Avisamos quando houver novidades.</p>
    </form>
  );
}

export default function JourneyLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(1);
  const [dayActionIndex, setDayActionIndex] = useState(0);
  const [activePillar, setActivePillar] = useState('T');
  const [pillarActionIndex, setPillarActionIndex] = useState(0);
  const selected = DAYS[activeDay];
  const activePillarData = PILLARS.find((pillar) => pillar.letter === activePillar) ?? PILLARS[0];
  const selectDay = (index: number) => {
    setActiveDay((index + DAYS.length) % DAYS.length);
    setDayActionIndex(0);
  };
  const choosePillar = (letter: string, day: number) => {
    setActivePillar(letter);
    setPillarActionIndex(0);
    selectDay(day);
  };
  const showNextDayAction = () => setDayActionIndex((index) => (index + 1) % selected.actions.length);
  const showNextPillarAction = () => setPillarActionIndex((index) => (index + 1) % activePillarData.actions.length);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [['A jornada', '#jornada'], ['Um gesto por dia', '#um-gesto'], ['Lista de espera', '#lista']];

  return (
    <div className="tuamor-page min-h-[100dvh] bg-[#f7f0e5] text-[#39271e]">
      <header className="relative z-20 border-b border-[#d9cbb9] bg-[#f7f0e5]">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-9">
          <a href="#inicio" aria-label="TuAmor, início" onClick={closeMenu} data-testid="link-home"><Logo /></a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 text-[13px] text-[#735f4e] md:flex">
            {navItems.map(([label, href]) => <a key={href} href={href} className="nav-link" data-testid={`link-nav-${href.slice(1)}`}>{label}</a>)}
          </nav>
          <a href="#lista" className="hidden rounded-full border border-[#cdbba5] px-5 py-2.5 text-xs font-semibold transition hover:border-[#c25238] hover:text-[#c25238] sm:inline-flex" data-testid="link-header-waitlist">Acompanhar o TuAmor</a>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="grid h-10 w-10 place-items-center rounded-full border border-[#d9cbb9] md:hidden" data-testid="button-mobile-menu">
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && <nav id="mobile-navigation" aria-label="Navegação móvel" className="grid gap-1 border-t border-[#d9cbb9] px-5 py-3 md:hidden">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm transition hover:bg-[#eee2d2]" data-testid={`link-mobile-${href.slice(1)}`}>{label}</a>)}
        </nav>}
      </header>

      <main id="inicio">
        <section className="relative mx-auto max-w-[1320px] px-5 pb-16 pt-10 sm:px-9 sm:pb-20 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div className="animate-[rise-in_.55s_ease_both]">
              <p className="landing-kicker"><span className="h-2 w-2 rounded-full bg-[#d45534]" /> 30 DIAS DE CUIDADO COTIDIANO</p>
              <h1 className="landing-title mt-7">Você faz a sua<br />parte.<br /><span>O amor faz o resto.</span></h1>
              <p className="mt-7 max-w-[480px] text-lg leading-relaxed text-[#705d4c] sm:text-xl">Trinta dias. Um gesto possível de cada vez. Uma forma de trazer o cuidado para perto, no meio da vida como ela é.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#lista" className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#a63f2b] px-6 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#873321]" data-testid="link-hero-waitlist">Quero acompanhar de perto <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                <span className="text-xs text-[#907b65]">Pequeno não é pouco.</span>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#806c59]">
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#bc6845]" aria-hidden="true" /> Sem nota ou comparação</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#bc6845]" aria-hidden="true" /> Começa por você</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] animate-[rise-in_.7s_.08s_ease_both]">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#d9c9b5] bg-[#eee1cf] p-5 sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="mono text-[9px] tracking-[.19em] text-[#987856]">CADERNO DE JORNADA</p><p className="serif mt-2 text-3xl leading-none sm:text-4xl">Uma casa se faz aos poucos.</p></div>
                  <span className="hidden rounded-full border border-[#cbb69b] px-3 py-1.5 text-[10px] text-[#8c7258] sm:block">30 dias · no seu ritmo</span>
                </div>
                <div className="relative mt-8 grid grid-cols-[42px_1fr] gap-x-3 sm:grid-cols-[54px_1fr] sm:gap-x-5">
                  <div className="absolute bottom-6 left-[20px] top-6 w-px bg-[#c9b39b] sm:left-[26px]" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col justify-between py-2" role="group" aria-label="Exemplos de dias da jornada">
                    {DAYS.map((item, index) => <button key={item.day} type="button" onClick={() => selectDay(index)} aria-label={`Ver dia ${item.day}: ${item.phase.toLowerCase()}`} aria-pressed={activeDay === index} className={`grid h-10 w-10 place-items-center rounded-full border text-[10px] font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237] sm:h-[52px] sm:w-[52px] ${activeDay === index ? 'scale-105 border-[#d45534] bg-[#d45534] text-[#fff8ed] shadow-[0_5px_14px_rgba(150,70,44,.2)]' : 'border-[#c9b39b] bg-[#eee1cf] text-[#8c7258] hover:border-[#d45534] hover:text-[#b34834]'}`} data-testid={`button-select-day-${item.day}`}>{item.day}</button>)}
                  </div>
                  <article className="flex min-h-[322px] flex-col rounded-[1.5rem] bg-[#fbf6ed] p-5 shadow-[0_18px_35px_-28px_rgba(55,35,22,.45)] sm:min-h-[350px] sm:p-7" aria-live="polite" data-testid="card-selected-day">
                    <div className="flex items-center justify-between gap-2">
                      <span className="mono text-[9px] tracking-[.18em]" style={{ color: selected.color }}>{selected.phase} · DIA {selected.day}</span>
                      <span className="flex items-center gap-1 text-[10px] text-[#987e63]"><Clock3 className="h-3 w-3" aria-hidden="true" /> {selected.duration}</span>
                    </div>
                    <div key={selected.day} className="day-enter flex-1">
                      <h2 className="serif mt-8 max-w-[390px] text-[2.3rem] leading-[.98] text-[#432e22] sm:text-[3.25rem]" data-testid="text-day-title">{selected.title}</h2>
                      <p key={`${selected.day}-${dayActionIndex}`} className="day-enter mt-5 max-w-[410px] text-sm leading-relaxed text-[#745f4d] sm:text-base" data-testid="text-day-action">{selected.actions[dayActionIndex]}</p>
                    </div>
                    <div className="mt-7 flex items-center justify-between border-t border-[#e6d9c8] pt-4">
                      <button type="button" onClick={showNextDayAction} className="inline-flex items-center gap-2 text-xs font-semibold text-[#a63f2b] transition hover:text-[#873321] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c75237]" aria-label="Ver outra micro-ação para este dia" data-testid="button-next-day-action">
                        Outra micro-ação <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => selectDay(activeDay - 1)} aria-label="Dia anterior" className="grid h-9 w-9 place-items-center rounded-full border border-[#ddcbb5] transition hover:bg-[#eee1cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c75237]" data-testid="button-previous-day"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
                        <button type="button" onClick={() => selectDay(activeDay + 1)} aria-label="Próximo dia" className="grid h-9 w-9 place-items-center rounded-full border border-[#ddcbb5] transition hover:bg-[#eee1cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c75237]" data-testid="button-next-day"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
                      </div>
                    </div>
                  </article>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#d8c5ae] pt-4">
                  <span className="mono text-[9px] tracking-[.16em] text-[#8a7057]">UM GESTO. DEPOIS OUTRO.</span>
                  <span className="text-[10px] text-[#8a7057]" data-testid="text-journey-day-count">{selected.day} <span className="mx-1 text-[#c4a98b]">/</span> 30</span>
                </div>
              </div>
              <aside className="absolute -right-1 top-8 hidden w-[118px] rotate-3 rounded-[45%] border border-[#c5a580] bg-[#f2e6d5] p-4 text-center sm:block">
                <img src={`${BASE}images/tuamor-mascot.png`} alt="João-de-Barro do TuAmor" className="mx-auto w-[74px]" />
                <p className="mono mt-1 text-[8px] tracking-[.1em] text-[#80664f]">CONSTRUIR É CUIDAR</p>
              </aside>
            </div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-[#d9cbb9] pt-4 text-[9px] uppercase tracking-[.16em] text-[#927b64] sm:mt-16"><span>Uma jornada de pequenos gestos</span><span className="hidden sm:block">T · U · A · M · O · R</span></div>
        </section>

        <section id="jornada" className="scroll-mt-10 border-y border-[#d9cbb9] bg-[#eee4d5]">
          <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-9 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
              <div className="max-w-md">
                <p className="landing-kicker text-[#b05a3c]">UM CAMINHO, NÃO UMA META</p>
                <h2 className="serif mt-6 text-4xl leading-[.98] sm:text-5xl">Sete dias para reparar no que importa e 30 dias para fazer uma mudança.</h2>
                <p className="mt-6 leading-relaxed text-[#705d4c]">Não é sobre fazer tudo certo. É sobre abrir pequenas pausas para a atenção, o tempo e a conversa aparecerem nos dias comuns.</p>
                <p className="mt-5 text-sm leading-relaxed text-[#806c59]">O TuAmor acompanha essa prática com ideias diárias e um jeito simples de perceber como você está vivendo esse cuidado.</p>
              </div>
              <div className="relative">
                <div className="absolute left-[19px] top-4 hidden h-[calc(100%-2rem)] w-px bg-[#cbb89f] sm:block" aria-hidden="true" />
                {[
                  ['01', 'Comece pelo agora', 'Um Raio-X breve ajuda você a perceber seu ponto de partida. Sem nota e sem comparação.'],
                  ['02', 'Receba uma ideia por dia', 'Uma ação pequena e concreta para experimentar, escolhida entre diferentes dimensões do cuidado.'],
                  ['03', 'Observe o seu caminho', 'Ao longo de 30 dias, perceba o que fez sentido para você. No seu tempo, sem cobrança.'],
                ].map(([number, title, body]) => <article key={number} className="relative grid gap-3 border-t border-[#cdbba5] py-6 sm:grid-cols-[40px_1fr] sm:gap-6 sm:py-7">
                  <span className="mono z-10 grid h-10 w-10 place-items-center rounded-full border border-[#cbb89f] bg-[#eee4d5] text-[10px] text-[#ac6244]">{number}</span>
                  <div><h3 className="text-xl font-semibold tracking-[-.035em] sm:text-2xl">{title}</h3><p className="mt-2 max-w-[520px] text-sm leading-relaxed text-[#735e4c]">{body}</p></div>
                </article>)}
              </div>
            </div>
          </div>
        </section>

        <section id="um-gesto" className="mx-auto max-w-[1320px] scroll-mt-10 px-5 py-16 sm:px-9 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start lg:gap-16">
          <div>
            <p className="landing-kicker text-[#b05a3c]">SEIS DIMENSÕES DE CUIDADO</p>
            <h2 className="mt-6 max-w-[520px] text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-5xl">Um gesto por dia, no seu tempo.</h2>
            <p className="mt-5 max-w-[500px] leading-relaxed text-[#705d4c]">Escolha uma dimensão do cuidado e veja exemplos de micro-ações. Você pode trocar a sugestão e encontrar uma que caiba no seu dia.</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" aria-label="Dimensões de cuidado" role="group">
              {PILLARS.map(({ letter, name, color, day }) => <button key={letter} type="button" onClick={() => choosePillar(letter, day)} aria-pressed={activePillar === letter} className={`flex min-h-[104px] flex-col justify-between rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-[#bc7555] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237] sm:min-h-[118px] sm:p-5 ${activePillar === letter ? 'border-[#bc7555] bg-[#fff8ed] shadow-[0_12px_28px_-22px_rgba(110,60,38,.55)]' : 'border-[#d8c5ae] bg-[#f3eadc]'}`} data-testid={`button-pillar-${letter.toLowerCase()}`}>
                <span className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-base font-semibold text-[#fff8ed] sm:h-11 sm:w-11" style={{ backgroundColor: color }}>{letter}</span>
                  <span className="text-sm font-semibold tracking-[-.02em] sm:text-base">{name}</span>
                </span>
                <span className="mt-3 text-[11px] text-[#806c59]">Ver uma micro-ação</span>
              </button>)}
            </div>
          </div>
          <article className="relative min-h-[380px] overflow-hidden rounded-[2rem] bg-[#39271e] p-7 text-[#fff8ed] sm:min-h-[440px] sm:p-10 lg:p-12" aria-live="polite" data-testid="card-pillar-action">
            <span className="serif absolute -right-4 -top-12 text-[240px] leading-none text-[#fff8ed]/[.06]" aria-hidden="true">{activePillar}</span>
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="mono text-[10px] tracking-[.18em] text-[#e8a16f]">MICRO-AÇÃO · {activePillarData.name.toUpperCase()}</p>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs text-[#e1d2c2]"><Clock3 className="h-3.5 w-3.5 text-[#e8a16f]" aria-hidden="true" /> {activePillarData.minutes} min</span>
              </div>
              <p key={`${activePillar}-${pillarActionIndex}`} className="day-enter serif mt-10 max-w-[620px] text-4xl leading-[1.02] sm:mt-12 sm:text-5xl lg:text-6xl" data-testid="text-pillar-action">{activePillarData.actions[pillarActionIndex]}</p>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <span className="flex items-center gap-3 text-xs text-[#e1d2c2]/75">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20"><Heart className="h-4 w-4 text-[#e8a16f]" aria-hidden="true" /></span>
                  Uma ideia curta, para caber na vida real.
                </span>
                <button type="button" onClick={showNextPillarAction} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e8a16f]/70 px-4 text-sm font-semibold text-[#fff8ed] transition hover:bg-[#e8a16f]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8a16f]" data-testid="button-next-pillar-action">
                  Outra sugestão <RefreshCw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 text-right text-[11px] text-[#e1d2c2]/55" data-testid="text-pillar-action-count">Ideia {pillarActionIndex + 1} de {activePillarData.actions.length}</p>
            </div>
          </article>
          </div>
        </section>

        <section className="bg-[#d45534] px-5 py-12 text-[#fff7eb] sm:px-9 sm:py-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-7 md:grid-cols-[1fr_auto]">
            <div><p className="mono text-[9px] uppercase tracking-[.2em] text-[#ffe2c7]/80">PEQUENO NÃO É POUCO</p><p className="serif mt-4 max-w-3xl text-4xl leading-[1.02] sm:text-5xl">O cuidado não precisa esperar o momento perfeito.</p></div>
            <a href="#lista" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#fff7eb]/55 px-5 text-sm font-semibold transition hover:bg-[#fff7eb] hover:text-[#a83e2b]" data-testid="link-cta-waitlist">Quero acompanhar <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </section>

        <section id="lista" className="scroll-mt-10 bg-[#e9dfd0] px-5 py-16 sm:px-9 sm:py-24">
          <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-center lg:gap-20">
            <div>
              <p className="landing-kicker text-[#b05a3c]">A GENTE AVISA QUANDO CHEGAR</p>
              <h2 className="serif mt-6 max-w-lg text-5xl leading-[.96] sm:text-6xl">A casa acolhedora se constrói aos poucos.</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-[#705d4c]">O TuAmor está sendo preparado. Entre na lista para acompanhar a chegada e receber novidades sobre essa jornada de cuidado cotidiano.</p>
              <div className="mt-6 flex items-center gap-3 text-xs text-[#806c59]"><Heart className="h-4 w-4 text-[#bd6845]" aria-hidden="true" /> Sem promessas inventadas. Só notícias quando houver novidades.</div>
              <div className="mt-5 flex flex-wrap gap-3" aria-label="Disponibilidade nas lojas">
                <a href="#lista" className="inline-flex min-w-[170px] items-center justify-between gap-4 rounded-xl border border-[#d5c4af] bg-[#fbf4e9] px-4 py-3 transition hover:border-[#b9835c]" data-testid="link-app-store">
                  <span><span className="block text-sm font-semibold text-[#39271e]">App Store</span><span className="block text-[10px] text-[#a94f34]">Em breve · acompanhar</span></span>
                  <SiApple className="h-6 w-6 shrink-0 text-[#39271e]" aria-hidden="true" />
                </a>
                <a href="#lista" className="inline-flex min-w-[170px] items-center justify-between gap-4 rounded-xl border border-[#d5c4af] bg-[#fbf4e9] px-4 py-3 transition hover:border-[#b9835c]" data-testid="link-google-play">
                  <span><span className="block text-sm font-semibold text-[#39271e]">Google Play</span><span className="block text-[10px] text-[#a94f34]">Em breve · acompanhar</span></span>
                  <SiGoogleplay className="h-6 w-6 shrink-0 text-[#39271e]" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="rounded-[1.7rem] border border-[#d7c6b0] bg-[#f2e9dc] p-5 sm:p-8">
              <p className="mono mb-5 text-[9px] tracking-[.17em] text-[#a35a3e]">LISTA DE ESPERA TUAMOR</p>
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#d9cbb9] bg-[#f2e9dc]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <a href="#inicio" aria-label="Voltar ao início" data-testid="link-footer-home"><Logo /></a>
          <span className="text-xs text-[#806c59]">Cuidado em pequenos gestos, no seu tempo.</span>
          <a href="#lista" className="text-xs text-[#806c59] transition hover:text-[#a94f34]" data-testid="link-footer-waitlist">Lista de espera</a>
        </div>
      </footer>
    </div>
  );
}
