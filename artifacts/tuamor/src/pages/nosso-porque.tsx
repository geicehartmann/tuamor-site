import { LegalLinks } from "@/components/legal-links";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/wordmark";
import { setPageMetadata } from "@/lib/metadata";
import { rememberSection, useScrolled } from "@/lib/section-nav";

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;

const NUMBERS = [
  { value: "428 mil", text: "divórcios no Brasil em 2024. Quase 1 para cada 2 casamentos realizados no mesmo ano." },
  { value: "2023", text: "o ano com o maior número de divórcios no país desde 2009." },
  { value: "47,8%", text: "dos divórcios acontecem antes de o casamento completar 10 anos." },
  { value: "4 em cada 10", text: "brasileiros dizem estar insatisfeitos com a vida amorosa e sexual." },
];

const GESTURES = [
  "Um elogio sincero",
  "Uma pergunta que vai além do \"como foi seu dia?\"",
  "Um bilhete inesperado",
  "Um abraço demorado",
  "Cinco minutos de atenção sem tela",
];

const body = "text-lg leading-[1.75] text-[#5f4a3b] sm:text-xl";
const heading = "serif text-3xl leading-[1.05] sm:text-5xl";
const pull = "serif text-2xl leading-[1.15] sm:text-4xl";

export default function NossoPorque() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [, navigate] = useLocation();
  const scrolled = useScrolled();
  const goHome = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    rememberSection(id);
    navigate("/");
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMetadata(
      "Nosso porquê | TuAmor",
      "O amor não acaba de uma vez. Ele esfria aos poucos. Conheça por que o TuAmor existe.",
    );
  }, []);

  const nav: Array<[string, string]> = [
    ["Como funciona", "#como-funciona"],
    ["Nosso porquê", "/nosso-porque"],
    ["Um gesto por dia", "#um-gesto"],
    ["Lista de espera", "#lista"],
  ];

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#f7f0e5] text-[#382319]">
      <header id="site-header" className={`sticky top-0 z-40 border-b border-[#d9cbb9] bg-[#f7f0e5] transition-shadow duration-200 ${scrolled ? "shadow-[0_8px_24px_-16px_rgba(56,35,25,.35)]" : ""}`}>
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <Link href="/" aria-label="TuAmor, início"><Logo size="md" /></Link>
          <nav className="hidden items-center gap-8 text-sm text-[#725d4c] md:flex">
            {nav.map(([label, href]) => href === "/nosso-porque"
              ? <Link key={href} href={href} className="font-semibold text-[#c6442e]" data-testid="link-nav-porque">{label}</Link>
              : <a key={href} href={`${import.meta.env.BASE_URL}${href}`} onClick={(e) => goHome(e, href.slice(1))} className="hover:text-[#c6442e]">{label}</a>)}
          </nav>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-[#d9cbb9] md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="grid gap-1 border-t border-[#d9cbb9] px-5 py-3 md:hidden">
            {nav.map(([label, href]) => href === "/nosso-porque"
              ? <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-[#b64d35]">{label}</Link>
              : <a key={href} href={`${import.meta.env.BASE_URL}${href}`} onClick={(e) => goHome(e, href.slice(1))} className="rounded-lg px-3 py-3 text-sm text-[#493629] hover:bg-[#eee2d2]">{label}</a>)}
          </nav>
        )}
      </header>

      <main>
        {/* Início: tons suaves, o problema */}
        <section className="bg-[#f7f0e5] px-5 pb-16 pt-8 sm:px-10 sm:pb-24">
          <div className="mx-auto max-w-[720px] text-center">
            <div className="text-left">
              <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#8a7360] hover:text-[#a63f2b]" data-testid="link-voltar">
                <ArrowLeft className="h-4 w-4" /> Voltar
              </Link>
            </div>
            <h1 className="mt-10 text-sm font-semibold uppercase tracking-[.2em] text-[#a8907a]">Nosso porquê</h1>
            <p className="serif mt-6 text-4xl leading-[1.02] text-[#8d5a4a] sm:text-6xl">O amor não acaba de uma vez. Ele esfria aos poucos.</p>
            <p className={`${body} mt-12`}>Ninguém acorda um dia e decide deixar de amar. O que acontece é mais silencioso: o "bom dia" vira obrigação, o jantar vira cada um no seu celular, a conversa vira lista de tarefas. E um dia, duas pessoas que se escolheram percebem que dividem a mesma casa, mas não a mesma vida.</p>
            <p className={`${pull} mt-12 text-[#a5563f]`}>Nunca estivemos tão conectados. E nunca estivemos tão longe de quem dorme ao nosso lado.</p>
          </div>
        </section>

        {/* Números */}
        <section className="bg-[#f1e4d3] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className={`${heading} text-[#a0503a]`}>Os números confirmam o que muitos lares sentem</h2>
            <div className="mt-12 grid gap-4 text-left sm:grid-cols-2">
              {NUMBERS.map((item) => (
                <div key={item.value} className="rounded-[1.6rem] border border-[#e2cdb5] bg-[#fbf5ea] p-6 shadow-[0_10px_30px_-18px_rgba(120,60,30,.35)]" data-testid={`card-numero-${item.value}`}>
                  <p className="serif text-5xl leading-none text-[#c1472f] sm:text-6xl">{item.value}</p>
                  <p className="mt-4 text-base leading-relaxed text-[#6d5949]">{item.text}</p>
                </div>
              ))}
            </div>
            <p className={`${body} mt-12`}>E esses números mostram só quem se separou. Não mostram os casais que continuam juntos, mas já não se olham, não se escutam, não se procuram. Os que vivem uma solidão a dois.</p>
          </div>
        </section>

        {/* Desde que o mundo é mundo */}
        <section className="bg-[#f6e3cc] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className={`${heading} text-[#b0452e]`}>Desde que o mundo é mundo</h2>
            <p className={`${body} mt-8`}>Antes de qualquer cidade, empresa ou tecnologia, existiu a família. É no lar que aprendemos a amar, a perdoar, a cuidar e a ser cuidados. E o casal é a base dessa construção. Quando o casal adoece, a casa inteira sente. Quando o casal floresce, tudo ao redor floresce junto.</p>
            <p className={`${pull} mt-10 text-[#b0452e]`}>Ser cônjuge é um papel. E todo papel importante se aprende, se pratica e se cultiva todos os dias.</p>
          </div>
        </section>

        {/* O problema */}
        <section className="bg-[#f4d9bd] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className={`${heading} text-[#bb3f2a]`}>O problema não é falta de amor. É falta de cuidado.</h2>
            <p className={`${body} mt-8 text-[#573f31]`}>A gente aprende a treinar o corpo, a falar outro idioma, a crescer na carreira. Mas ninguém nos ensinou a cuidar de um relacionamento todos os dias. A gente espera o aniversário de namoro, as férias, uma data especial. E enquanto espera, o amor esfria.</p>
          </div>
        </section>

        {/* Pequenos gestos */}
        <section className="bg-[#f0c9a6] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[720px] text-center">
            <img src={assetUrl("tuamor-mascot.png")} alt="João-de-barro, mascote do TuAmor" className="mx-auto h-28 w-auto object-contain sm:h-36" draggable={false} />
            <h2 className={`${heading} mt-6 text-[#c13a26]`}>Acreditamos em pequenos gestos com grande poder</h2>
            <p className={`${body} mt-8 text-[#4f3a2d]`}>O TuAmor nasceu de uma convicção simples: relações profundas não são feitas de grandes gestos de vez em quando, mas de pequenos gestos todos os dias.</p>
            <p className={`${body} mt-6 text-[#4f3a2d]`}>Como o João-de-barro, que ergue sua casa um pouquinho de barro por vez, acreditamos que um lar forte se constrói assim: um dia de cada vez, uma atitude de cada vez.</p>
            <p className={`${pull} mt-10 text-[#c13a26]`}>Tarefas simples, mas importantes. Pequenas, mas grandiosas.</p>
            <ul className="mt-10 flex flex-wrap justify-center gap-3">
              {GESTURES.map((gesture) => (
                <li key={gesture} className="rounded-full border border-[#d98a63] bg-[#fbeedd] px-5 py-2.5 text-sm font-medium text-[#8f3a27] sm:text-base">{gesture}</li>
              ))}
            </ul>
            <p className={`${body} mt-10 text-[#4f3a2d]`}>E basta um começar. Quando um muda, o outro sente. Quando o outro sente, a relação inteira se transforma.</p>
          </div>
        </section>

        {/* Missão: tons mais quentes */}
        <section className="bg-[#d45534] px-5 py-16 text-[#fff7eb] sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className="serif text-3xl leading-[1.05] sm:text-5xl">Nossa missão</h2>
            <p className="mt-8 text-lg leading-[1.75] text-[#fff1df] sm:text-xl">Queremos devolver profundidade às relações. Queremos que casais voltem a se escolher todos os dias. Queremos entrar em cada lar não como mais uma distração, mas como um lembrete diário do que realmente importa.</p>
            <p className={`${pull} mt-10`}>Não é sobre ser perfeito. É sobre estar presente.</p>
          </div>
        </section>

        <section className="bg-[#a63f2b] px-5 py-16 text-center text-[#fff7eb] sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[720px]">
            <p className="serif text-3xl leading-[1.1] sm:text-5xl">TuAmor. Amor se constrói de barrinho em barrinho.</p>
            <a href={`${import.meta.env.BASE_URL}#lista`} className="mt-10 inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#fff7eb] px-8 text-sm font-semibold text-[#a63f2b] transition hover:-translate-y-0.5 hover:bg-white" data-testid="link-porque-cta">
              Entrar na lista de espera <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#382319] px-5 py-8 sm:px-10">
        <p className="mx-auto max-w-[720px] text-center text-[11px] leading-relaxed text-[#e1d2c2]/60">
          Fontes: IBGE, Estatísticas do Registro Civil 2024; Ipsos, pesquisa Love Life Satisfaction.
        </p>
        <div className="mt-4 flex justify-center gap-6 text-xs text-[#e1d2c2]/70"><LegalLinks /></div>
      </footer>
    </div>
  );
}
