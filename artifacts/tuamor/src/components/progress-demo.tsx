import { useEffect, useState } from "react";
import { PILLARS } from "@/lib/brand";

const sampleActions = [
  { pillar: PILLARS[0], label: "Tempo", action: "Separe 15 minutos sem celular para conversar, sem precisar chegar a uma conclusão." },
  { pillar: PILLARS[2], label: "Atenção", action: "Pergunte como foi a melhor parte do dia — e escute até o fim." },
  { pillar: PILLARS[1], label: "União", action: "Escolham juntos uma pequena decisão para esta semana." },
  { pillar: PILLARS[3], label: "Memória", action: "Compartilhe uma lembrança de vocês e o que ela ainda significa." },
  { pillar: PILLARS[4], label: "Olhar", action: "Diga uma coisa específica que você admira na outra pessoa." },
  { pillar: PILLARS[5], label: "Recomeço", action: "Retome com calma uma conversa que ficou pela metade." },
  { pillar: PILLARS[2], label: "Atenção", action: "Agradeça por um gesto de cuidado que percebeu nesta semana." },
];

const milestones = [
  { day: 1, title: "Primeira camada" },
  { day: 3, title: "A casa toma forma" },
  { day: 5, title: "Quase pronta" },
  { day: 7, title: "Casa completa" },
];

const MUD_MARKS = [
  [112, 207], [255, 207], [132, 189], [245, 180], [110, 140], [270, 120], [190, 45],
] as const;

const birdSrc = `${import.meta.env.BASE_URL}tuamor-bird.png`;

