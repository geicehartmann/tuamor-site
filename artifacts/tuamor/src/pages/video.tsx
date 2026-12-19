import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/wordmark";
import { PILLARS } from "@/lib/brand";
import { setPageMetadata } from "@/lib/metadata";
import { MiniFooter } from "@/components/legal-links";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Video() {
  useEffect(() => {
    setPageMetadata(
      "Conheça o TuAmor em vídeo | TuAmor",
      "O João-de-barro conta como o TuAmor ajuda casais a cuidar da relação, um gesto de cada vez.",
    );
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="landing-shell flex min-h-[100dvh] flex-col overflow-x-clip bg-[#f7f0e5] text-[#382319]">
      <div className="flex h-1.5">
        {PILLARS.map((p) => (
          <span key={p.l} className="flex-1" style={{ background: p.color }} />
        ))}
      </div>
      <header className="mx-auto flex h-[76px] w-full max-w-[1000px] items-center px-5 sm:px-10">
        <Link href="/" aria-label="TuAmor, início">
          <Logo size="md" />
        </Link>
      </header>
      <main className="mx-auto w-full max-w-[1000px] flex-1 px-5 pb-16 pt-4 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#a34c34]">O TuAmor em 3 minutos</p>
        <h1 className="serif mt-3 text-4xl leading-[1.05] sm:text-5xl" data-testid="text-video-title">
          O João-de-barro te conta tudo.
        </h1>
        <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-[#493629]">
          Por que o TuAmor existe, como ele funciona e como a casinha vai sendo construída de barrinho em barrinho.
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl bg-[#382319] shadow-[0_24px_60px_-28px_rgba(56,35,25,.55)]">
          <video
            className="block aspect-video w-full"
            src={`${BASE}/media/tuamor-video.mp4`}
            poster={`${BASE}/media/tuamor-video-capa.jpg`}
            controls
            playsInline
            preload="metadata"
            data-testid="video-tuamor"
          >
            Seu navegador não conseguiu tocar o vídeo.
          </video>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/comece"
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#a63f2b] px-7 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#873321]"
            data-testid="link-video-comece"
          >
            Entrar na lista de espera <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/raio-x"
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-[#c9a98b] px-7 text-sm font-semibold text-[#a34c34] transition hover:bg-[#eee2d2] sm:w-auto"
            data-testid="link-video-raio-x"
          >
            Fazer o Raio-X do casal em 1 minuto
          </Link>
        </div>
      </main>
      <MiniFooter />
    </div>
  );
}
