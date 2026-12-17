import { MiniFooter } from "@/components/legal-links";
import { useEffect, useMemo } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Logo } from "@/components/wordmark";
import { PILLARS } from "@/lib/brand";
import { GESTOS, cleanText } from "@/lib/gestos";
import { setPageMetadata } from "@/lib/metadata";

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const BTN = "inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]";

export default function Gesto() {
  const { name, action } = useMemo(() => {
    const p = new URLSearchParams(window.location.search);
    const a = cleanText(p.get("a"), 220);
    return { name: cleanText(p.get("n"), 30), action: a || GESTOS[Math.floor(Math.random() * GESTOS.length)] };
  }, []);

  useEffect(() => {
    setPageMetadata("Você recebeu um gesto | TuAmor", "Alguém quer cuidar de vocês hoje. Veja o gesto que chegou para você.");
  }, []);

  return (
    <div className="landing-shell min-h-[100dvh] overflow-x-clip bg-[#f7f0e5] text-[#382319]">
      <div className="flex h-1.5">{PILLARS.map((p) => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
      <header className="mx-auto flex h-[76px] max-w-[900px] items-center px-5 sm:px-10">
        <Link href="/" aria-label="TuAmor, início"><Logo size="md" /></Link>
      </header>
      <main className="mx-auto max-w-[560px] px-5 pb-16 pt-6 sm:pt-10">
        <motion.article initial={{ opacity: 0, y: 18, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .7 }} className="relative rounded-[2rem] border border-[#e0b999] bg-gradient-to-b from-[#fff6e8] to-[#fbe7d0] px-6 pb-10 pt-8 text-center shadow-[0_30px_70px_-34px_rgba(169,79,52,.5)] sm:px-10" data-testid="gesto-card">
          <div className="relative mx-auto flex h-32 items-end justify-center gap-1">
            <img src={assetUrl("assets/game/casinha-dia-7.png")} alt="" className="h-28 w-auto drop-shadow-[0_14px_16px_rgba(58,34,20,.16)]" draggable={false} />
            <img src={assetUrl("assets/game/passaro-pousado.png")} alt="João-de-barro pousado ao lado da casinha" className="-ml-6 h-24 w-auto drop-shadow-[0_10px_12px_rgba(58,34,20,.2)]" draggable={false} />
          </div>
          <h1 className="serif mt-6 text-4xl leading-[1.05] sm:text-5xl" data-testid="text-gesto-title">{name ? `${name}, você recebeu um gesto` : "Você recebeu um gesto"}</h1>
          <p className="serif mt-6 rounded-2xl bg-[#382319] px-5 py-6 text-2xl leading-snug text-[#fff8ed] sm:text-3xl" data-testid="text-gesto-action">{action}</p>
          <p className="mt-6 text-base text-[#6d5949]">Alguém quer cuidar de vocês hoje.</p>
        </motion.article>
        <div className="mt-8 grid gap-3">
          <Link href="/raio-x" className={`${BTN} bg-[#a63f2b] text-[#fff8ed] hover:bg-[#873321]`} data-testid="link-gesto-raiox">Fazer o Raio-X do casal <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/" className={`${BTN} border border-[#c9a98b] text-[#a34c34] hover:bg-[#eee2d2]`} data-testid="link-gesto-home">Conhecer o TuAmor</Link>
        </div>
      </main>
      <MiniFooter />
    </div>
  );
}
