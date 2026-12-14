import { useState } from "react";
import { PILLARS } from "@/lib/brand";

const sampleActions = [
  { pillar: PILLARS[0], label: "Tempo", action: "Separe 15 minutos sem celular para conversar, sem precisar chegar a uma conclusão." },
  { pillar: PILLARS[2], label: "Atenção", action: "Pergunte como foi a melhor parte do dia — e escute até o fim." },
  { pillar: PILLARS[1], label: "União", action: "Escolham juntos uma pequena decisão para esta semana." },
  { pillar: PILLARS[3], label: "Memória", action: "Compartilhe uma lembrança de vocês e o que ela ainda significa." },
  { pillar: PILLARS[4], label: "Olhar", action: "Diga uma coisa específica que você admira na outra pessoa." },
  { pillar: PILLARS[5], label: "Recomeço", action: "Retome com calma uma conversa que ficou pela metade." },
];

const milestones = [
  { day: 7, title: "Primeiros sinais" },
  { day: 14, title: "Um jeito de cuidar" },
  { day: 21, title: "Mais perto de casa" },
  { day: 30, title: "Um mês de prática" },
];

const mascotSrc = `${import.meta.env.BASE_URL}tuamor-mascot.png`;

function HouseIllustration({ day }: { day: number }) {
  const stage = day >= 30 ? 4 : day >= 21 ? 3 : day >= 14 ? 2 : day >= 7 ? 1 : 0;
  return (
    <svg className="td-house-svg" viewBox="0 0 380 260" role="img" aria-labelledby="td-house-title td-house-desc">
      <title id="td-house-title">A casa do João-de-Barro ao longo da jornada</title>
      <desc id="td-house-desc">
        {stage === 0 ? "Um pequeno ninho começa a tomar forma." :
          stage === 1 ? "A base da casa está sendo construída." :
          stage === 2 ? "As paredes da casa já estão de pé." :
          stage === 3 ? "A casa ganhou telhado e está quase pronta." :
          "A casa está completa, com uma luz acolhedora na janela."}
      </desc>
      <ellipse cx="190" cy="225" rx="142" ry="17" fill="#d8bd98" opacity=".52" />
      <path d="M55 215c34-17 55-12 82-9 36 4 62-9 96-5 34 4 62 15 94 9v17H55z" fill="#b8a37a" />
      <path d="M118 204c13-26 37-43 70-43s57 17 74 43c-17 13-39 18-70 18-32 0-57-5-74-18z" fill="#d97b4e" stroke="#75442f" strokeWidth="4" strokeLinejoin="round" />
      <path d="M132 198c14-18 33-28 56-28 25 0 44 10 59 28-15 8-34 12-58 12-23 0-42-4-57-12z" fill="#e9a16a" />
      <path d="M126 204c24 9 48 12 66 12 24 0 45-4 63-12" fill="none" stroke="#bd613e" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <g className={stage >= 1 ? "td-house-part td-house-part--visible" : "td-house-part"}>
        <path d="M103 163c22-25 48-39 79-39 35 0 62 19 88 47v37c-28-4-52-4-79-1-35 4-64 12-91-2z" fill="#c96845" stroke="#75442f" strokeWidth="3" strokeLinejoin="round" />
        <path d="M121 161c19-17 37-24 61-24 27 0 45 12 66 30" fill="none" stroke="#efb77f" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className={stage >= 2 ? "td-house-part td-house-part--visible" : "td-house-part"}>
        <path d="M128 159c14-18 32-26 54-26 23 0 43 9 60 27v53c-24-3-46-2-69 1-17 2-32 4-45 1z" fill="#e8a16a" stroke="#75442f" strokeWidth="3" strokeLinejoin="round" />
        <path d="M137 167c12-8 27-12 44-12 19 0 36 6 51 17" fill="none" stroke="#f4c58e" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className={stage >= 3 ? "td-house-part td-house-part--visible" : "td-house-part"}>
        <path d="M112 158c18-29 42-44 70-44 29 0 53 14 77 43l-20 11c-17-18-35-27-57-27-21 0-39 8-55 25z" fill="#a84f37" stroke="#75442f" strokeWidth="3" strokeLinejoin="round" />
        <path d="M127 151c16-20 34-30 55-30 23 0 42 11 60 31" fill="none" stroke="#d98254" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className={stage >= 4 ? "td-house-part td-house-part--visible" : "td-house-part"}>
        <rect x="169" y="177" width="28" height="34" rx="12" fill="#6f402f" />
        <rect x="174" y="181" width="18" height="25" rx="8" fill="#f3c969" />
        <path d="M183 183v21m-8-11h16" stroke="#fff0c8" strokeWidth="2" opacity=".7" />
        <circle cx="183" cy="192" r="26" fill="#f3c969" opacity=".15" />
      </g>
      <path d="M43 209c14-8 20-20 27-30m252 23c12-2 20-8 28-17" fill="none" stroke="#78906b" strokeWidth="4" strokeLinecap="round" />
      <path d="M82 101c-2-21 4-33 15-43m201 45c2-17-2-29-10-39" fill="none" stroke="#8f9c69" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <circle cx="99" cy="53" r="3" fill="#c17b51" />
      <circle cx="294" cy="69" r="2.5" fill="#c17b51" />
    </svg>
  );
}

