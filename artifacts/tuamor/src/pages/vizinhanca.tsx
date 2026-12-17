import { MiniFooter } from "@/components/legal-links";
import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { Logo } from "@/components/wordmark";
import { Neighborhood } from "@/components/neighborhood";
import { PILLARS } from "@/lib/brand";
import { setPageMetadata } from "@/lib/metadata";

export default function Vizinhanca() {
  const { codigo } = useParams<{ codigo: string }>();
  useEffect(() => {
    setPageMetadata("Sua vizinhança | TuAmor", "Acompanhe as casinhas da sua vizinhança no TuAmor.");
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
  return (
    <div className="landing-shell min-h-[100dvh] overflow-x-clip bg-[#f7f0e5] text-[#382319]">
      <div className="flex h-1.5">{PILLARS.map((p) => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
      <header className="mx-auto flex h-[76px] max-w-[900px] items-center px-5 sm:px-10"><Link href="/" aria-label="TuAmor, início"><Logo size="md" /></Link></header>
      <main className="mx-auto max-w-[560px] px-5 pb-16 pt-6">
        <div className="rounded-[2rem] border border-[#e0b999] bg-gradient-to-b from-[#fff6e8] to-[#fbe7d0] p-6 sm:p-9">
          <Neighborhood code={codigo.toUpperCase()} />
        </div>
      </main>
      <MiniFooter />
    </div>
  );
}
