import { Link } from "wouter";

const link = "hover:text-[#a94f34] underline-offset-2 hover:underline";

export function LegalLinks({ className = "" }: { className?: string }) {
  return (
    <>
      <Link href="/privacidade" className={`${link} ${className}`} data-testid="link-footer-privacidade">Privacidade</Link>
      <Link href="/termos" className={`${link} ${className}`} data-testid="link-footer-termos">Termos de Uso</Link>
      <span className={className} data-testid="text-footer-copyright">© 2026 TuAmor. Todos os direitos reservados.</span>
    </>
  );
}

/** Rodapé simples para as páginas que não têm um rodapé próprio. */
export function MiniFooter() {
  return (
    <footer className="border-t border-[#d9cbb9] bg-[#f2e9dc] px-5 py-6" data-testid="footer-mini">
      <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#806c59]">
        <span>TuAmor · Cuidado em pequenos gestos.</span>
        <LegalLinks />
      </div>
    </footer>
  );
}