function stageCopy(day: number) {
  if (day >= 30) return { name: "Casa pronta", note: "Um mês de pequenos gestos, no seu ritmo." };
  if (day >= 21) return { name: "O lar ganha forma", note: "O telhado aparece. Falta pouco para fechar este ciclo." };
  if (day >= 14) return { name: "Paredes que acolhem", note: "A casa cresce, gesto a gesto." };
  if (day >= 7) return { name: "Uma base firme", note: "Os primeiros tijolos já encontraram seu lugar." };
  return { name: "Um começo pequeno", note: "Toda casa começa com um primeiro gesto." };
}

export default function ProgressDemo() {
  const [day, setDay] = useState(0);
  const complete = day >= 30;
  const nextAction = sampleActions[day % sampleActions.length];
  const stage = stageCopy(day);
  const progress = (day / 30) * 100;
  const nextMilestone = milestones.find((milestone) => milestone.day > day);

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
        .td-house-art:before{content:"";position:absolute;width:185px;height:185px;border-radius:50%;background:#ead8bc;opacity:.58}
        .td-house-svg{position:relative;width:min(100%,380px);height:auto;overflow:visible}
        .td-house-part{opacity:0;transform:translateY(5px);transition:opacity .5s ease,transform .5s ease}
        .td-house-part--visible{opacity:1;transform:translateY(0)}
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
         <p className="td-intro">Imagine uma pequena tarefa por dia. Ao longo de 30 dias, cada gesto ajuda a cultivar a relação — e a casa do João-de-Barro cresce junto com o caminho.</p>
      </header>

      <div className="td-grid">
        <div className="td-journey">
          <div className="td-dayline">
            <div className="td-daynum" aria-label={`Dia ${day} de 30`}>
              <strong data-testid="text-progress-day">{String(day).padStart(2, "0")}</strong>
              <span>dia da<br />prática</span>
            </div>
            <div className="td-day-total">DE 30<br />DIAS</div>
          </div>
          <div className="td-track" role="progressbar" aria-label="Progresso da prática de 30 dias" aria-valuemin={0} aria-valuemax={30} aria-valuenow={day}>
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
               <span className="td-pill">{complete ? "Prática concluída" : `Tarefa de hoje · ${nextAction.label}`}</span>
              <span className="td-small">{complete ? "30 de 30" : `Dia ${day + 1}`}</span>
            </div>
            <p>{complete ? "Você chegou ao fim desta prévia. Um mês de prática pode começar com uma escolha pequena, feita no seu próprio ritmo." : nextAction.action}</p>
          </div>
          <div className="td-controls">
            {!complete ? (
              <button className="td-button" type="button" onClick={() => setDay((current) => Math.min(30, current + 1))} data-testid="button-complete-demo-task">
                 Concluir tarefa de hoje
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            ) : (
              <button className="td-button" type="button" onClick={() => setDay(0)} data-testid="button-reset-demo-complete">
                Recomeçar a prévia
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.5M4 4v3h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            )}
            {day > 0 && !complete && <button className="td-reset" type="button" onClick={() => setDay(0)} data-testid="button-reset-demo">Zerar prévia</button>}
          </div>
          <p className="td-footnote">Esta é apenas uma demonstração neste navegador. O progresso não é salvo. Cuidar é uma prática, não uma garantia de resultado.</p>
        </div>

        <div className="td-house-panel">
          <div className="td-house-top">
            <div><p>O lar do João-de-Barro</p><h3>Construído gesto<br />a gesto.</h3></div>
            <span className="td-house-day">DIA {String(day).padStart(2, "0")}</span>
          </div>
          <div className="td-house-art">
            <HouseIllustration day={day} />
             <img src={mascotSrc} alt="João-de-Barro, mascote do TuAmor, ao lado de sua casa" style={{ position: "absolute", width: "76px", height: "auto", right: "4%", bottom: "8%", objectFit: "contain" }} />
          </div>
          <div className="td-house-caption">
            <strong data-testid="text-house-stage">{stage.name}</strong>
            <span>{stage.note}</span>
          </div>
        </div>
      </div>
      <p className="td-live" role="status" aria-live="polite">
        {complete ? "Prévia concluída. A casa do João-de-Barro está completa." : `Dia ${day} de 30. ${stage.name}. ${nextMilestone ? `Próximo marco: dia ${nextMilestone.day}, ${nextMilestone.title}.` : "Todos os marcos concluídos."}`}
      </p>
    </section>
  );
}
