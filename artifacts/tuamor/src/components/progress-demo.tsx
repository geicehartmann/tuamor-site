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

const gameAssetsPath = `${import.meta.env.BASE_URL}assets/game`;
const gameAssetVersion = "51ae4a098b3e9a6b";
const gameAssetUrl = (filename: string) => `${gameAssetsPath}/${filename}?v=${gameAssetVersion}`;
const nestFrames = Array.from({ length: 7 }, (_, index) => gameAssetUrl(`casinha-dia-${index + 1}.png`));
const birdFrames = Array.from({ length: 6 }, (_, index) => gameAssetUrl(`passaro-voando-${index + 1}.png`));
const perchedBird = gameAssetUrl("passaro-pousado.png");
const allGameAssets = [...nestFrames, ...birdFrames, perchedBird];

function NestImage({ day }: { day: number }) {
  if (day < 1) return null;
  return (
    <img
      className="td-nest-image"
      src={nestFrames[day - 1]}
      alt={`Casa de barro no dia ${day} de 7`}
      draggable={false}
    />
  );
}

function FlappingBird({ frame, landed }: { frame: number; landed: boolean }) {
  return (
    <img
      className="td-bird-sprite"
      src={landed ? perchedBird : birdFrames[frame]}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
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
  const [birdFrame, setBirdFrame] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [assetsFailed, setAssetsFailed] = useState(false);
  const complete = day >= 7;
  const nextAction = sampleActions[day % sampleActions.length];
  const visibleDay = isAnimating && !hasDeposited ? Math.max(0, day - 1) : day;
  const nestStageDay = Math.max(visibleDay, 1);
  const showBird = isAnimating || complete;
  const stage = isAnimating
    ? {
        name: "Construindo gesto a gesto",
        note: hasDeposited ? "A nova porção de barro entrou na casa." : "O João leva barro até a casa em um voo leve.",
      }
    : stageCopy(day);
  const progress = (day / 7) * 100;
  const nextMilestone = milestones.find((milestone) => milestone.day > day);

  useEffect(() => {
    let isMounted = true;
    const images: HTMLImageElement[] = [];
    const loads = allGameAssets.map((src) => {
      const image = new Image();
      images.push(image);
      const load = new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error(`Não foi possível carregar ${src}`));
      });
      image.src = src;
      if (image.complete && image.naturalWidth > 0) return Promise.resolve();
      return load;
    });

    Promise.all(loads)
      .then(() => {
        if (isMounted) setAssetsReady(true);
      })
      .catch((error: unknown) => {
        console.error("Falha ao carregar as imagens da jornada do TuAmor.", error);
        if (isMounted) setAssetsFailed(true);
      });

    return () => {
      isMounted = false;
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

  useEffect(() => {
    if (!assetsReady || !isAnimating) return;
    const timer = window.setInterval(() => {
      setBirdFrame((frame) => (frame + 1) % birdFrames.length);
    }, 125);
    return () => window.clearInterval(timer);
  }, [assetsReady, isAnimating]);

  useEffect(() => {
    if (!isAnimating) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const depositTimer = window.setTimeout(() => setHasDeposited(true), reducedMotion ? 0 : 2200);
    const finishTimer = window.setTimeout(() => setIsAnimating(false), reducedMotion ? 60 : 3000);
    return () => {
      window.clearTimeout(depositTimer);
      window.clearTimeout(finishTimer);
    };
  }, [isAnimating, flightKey]);

  const completeTask = () => {
    if (complete || isAnimating) return;
    setHasDeposited(false);
    setBirdFrame(0);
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
        .td-house-art{position:relative;display:flex;align-items:flex-end;justify-content:center;flex:0 0 auto;aspect-ratio:1.82/1;min-height:0;overflow:hidden}
        .td-nest-stage{position:absolute;left:58%;bottom:0;width:46%;aspect-ratio:411/393;transform:translateX(-50%)}
        .td-nest-stage[data-nest-day="1"]{--drop-target:54.5%}
        .td-nest-stage[data-nest-day="2"]{--drop-target:47.8%}
        .td-nest-stage[data-nest-day="3"]{--drop-target:37.9%}
        .td-nest-stage[data-nest-day="4"]{--drop-target:23.4%}
        .td-nest-stage[data-nest-day="5"]{--drop-target:16.3%}
        .td-nest-stage[data-nest-day="6"]{--drop-target:12.7%}
        .td-nest-stage[data-nest-day="7"]{--drop-target:10.2%}
        .td-final-glow{position:absolute;left:50%;top:54%;z-index:0;width:84%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,196,116,.36) 0%,rgba(255,196,116,.16) 44%,rgba(255,196,116,0) 72%);opacity:0;transform:translate(-50%,-50%);transition:opacity .75s ease}
        .td-final-glow.is-visible{opacity:1}
        .td-nest-image{position:absolute;inset:0;z-index:1;display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom;transform-origin:center bottom;animation:td-nest-reveal .48s cubic-bezier(.2,.7,.2,1) both}
        .td-bird-position{position:absolute;left:63%;bottom:0;z-index:4;width:34%}
        .td-bird-sprite{display:block;width:100%;height:auto;user-select:none}
        .td-bird-flight{animation:td-bird-flight 3s cubic-bezier(.28,.12,.62,1) both}
        .td-bird-final-flight{animation:td-bird-final-flight 3s cubic-bezier(.28,.12,.62,1) both}
        .td-bird-landed{left:21.2%;bottom:3.84%;width:19.55%}
        .td-bird-landed .td-bird-sprite{transform:scaleX(-1)}
        .td-mud-drop{position:absolute;left:50%;top:0;z-index:5;width:8px;height:8px;border-radius:50%;background:#B8673F;opacity:0;transform:translate(-50%,-14px) scale(.7);animation:td-mud-drop .65s 1.55s cubic-bezier(.35,.15,.55,1) both}
        @keyframes td-bird-flight{0%{opacity:0;left:-35%;bottom:12%;transform:translate3d(0,8px,0) scale(.94) rotate(-4deg)}10%{opacity:1;left:-23%;bottom:18%;transform:translate3d(0,0,0) scale(.97) rotate(-2deg)}28%{opacity:1;left:-5%;bottom:27%;transform:translate3d(0,-3px,0) scale(1) rotate(1deg)}45%{opacity:1;left:29%;bottom:35%;transform:translate3d(0,0,0) scale(1) rotate(0)}55%{opacity:1;left:33%;bottom:32%;transform:translate3d(0,2px,0) scale(1) rotate(1deg)}68%{opacity:1;left:55%;bottom:24%;transform:translate3d(0,0,0) scale(.99) rotate(2deg)}84%{opacity:1;left:88%;bottom:12%;transform:translate3d(0,0,0) scale(.96) rotate(1deg)}100%{opacity:0;left:110%;bottom:8%;transform:translate3d(0,-5px,0) scale(.92) rotate(-2deg)}}
        @keyframes td-bird-final-flight{0%{opacity:0;left:-35%;bottom:12%;width:34%;transform:translate3d(0,8px,0) scale(.94) rotate(-4deg)}10%{opacity:1;left:-23%;bottom:18%;width:34%;transform:translate3d(0,0,0) scale(.97) rotate(-2deg)}28%{opacity:1;left:-5%;bottom:27%;width:34%;transform:translate3d(0,-3px,0) scale(1) rotate(1deg)}45%{opacity:1;left:29%;bottom:35%;width:34%;transform:translate3d(0,0,0) scale(1) rotate(0)}55%{opacity:1;left:33%;bottom:32%;width:34%;transform:translate3d(0,2px,0) scale(1) rotate(1deg)}68%{opacity:1;left:55%;bottom:24%;width:34%;transform:translate3d(0,0,0) scale(.99) rotate(2deg)}80%{opacity:1;left:43%;bottom:17%;width:31%;transform:translate3d(0,0,0) scale(.98) rotate(1deg)}90%{opacity:1;left:29%;bottom:7%;width:23%;transform:translate3d(0,0,0) scale(.98) rotate(0)}96%{opacity:1;left:22%;bottom:3.84%;width:19.55%;transform:translate3d(0,0,0) scale(1) rotate(0)}100%{opacity:1;left:21.2%;bottom:3.84%;width:19.55%;transform:translate3d(0,0,0) scale(1) rotate(0)}}
        @keyframes td-nest-reveal{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
        @keyframes td-mud-drop{0%{opacity:0;top:0;transform:translate(-50%,-14px) scale(.7)}18%{opacity:1;transform:translate(-50%,-50%) scale(1)}90%{opacity:1;top:var(--drop-target);transform:translate(-50%,-50%) scale(1)}100%{opacity:0;top:var(--drop-target);transform:translate(-50%,-50%) scale(.7)}}
        @keyframes td-mud-settle{0%{opacity:0;transform:translateY(-7px) scale(.65)}100%{opacity:1;transform:translateY(0) scale(1)}}
        .td-house-caption{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;border-top:1px solid var(--td-line);padding-top:.8rem}
        .td-house-caption strong{font-size:.86rem;font-weight:600}
        .td-house-caption span{max-width:190px;color:var(--td-muted);font-size:.76rem;line-height:1.4;text-align:right}
        .td-footnote{margin:.85rem 0 0;color:var(--td-muted);font-size:.72rem;line-height:1.5}
        .td-live{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
        @media(max-width:760px){.td-grid{grid-template-columns:1fr}.td-journey{border-right:0;border-bottom:1px solid var(--td-line)}.td-house-panel{min-height:350px}.td-house-art{min-height:0}}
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
            <div className="td-nest-stage" data-nest-day={nestStageDay}>
              <span className={`td-final-glow${nestStageDay === 7 ? " is-visible" : ""}`} aria-hidden="true" />
              {assetsReady && (
                <NestImage key={`${nestStageDay}-${hasDeposited ? flightKey : 0}`} day={nestStageDay} />
              )}
              {assetsReady && isAnimating && <span key={`mud-${flightKey}`} className="td-mud-drop" aria-hidden="true" />}
            </div>
            {assetsReady && showBird && (
              <div
                key={flightKey}
                className={`td-bird-position ${isAnimating ? (complete ? "td-bird-final-flight" : "td-bird-flight") : "td-bird-landed"}`}
              >
                <FlappingBird frame={birdFrame} landed={complete && !isAnimating} />
              </div>
            )}
          </div>
          <div className="td-house-caption">
            <strong data-testid="text-house-stage">{stage.name}</strong>
            <span>{stage.note}</span>
          </div>
        </div>
      </div>
      <p className="td-live" role="status" aria-live="polite">
         {assetsFailed ? "Não foi possível carregar as imagens da jornada." : complete ? (isAnimating ? "Dia 7 de 7. João-de-Barro está colocando a última porção de barro." : "Prévia concluída. A casa do João-de-Barro está completa e a chama está acesa.") : `Dia ${day} de 7. ${stage.name}. ${nextMilestone ? `Próximo marco: dia ${nextMilestone.day}, ${nextMilestone.title}.` : "Todos os marcos concluídos."}`}
      </p>
    </section>
  );
}
