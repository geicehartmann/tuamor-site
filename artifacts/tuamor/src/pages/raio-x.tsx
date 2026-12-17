import { MiniFooter } from "@/components/legal-links";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Download, Loader2, MessageCircle, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { SendGestureButton } from "@/components/send-gesture";
import { LeadForm } from "@/components/lead-form";
import { Logo } from "@/components/wordmark";
import { PILLARS } from "@/lib/brand";
import { setPageMetadata } from "@/lib/metadata";
import { ANSWERS, PHASES, PHASE_COLORS, QUESTIONS, cleanName, microActionFor, phaseBySlug, phaseForScore, strongestWeakest } from "@/lib/raio-x";
import { buildShareImage } from "@/lib/raio-x-share";

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const house = (file: string) => assetUrl(`assets/game/${file}`);
const BTN = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]";
const BTN_PRIMARY = `${BTN} bg-[#a63f2b] text-[#fff8ed] hover:bg-[#873321]`;
const BTN_SECONDARY = `${BTN} border border-[#c9a98b] text-[#a34c34] hover:bg-[#eee2d2]`;

export default function RaioX() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const inviter = cleanName(params.get("de"));
  const inviterPhase = phaseBySlug(params.get("fase"));
  const invited = !!inviterPhase;

  const [step, setStep] = useState(0); // 0 abertura, 1-6 perguntas, 7 resultado
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPageMetadata("Raio-X do casal | TuAmor", "6 perguntas, 1 minuto. Descubra em que fase está a casinha de vocês.");
  }, []);
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const total = answers.reduce((a, b) => a + b, 0);
  const phase = phaseForScore(total);
  const phaseIndex = PHASES.indexOf(phase);
  const { hi, lo } = strongestWeakest(answers.length === 6 ? answers : [1, 1, 1, 1, 1, 1]);
  const firstName = cleanName(name).split(" ")[0] ?? "";

  const answer = (value: number) => {
    const next = [...answers.slice(0, step - 1), value];
    setAnswers(next);
    setStep(step + 1);
  };

  const restart = () => { setAnswers([]); setStep(0); setNotice(""); };

  const inviteLink = () => {
    const q = new URLSearchParams();
    if (firstName) q.set("de", firstName);
    q.set("fase", phase.slug);
    return `${window.location.origin}${import.meta.env.BASE_URL}raio-x?${q.toString()}`;
  };

  const callPartner = () => {
    const text = `Fiz o Raio-X do casal do TuAmor e a nossa casinha está na fase ${phase.name}. Faz o seu pra gente comparar? ${inviteLink()}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const share = async () => {
    setBusy(true); setNotice("");
    try {
      const blob = await buildShareImage({ name: firstName, phase: phase.name, phrase: phase.phrase, house: phase.house, slug: phase.slug });
      const file = new File([blob], "raio-x-tuamor.png", { type: "image/png" });
      const mobile = window.matchMedia("(pointer: coarse)").matches;
      if (mobile && navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], title: "Raio-X do casal | TuAmor" }); setBusy(false); return; }
        catch (e) { if ((e as Error).name === "AbortError") { setBusy(false); return; } }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "raio-x-tuamor.png"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      setNotice("Imagem baixada. Agora é só compartilhar.");
    } catch {
      setNotice("Não deu para gerar a imagem agora. Tente de novo.");
    }
    setBusy(false);
  };

  const progress = (
    <div className="flex gap-1.5" role="progressbar" aria-valuemin={0} aria-valuemax={6} aria-valuenow={Math.max(0, step - 1)} aria-label="Progresso do Raio-X">
      {PILLARS.map((p, i) => <span key={p.l} className="h-2 flex-1 rounded-full transition-all duration-500" style={{ background: i < step ? p.color : "#e3d6c3", opacity: i === step - 1 ? 1 : i < step ? .85 : 1 }} />)}
    </div>
  );

  return (
    <div className="landing-shell min-h-[100dvh] overflow-x-clip bg-[#f7f0e5] text-[#382319]">
      <header className="border-b border-[#d9cbb9]">
        <div className="mx-auto flex h-[76px] max-w-[1100px] items-center justify-between px-5 sm:px-10">
          <Link href="/" aria-label="TuAmor, início"><Logo size="md" /></Link>
          <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#795f49] hover:text-[#c6442e]">Voltar ao site</Link>
        </div>
      </header>
      <div ref={topRef} className="scroll-mt-0" />

      <main className="mx-auto max-w-[760px] px-5 py-10 sm:px-10 sm:py-16">
        {step === 0 && (
          <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="text-center" data-testid="raiox-intro">
            {invited && <p className="mono mb-5 inline-block rounded-full bg-[#fbe3d0] px-4 py-2 text-[11px] uppercase tracking-[.12em] text-[#a94f34]" data-testid="text-raiox-invited">{inviter ? `${inviter} te convidou` : "Você foi convidado(a)"}</p>}
            <img src={house("casinha-dia-3.png")} alt="" className="mx-auto h-36 w-auto drop-shadow-[0_18px_20px_rgba(58,34,20,.16)]" draggable={false} />
            <h1 className="serif mt-6 text-5xl leading-[1] sm:text-6xl">Raio-X do casal</h1>
            <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-[#6d5949]">6 perguntas, 1 minuto. Descubra em que fase está a casinha de vocês.</p>
            <form className="mx-auto mt-8 max-w-sm text-left" onSubmit={(e) => { e.preventDefault(); setStep(1); }}>
              <label htmlFor="rx-name" className="text-sm font-semibold text-[#493629]">Seu primeiro nome <span className="font-normal text-[#806c59]">(opcional)</span></label>
              <input id="rx-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} autoComplete="given-name" className="mt-2 h-12 w-full rounded-xl border border-[#d9cbb9] bg-[#fbf5eb] px-4 text-[15px] outline-none focus:border-[#d45534]" data-testid="input-raiox-name" />
              <button type="submit" className={`${BTN_PRIMARY} mt-5 h-14 w-full`} data-testid="button-raiox-start">Começar <ArrowRight className="h-4 w-4" /></button>
            </form>
            <p className="mx-auto mt-6 max-w-sm text-xs leading-relaxed text-[#806c59]">Não é teste psicológico nem diagnóstico. É um jeito leve de olhar para a relação.</p>
          </motion.section>
        )}

        {step >= 1 && step <= 6 && (() => {
          const q = QUESTIONS[step - 1];
          const p = PILLARS[step - 1];
          return (
            <section data-testid="raiox-question">
              {progress}
              <div className="mt-3 flex items-center justify-between text-xs text-[#806c59]"><span className="mono uppercase tracking-[.14em]">Pergunta {step} de 6</span></div>
              <motion.div key={step} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .3 }}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl text-2xl font-bold" style={{ background: p.color, color: p.ink }}>{q.l}</span>
                  <span className="serif text-3xl text-[#a94f34]">{q.label}</span>
                </div>
                <h1 className="serif mt-5 text-4xl leading-[1.05] sm:text-5xl">Nos últimos 30 dias, {q.text}</h1>
                <div className="mt-8 grid gap-3" role="group" aria-label="Respostas">
                  {ANSWERS.map((a) => (
                    <button key={a.value} type="button" onClick={() => answer(a.value)} className={`min-h-14 rounded-2xl border px-5 text-left text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#d45534] hover:bg-[#fbe3d0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237] ${answers[step - 1] === a.value ? "border-[#d45534] bg-[#fbe3d0] text-[#a94f34]" : "border-[#d9cbb9] bg-[#fbf5eb] text-[#493629]"}`} data-testid={`button-raiox-answer-${a.value}`}>{a.label}</button>
                  ))}
                </div>
              </motion.div>
              <button type="button" onClick={() => setStep(step - 1)} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#795f49] hover:text-[#c6442e]" data-testid="button-raiox-back"><ArrowLeft className="h-4 w-4" /> Voltar</button>
            </section>
          );
        })()}

        {step === 7 && (
          <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} data-testid="raiox-result">
            <div className="text-center">
              <p className="mono text-[11px] uppercase tracking-[.16em] text-[#876d55]">{firstName ? `${firstName}, a casinha de vocês está na fase` : "A casinha de vocês está na fase"}</p>
              <img src={house(phase.house)} alt={`Casinha na fase ${phase.name}`} className="mx-auto mt-5 h-44 w-auto drop-shadow-[0_18px_20px_rgba(58,34,20,.16)]" draggable={false} />
              <h1 className="serif mt-4 text-6xl text-[#a63f2b] sm:text-7xl" data-testid="text-raiox-phase">{phase.name}</h1>
              <p className="serif mx-auto mt-3 max-w-md text-2xl leading-snug text-[#493426]">{phase.phrase}</p>
            </div>

            <div className="mt-10 rounded-[1.6rem] border border-[#d9cbb9] bg-[#fbf5eb] p-6">
              <p className="mono text-[10px] uppercase tracking-[.16em] text-[#876d55]">Termômetro das fases</p>
              <div className="mt-4 grid grid-cols-5 gap-1.5">
                {PHASES.map((p, i) => (
                  <div key={p.slug} className="text-center">
                    <span className="block h-3 rounded-full" style={{ background: p.color, opacity: i <= phaseIndex ? 1 : .3 }} />
                    <span className={`mt-2 block text-[11px] sm:text-xs ${i === phaseIndex ? "font-bold text-[#a63f2b]" : "text-[#806c59]"}`}>{p.name}</span>
                    <span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full" style={{ background: i === phaseIndex ? "#a63f2b" : "transparent" }} aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-[1.6rem] border border-[#d9cbb9] bg-[#fbf5eb] p-6">
              <p className="mono text-[10px] uppercase tracking-[.16em] text-[#876d55]">Suas seis letras</p>
              <ul className="mt-4 space-y-3">
                {PILLARS.map((p, i) => (
                  <li key={p.l} className="flex items-center gap-3" aria-label={`${p.name}: ${answers[i]} de 4`}>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold" style={{ background: p.color, color: p.ink }}>{p.l}</span>
                    <span className="w-20 shrink-0 text-sm text-[#604b3d]">{p.name}</span>
                    <span className="flex flex-1 gap-1">{[1, 2, 3, 4].map((n) => <span key={n} className="h-2.5 flex-1 rounded-full" style={{ background: n <= answers[i] ? p.color : "#e3d6c3" }} />)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[1.6rem] bg-[#fbe3d0] p-6">
                <p className="mono text-[10px] uppercase tracking-[.16em] text-[#a94f34]">O ponto mais forte de vocês</p>
                <p className="serif mt-3 text-3xl" data-testid="text-raiox-strongest">{PILLARS[hi].l} · {PILLARS[hi].name}</p>
              </div>
              <div className="rounded-[1.6rem] bg-[#382319] p-6 text-[#fff8ed]">
                <p className="mono text-[10px] uppercase tracking-[.16em] text-[#e5a36d]">Onde um gesto faz diferença</p>
                <p className="serif mt-3 text-3xl text-[#e99e52]" data-testid="text-raiox-weakest">{PILLARS[lo].l} · {PILLARS[lo].name}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#e3d0bc]">Que tal começar por aqui hoje: {microActionFor(lo)}</p>
                <SendGestureButton dark action={microActionFor(lo)} className="mt-4" />
              </div>
            </div>

            {invited && inviterPhase && (
              <div className="mt-8 rounded-[1.6rem] border border-[#e0b999] bg-gradient-to-b from-[#fff6e8] to-[#fbe7d0] p-6 text-center" data-testid="raiox-couple">
                <p className="mono text-[10px] uppercase tracking-[.16em] text-[#a94f34]">A casinha de vocês dois</p>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {[{ who: inviter || "Seu amor", ph: inviterPhase }, { who: firstName || "Você", ph: phase }].map(({ who, ph }) => (
                    <div key={who + ph.slug}>
                      <img src={house(ph.house)} alt={`Casinha na fase ${ph.name}`} className="mx-auto h-24 w-auto" draggable={false} />
                      <p className="mt-2 text-sm text-[#6d5949]">{who}</p>
                      <p className="serif text-3xl text-[#a63f2b]">{ph.name}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm font-semibold text-[#493629]">Uma conversa para hoje</p>
                <p className="serif mx-auto mt-1 max-w-md text-xl leading-snug text-[#493426]">{PHASES[Math.min(PHASES.indexOf(inviterPhase), phaseIndex)].talk}</p>
              </div>
            )}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={share} disabled={busy} className={`${BTN_PRIMARY} h-14`} data-testid="button-raiox-share">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Share2 className="h-4 w-4" />} Compartilhar meu resultado</button>
              <button type="button" onClick={callPartner} className={`${BTN_SECONDARY} h-14`} data-testid="button-raiox-invite"><MessageCircle className="h-4 w-4" /> Chamar meu amor para fazer também</button>
            </div>
            <p className="mt-3 min-h-5 text-center text-sm text-[#6d5949]" role="status">{notice && <span className="inline-flex items-center gap-1.5"><Download className="h-3.5 w-3.5" /> {notice}</span>}</p>
            <button type="button" onClick={restart} className="mx-auto mt-1 flex min-h-11 items-center text-sm font-semibold text-[#795f49] hover:text-[#c6442e]">Refazer o Raio-X</button>

            <section className="mt-12 rounded-[1.8rem] bg-[#382319] p-6 text-[#fff8ed] sm:p-8" data-testid="raiox-leadform">
              <h2 className="serif text-3xl leading-tight sm:text-4xl">Quer receber um gesto por dia para subir de fase?</h2>
              <div className="mt-6"><LeadForm source="raio-x" dark /></div>
              <p className="mt-6 text-center text-xs leading-relaxed text-[#e1d2c2]/70">O TuAmor não substitui terapia. Em situação de violência, ligue 180, gratuito e sigiloso.</p>
            </section>
          </motion.section>
        )}
      </main>
      <MiniFooter />
    </div>
  );
}
