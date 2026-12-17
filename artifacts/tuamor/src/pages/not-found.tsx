import { MiniFooter } from "@/components/legal-links";
import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/wordmark";
import { setPageMetadata } from "@/lib/metadata";

export default function NotFound() {
  useEffect(() => {
    setPageMetadata("Página não encontrada | TuAmor", "Essa casinha ainda não foi construída.");
  }, []);
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-[#f7f0e5] px-5 py-12 text-center text-[#382319]">
      <div className="flex max-w-md flex-col items-center">
        <Logo size="md" />
        <img src={`${import.meta.env.BASE_URL}assets/game/casinha-dia-1.png`} alt="Casinha de barro apenas começada" className="mt-10 w-48 drop-shadow-[0_18px_20px_rgba(58,34,20,.16)]" draggable={false} />
        <p className="mono mt-8 text-[10px] uppercase tracking-[.2em] text-[#b05a3c]">Erro 404</p>
        <h1 className="serif mt-3 text-4xl leading-[1.05] sm:text-5xl" data-testid="text-not-found">Essa casinha ainda não foi construída.</h1>
        <Link href="/" className="mt-9 inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#a63f2b] px-7 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#873321]" data-testid="link-not-found-home"><ArrowLeft className="h-4 w-4" /> Voltar ao início</Link>
      </div>
      <MiniFooter />
    </div>
  );
}