function HouseIllustration({ day }: { day: number }) {
  const growth = (day / 7) * 100;
  return (
    <svg className="td-house-svg" viewBox="0 0 380 260" role="img" aria-labelledby="td-house-title td-house-desc">
      <title id="td-house-title">A casa do João-de-Barro ao longo da jornada</title>
      <desc id="td-house-desc">
        {day === 0 ? "A construção ainda não começou." :
          day < 7 ? `A casa avançou ${day} de 7 etapas de construção.` :
          "A casa está completa, com a chama acesa em seu interior."}
      </desc>
      <defs>
        <linearGradient id="td-clay-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e49a67" />
          <stop offset=".52" stopColor="#c96c47" />
          <stop offset="1" stopColor="#a94d37" />
        </linearGradient>
      </defs>
      <ellipse cx="190" cy="224" rx="130" ry="15" fill="#d8bd98" opacity=".52" />
      <path d="M75 214c32-16 55-11 82-8 38 5 63-8 98-5 28 3 45 12 73 8v13H75z" fill="#b8a37a" />
      <g className="td-house-progress-fill" style={{ clipPath: `inset(${100 - growth}% 0 0 0)` }}>
        <path d="M78 211c-9-20-8-50-2-76 11-53 52-93 110-103 58-10 117 23 137 79 10 27 11 69-1 100-26 13-65 18-121 18-54 0-97-5-123-18z" fill="url(#td-clay-gradient)" stroke="#75442f" strokeWidth="4" strokeLinejoin="round" />
        <path d="M93 177c7-46 34-85 76-101m22-37c41 0 78 24 96 61" fill="none" stroke="#f2b47b" strokeWidth="5" strokeLinecap="round" opacity=".64" />
        <path d="M88 187c5 10 10 16 19 20m186-28c-3 10-8 17-15 22" fill="none" stroke="#a84f37" strokeWidth="4" strokeLinecap="round" opacity=".62" />
        {MUD_MARKS.slice(0, day).map(([x, y], index) => (
          <path
            key={index}
            className="td-mud-mark"
            d={`M${x - 4} ${y}q4-3 8 0`}
            fill="none"
            stroke={index % 3 === 0 ? "#f1b47c" : "#9f4935"}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </g>
      {day >= 5 && (
        <g className="td-house-door">
          <path d="M151 213c2-48 16-76 40-76 26 0 40 29 41 76-22 11-59 11-81 0z" fill="#51302a" stroke="#75442f" strokeWidth="4" />
          <path d="M162 208c3-35 12-55 29-55 18 0 28 22 30 55-17 7-43 7-59 0z" fill="#3d2622" />
        </g>
      )}
      {day >= 7 && (
        <g className="td-flame" aria-label="Chama acesa dentro da casa">
          <circle cx="191" cy="184" r="34" fill="#f3c969" opacity=".18" />
          <path d="M191 156c13 16 11 25 0 35-12-10-12-21 0-35z" fill="#ec7841" />
          <path d="M191 175c-21-18-34 5-22 19 8 10 19 14 22 16 5-3 17-7 23-17 10-16-4-36-23-18z" fill="#d94836" />
          <path d="M191 184c-12-9-19 4-12 12 4 5 10 8 12 9 3-1 9-4 13-10 5-8-3-20-13-11z" fill="#ffd56f" />
        </g>
      )}
    </svg>
  );
}

function BuilderBird({ className = "" }: { className?: string }) {
  return (
    <svg className={`td-bird-svg ${className}`} viewBox="0 0 382 414" aria-hidden="true">
      <defs>
        <clipPath id="td-logo-bird-body" clipPathUnits="userSpaceOnUse">
          <path d="M159 8C185 11 217 24 241 43c27 22 42 51 49 80 4 15 9 24 24 29 6 2 12 6 17 10-8 5-19 11-29 14 7 18 8 38 4 57-3 35-12 73-30 104 5 13-1 23-13 30 1 12 8 21 12 29-9 10-22 10-34 2l-18-11c-12 10-28 14-43 6l-12-17c-14 4-28 0-38-11-13 6-28 2-38-9-29 5-57-4-84-19-10-7-1-18 14-29 19-17 36-43 51-71 6-17 9-31 4-45-7-19-7-40-1-61 4-43 29-84 54-105 8-7 18-11 29-10z" />
        </clipPath>
        <clipPath id="td-logo-bird-wing" clipPathUnits="userSpaceOnUse">
          <path d="M296 156c20-8 53-13 82-7-8 12-20 21-37 27 17 3 31 10 40 20-10 12-27 20-49 24-15-3-28-12-34-24-7-12-8-25-2-40z" />
        </clipPath>
      </defs>
      <image href={birdSrc} width="382" height="414" preserveAspectRatio="none" clipPath="url(#td-logo-bird-body)" />
      <g className="td-bird-wing">
        <image href={birdSrc} width="382" height="414" preserveAspectRatio="none" clipPath="url(#td-logo-bird-wing)" />
      </g>
    </svg>
  );
}

function stageCopy(day: number) {
  if (day >= 7) return { name: "Casa completa", note: "A chama se acende depois de 7 tarefas, no seu ritmo." };
  if (day === 0) return { name: "O primeiro gesto espera", note: "Conclua a primeira tarefa para começar a construir." };
  return {
    name: "A casa cresce tarefa a tarefa",
    note: `${day} ${day === 1 ? "porção de barro colocada" : "porções de barro colocadas"}; cada dia acrescenta mais uma.`,
  };
}

export default function ProgressDemo() {
  const [day, setDay] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasDeposited, setHasDeposited] = useState(false);
  const [flightKey, setFlightKey] = useState(0);
  const complete = day >= 7;
  const nextAction = sampleActions[day % sampleActions.length];
  const visibleDay = isAnimating && !hasDeposited ? Math.max(0, day - 1) : day;
  const stage = isAnimating
    ? {
        name: "Construindo gesto a gesto",
        note: hasDeposited ? "A nova porção de barro entrou na casa." : "O João leva barro até a casa em um voo leve.",
      }
    : stageCopy(day);
  const progress = (day / 7) * 100;
  const nextMilestone = milestones.find((milestone) => milestone.day > day);

  useEffect(() => {
    if (!isAnimating) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const depositTimer = window.setTimeout(() => setHasDeposited(true), reducedMotion ? 0 : 2200);
    const finishTimer = window.setTimeout(() => setIsAnimating(false), reducedMotion ? 60 : 2500);
    return () => {
      window.clearTimeout(depositTimer);
      window.clearTimeout(finishTimer);
    };
  }, [isAnimating, flightKey]);

  const completeTask = () => {
    if (complete || isAnimating) return;
    setHasDeposited(false);
    setDay((current) => Math.min(7, current + 1));
    setFlightKey((current) => current + 1);
    setIsAnimating(true);
  };

  const resetDemo = () => {
    setDay(0);
    setIsAnimating(false);
    setHasDeposited(false);
    setFlightKey((current) => current + 1);
  };

  return (
    <section className="td-demo" aria-labelledby="td-heading">
      <style>{`
        .td-demo{--td-ink:#382319;--td-muted:#755f4c;--td-paper:#fbf5e9;--td-warm:#efe1cc;--td-line:#d9c5a8;--td-red:#b84e35;--td-gold:#e9b95f;isolation:isolate;position:relative;overflow:hidden;color:var(--td-ink);background:var(--td-paper);border:1px solid var(--td-line);padding:clamp(1.25rem,4vw,3.5rem);font-family:var(--app-font-sans,'Bricolage Grotesque',sans-serif)}
        .td-demo:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.28;pointer-events:none;background-image:radial-gradient(#9e7956 0.6px,transparent .6px);background-size:16px 16px}
        .td-kicker{display:flex;align-items:center;gap:.6rem;color:var(--td-red);font:500 .65rem/1.4 var(--app-font-mono,monospace);letter-spacing:.16em;text-transform:uppercase}
        .td-kicker:before{content:"";width:1.6rem;height:1px;background:currentColor}
        .td-head{max-width:720px;margin-bottom:2rem}
        .td-heading{font-family:var(--app-font-serif,'Instrument Serif',Georgia,serif);font-size:clamp(2.5rem,5.5vw,4.8rem);font-weight:400;line-height:.98;letter-spacing:-.035em;margin:.9rem 0 .8rem}
        .td-intro{max-width:560px;color:var(--td-muted);font-size:1rem;line-height:1.65;margin:0}
        .td-preview-label{display:inline-flex;align-items:center;gap:.45rem;padding:.38rem .62rem;border:1px solid var(--td-line);color:#735d48;background:#f5ead8;font:500 .65rem/1 var(--app-font-mono,monospace);letter-spacing:.08em;text-transform:uppercase}
        .td-preview-label:before{content:"";width:.42rem;height:.42rem;border-radius:50%;background:var(--td-red)}
        .td-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);border:1px solid var(--td-line);background:rgba(255,251,244,.8)}
        .td-journey{padding:clamp(1.2rem,3vw,2.25rem);border-right:1px solid var(--td-line)}
        .td-dayline{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem}
        .td-daynum{display:flex;align-items:baseline;gap:.55rem}
        .td-daynum strong{font-family:var(--app-font-serif,'Instrument Serif',Georgia,serif);font-size:4.8rem;font-weight:400;line-height:.85;letter-spacing:-.05em}
        .td-daynum span{font:500 .68rem/1.2 var(--app-font-mono,monospace);color:var(--td-muted);letter-spacing:.08em;text-transform:uppercase}
        .td-day-total{color:var(--td-muted);font:500 .7rem/1.4 var(--app-font-mono,monospace);text-align:right}
        .td-track{height:8px;margin:1.25rem 0 1rem;background:#eadbc5;position:relative}
        .td-track-fill{height:100%;background:var(--td-red);transition:width .55s cubic-bezier(.2,.7,.2,1)}
        .td-milestones{display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;margin:0 0 1.65rem}
        .td-milestone{position:relative;padding-top:.62rem;color:#9b8874;font-size:.7rem;line-height:1.35}
        .td-milestone:before{content:"";position:absolute;top:-1.23rem;left:0;width:7px;height:7px;border:1px solid #c7b49a;border-radius:50%;background:var(--td-paper)}
        .td-milestone.is-reached{color:var(--td-ink)}
        .td-milestone.is-reached:before{background:var(--td-gold);border-color:#b78643}
        .td-milestone b{display:block;margin-bottom:.15rem;color:inherit;font:500 .63rem/1.2 var(--app-font-mono,monospace)}
        .td-action{padding:1rem 1.1rem 1.2rem;background:#f2e7d5;border-left:3px solid var(--td-gold)}
        .td-action-top{display:flex;align-items:center;justify-content:space-between;gap:.7rem;margin-bottom:.65rem}
        .td-pill{color:#8f4a32;font:500 .65rem/1.3 var(--app-font-mono,monospace);letter-spacing:.1em;text-transform:uppercase}
        .td-small{color:var(--td-muted);font-size:.75rem}
        .td-action p{margin:0;color:#513c2d;font-size:1rem;line-height:1.55}
        .td-controls{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;margin-top:1.1rem}
        .td-button{display:inline-flex;align-items:center;justify-content:center;gap:.65rem;min-height:48px;padding:.85rem 1.1rem;border:1px solid #9c432f;background:var(--td-red);color:#fff8ec;font:600 .92rem/1 var(--app-font-sans,'Bricolage Grotesque',sans-serif);cursor:pointer;transition:background .2s ease,transform .2s ease}
        .td-button:hover{background:#963e2d;transform:translateY(-1px)}
        .td-button:focus-visible,.td-reset:focus-visible{outline:3px solid #d7a548;outline-offset:3px}
        .td-button:disabled{cursor:default;opacity:.75;transform:none}
        .td-button svg{width:16px;height:16px}
        .td-reset{border:0;background:transparent;color:var(--td-muted);padding:.65rem .3rem;font:500 .8rem/1 var(--app-font-sans,'Bricolage Grotesque',sans-serif);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
        .td-house-panel{display:flex;flex-direction:column;justify-content:space-between;min-height:390px;padding:1.5rem 1.5rem 1.2rem;background:#f6eddf;overflow:hidden}
        .td-house-top{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem}
        .td-house-top p{margin:0;color:var(--td-muted);font:500 .65rem/1.4 var(--app-font-mono,monospace);letter-spacing:.12em;text-transform:uppercase}
        .td-house-top h3{margin:.4rem 0 0;font-family:var(--app-font-serif,'Instrument Serif',Georgia,serif);font-size:1.8rem;font-weight:400;line-height:1.05}
        .td-house-day{border:1px solid var(--td-line);padding:.42rem .55rem;color:#745c45;font:500 .63rem/1 var(--app-font-mono,monospace);white-space:nowrap}
        .td-house-art{position:relative;display:flex;align-items:center;justify-content:center;min-height:220px}
        .td-house-svg{position:relative;width:min(100%,380px);height:auto;overflow:visible}
        .td-house-progress-fill{transition:clip-path .55s cubic-bezier(.2,.7,.2,1)}
        .td-mud-mark{animation:td-mud-settle .32s cubic-bezier(.2,.7,.2,1) both}
        .td-house-door{transform-origin:50% 80%;animation:td-mud-settle .45s ease-out both}
        .td-flame{transform-origin:50% 72%;animation:td-flame-glow .9s ease-in-out infinite alternate}
        .td-bird-svg{position:relative;display:block;width:88px;height:auto;overflow:visible}
        .td-bird-idle{position:absolute;right:4%;bottom:5%;z-index:3;filter:drop-shadow(0 4px 5px rgba(61,38,26,.16));transform:perspective(700px) rotateY(-5deg) rotateZ(-3deg)}
        .td-bird-flight{position:absolute;left:3%;top:8%;z-index:5;animation:td-bird-flight 2.5s cubic-bezier(.22,.62,.28,1) both}
        .td-bird-flight .td-bird-svg{filter:drop-shadow(0 7px 8px rgba(61,38,26,.2));transform-style:preserve-3d;animation:td-bird-bob .48s ease-in-out infinite alternate}
        .td-bird-wing{transform-box:view-box;transform-origin:78% 41%;filter:drop-shadow(0 2px 2px rgba(72,40,27,.2));animation:td-wing-flap .42s cubic-bezier(.42,0,.58,1) infinite}
        .td-mud-drop{position:absolute;left:55%;top:27%;z-index:6;width:13px;height:13px;border-radius:65% 20% 65% 20%;background:#a94f37;opacity:0;filter:drop-shadow(0 2px 2px rgba(68,37,25,.2));transform:rotate(45deg);animation:td-mud-drop .78s 1.42s cubic-bezier(.35,.02,.7,.4) both}
        @keyframes td-bird-flight{0%{opacity:0;left:0;top:36%;transform:perspective(700px) translate3d(0,38px,-10px) scale(.72) rotate(-8deg) rotateY(-16deg)}12%{opacity:1;left:4%;top:16%;transform:perspective(700px) translate3d(12px,18px,8px) scale(.86) rotate(-2deg) rotateY(-10deg)}42%{opacity:1;left:36%;top:4%;transform:perspective(700px) translate3d(0,0,22px) scale(1) rotate(2deg) rotateY(-5deg)}60%{opacity:1;left:43%;top:24%;transform:perspective(700px) translate3d(0,0,8px) scale(.96) rotate(5deg) rotateY(4deg)}76%{opacity:1;left:55%;top:18%;transform:perspective(700px) translate3d(0,-4px,12px) scale(.94) rotate(1deg) rotateY(0)}100%{opacity:0;left:78%;top:4%;transform:perspective(700px) translate3d(0,-10px,-8px) scale(.76) rotate(-6deg) rotateY(-12deg)}}
        @keyframes td-bird-bob{from{transform:translateY(-3px) rotate(-1deg)}to{transform:translateY(4px) rotate(1.5deg)}}
        @keyframes td-wing-flap{0%{transform:rotate(-12deg) scaleY(.92)}50%{transform:rotate(15deg) scaleY(1.06)}100%{transform:rotate(-12deg) scaleY(.92)}}
        @keyframes td-mud-drop{0%{opacity:0;transform:translate(28px,-28px) rotate(45deg) scale(.5)}20%{opacity:1}82%{opacity:1;transform:translate(0,62px) rotate(45deg) scale(1)}100%{opacity:0;transform:translate(-4px,78px) rotate(45deg) scale(1.25)}}
        @keyframes td-mud-settle{0%{opacity:0;transform:translateY(-7px) scale(.65)}100%{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes td-flame-glow{from{filter:drop-shadow(0 0 2px rgba(255,185,75,.35));transform:scale(.97)}to{filter:drop-shadow(0 0 9px rgba(255,185,75,.8));transform:scale(1.04)}}
        .td-house-caption{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;border-top:1px solid var(--td-line);padding-top:.8rem}
        .td-house-caption strong{font-size:.86rem;font-weight:600}
        .td-house-caption span{max-width:190px;color:var(--td-muted);font-size:.76rem;line-height:1.4;text-align:right}
        .td-footnote{margin:.85rem 0 0;color:var(--td-muted);font-size:.72rem;line-height:1.5}
        .td-live{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
        @media(max-width:760px){.td-grid{grid-template-columns:1fr}.td-journey{border-right:0;border-bottom:1px solid var(--td-line)}.td-house-panel{min-height:350px}.td-house-art{min-height:190px}}
        @media(max-width:440px){.td-daynum strong{font-size:4rem}.td-milestone{font-size:.62rem}.td-house-caption{display:block}.td-house-caption span{display:block;text-align:left;margin-top:.25rem}.td-controls{align-items:stretch}.td-button{width:100%}}
        @media(prefers-reduced-motion:reduce){.td-demo *,.td-demo *:before,.td-demo *:after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>
      <header className="td-head">
        <span className="td-preview-label">Prévia interativa · demonstração local</span>
        <p className="td-kicker" style={{ marginTop: "1.25rem" }}>Um gesto de cada vez</p>
        <h2 id="td-heading" className="td-heading">O cuidado também cria raízes.</h2>
         <p className="td-intro">A cada tarefa concluída, o João-de-Barro leva uma porção de barro e a casa cresce um pouco. No dia 7, ela fica completa, com a chama acesa.</p>
      </header>

      <div className="td-grid">
        <div className="td-journey">
          <div className="td-dayline">
            <div className="td-daynum" aria-label={`Dia ${day} de 7`}>
              <strong data-testid="text-progress-day">{String(day).padStart(2, "0")}</strong>
              <span>dia da<br />prática</span>
            </div>
            <div className="td-day-total">DE 7<br />DIAS</div>
          </div>
          <div className="td-track" role="progressbar" aria-label="Progresso da prática de 7 dias" aria-valuemin={0} aria-valuemax={7} aria-valuenow={day}>
            <div className="td-track-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="td-milestones" aria-label="Marcos da jornada">
            {milestones.map((milestone) => (
              <div key={milestone.day} className={`td-milestone${day >= milestone.day ? " is-reached" : ""}`} data-testid={`milestone-${milestone.day}`}>
                <b>dia {milestone.day}</b>{milestone.title}
              </div>
            ))}
          </div>
          <div className="td-action" aria-live="polite">
            <div className="td-action-top">
               <span className="td-pill">{complete ? (isAnimating ? "Última tarefa · preparando a chama" : "Prática concluída") : `Tarefa de hoje · ${nextAction.label}`}</span>
              <span className="td-small">{complete ? "7 de 7" : `Dia ${day + 1}`}</span>
            </div>
             <p>{complete ? (isAnimating ? "O João está colocando a última porção de barro. A chama acende quando a casa fica pronta." : "Você chegou ao fim desta prévia. Em uma semana de pequenos gestos, a casa se completa.") : nextAction.action}</p>
          </div>
          <div className="td-controls">
             {complete && !isAnimating ? (
               <button className="td-button" type="button" onClick={resetDemo} data-testid="button-reset-demo-complete">
                 Recomeçar a prévia
                 <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.5M4 4v3h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
               </button>
             ) : (
               <button className="td-button" type="button" onClick={completeTask} disabled={isAnimating} data-testid="button-complete-demo-task">
                 {isAnimating ? (complete ? "Acendendo a chama..." : "João está levando o barro...") : "Concluir tarefa de hoje"}
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            )}
             {day > 0 && !complete && !isAnimating && <button className="td-reset" type="button" onClick={resetDemo} data-testid="button-reset-demo">Zerar prévia</button>}
          </div>
          <p className="td-footnote">Esta é apenas uma demonstração neste navegador. O progresso não é salvo. Cuidar é uma prática, não uma garantia de resultado.</p>
        </div>

        <div className="td-house-panel">
          <div className="td-house-top">
            <div><p>O lar do João-de-Barro</p><h3>Construído gesto<br />a gesto.</h3></div>
            <span className="td-house-day">DIA {String(day).padStart(2, "0")}</span>
          </div>
          <div className="td-house-art">
             <HouseIllustration day={visibleDay} />
             {isAnimating ? (
               <>
                 <div key={flightKey} className="td-bird-flight"><BuilderBird className="td-bird-in-flight" /></div>
                 <span key={`mud-${flightKey}`} className="td-mud-drop" aria-hidden="true" />
               </>
             ) : (
               <BuilderBird className="td-bird-idle" />
             )}
          </div>
          <div className="td-house-caption">
            <strong data-testid="text-house-stage">{stage.name}</strong>
            <span>{stage.note}</span>
          </div>
        </div>
      </div>
      <p className="td-live" role="status" aria-live="polite">
         {complete ? (isAnimating ? "Dia 7 de 7. João-de-Barro está colocando a última porção de barro." : "Prévia concluída. A casa do João-de-Barro está completa e a chama está acesa.") : `Dia ${day} de 7. ${stage.name}. ${nextMilestone ? `Próximo marco: dia ${nextMilestone.day}, ${nextMilestone.title}.` : "Todos os marcos concluídos."}`}
      </p>
    </section>
  );
}
