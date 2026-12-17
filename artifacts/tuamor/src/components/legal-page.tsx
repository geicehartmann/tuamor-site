import { useEffect } from "react";
import { Link } from "wouter";
import { Logo } from "@/components/wordmark";
import { PILLARS } from "@/lib/brand";
import { setPageMetadata } from "@/lib/metadata";
import { MiniFooter } from "@/components/legal-links";

export const CONTACT = "contato@tuamor.com.br";

export function ContactLink() {
  return <a href={`mailto:${CONTACT}`} className="font-semibold text-[#a34c34] underline underline-offset-2" data-testid="link-contact">{CONTACT}</a>;
}

export function LegalPage({ title, description, updated, children }: { title: string; description: string; updated: string; children: React.ReactNode }) {
  useEffect(() => {
    setPageMetadata(`${title} | TuAmor`, description);
    window.scrollTo(0, 0);
  }, [title, description]);
  return (
    <div className="landing-shell flex min-h-[100dvh] flex-col overflow-x-clip bg-[#f7f0e5] text-[#382319]">
      <div className="flex h-1.5">{PILLARS.map((p) => <span key={p.l} className="flex-1" style={{ background: p.color }} />)}</div>
      <header className="mx-auto flex h-[76px] w-full max-w-[900px] items-center px-5 sm:px-10"><Link href="/" aria-label="TuAmor, início"><Logo size="md" /></Link></header>
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 pb-16 pt-6 sm:px-0">
        <h1 className="serif text-4xl leading-[1.05] sm:text-5xl" data-testid="text-legal-title">{title}</h1>
        <p className="mt-3 text-sm text-[#806c59]">Última atualização: {updated}</p>
        <div className="mt-10 space-y-9 text-[15px] leading-relaxed text-[#493629] [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-[-.02em] [&_h2]:text-[#382319] [&_li]:mt-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </main>
      <MiniFooter />
    </div>
  );
}
