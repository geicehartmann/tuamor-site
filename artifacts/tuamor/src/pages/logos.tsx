import { useId } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

function LogoOption1({ inverted = false, scale = 1 }: { inverted?: boolean; scale?: number }) {
  const id = useId();
  return (
    <span className="inline-flex items-center gap-2.5 select-none" style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id={id} cx="62%" cy="54%" r="60%">
            <stop offset="0%" stopColor="#F2CC66" />
            <stop offset="48%" stopColor="#E66E2E" />
            <stop offset="100%" stopColor="#D6101E" />
          </radialGradient>
        </defs>
        <path
          d="M35.5 11.5C22.8 10.6 11.8 20.1 11 32.8C10.2 45.5 19.7 56.4 32.4 57.2C39.2 57.6 45.5 54.9 49.8 50.2"
          stroke={inverted ? "#FBF8F3" : "#2B3044"}
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        <circle cx="38.5" cy="32.5" r="14.2" fill={`url(#${id})`} />
        <circle cx="42.2" cy="28.6" r="3.6" fill="#FBF8F3" fillOpacity="0.65" />
      </svg>
      <span className="text-[24px] tracking-[-0.04em] leading-none inline-flex items-baseline">
        <span className={`font-medium ${inverted ? "text-[#FBF8F3]/80" : "text-[#2B3044]"}`}>tu</span>
        <span className={`font-extrabold ${inverted ? "text-[#FF3B44]" : "text-[#D6101E]"}`}>amor</span>
      </span>
    </span>
  );
}

function LogoOption2({ inverted = false, scale = 1 }: { inverted?: boolean; scale?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none" style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M16 48L29 17"
          stroke={inverted ? "#B8C4D4" : "#3B4C5E"}
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <path
          d="M48 48L35 17"
          stroke={inverted ? "#FF3B44" : "#D6101E"}
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <path
          d="M23.5 34.5C27.5 38 36.5 38 40.5 34.5"
          stroke="#ECC45A"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="22" r="4.5" fill="#F2CC66" />
      </svg>
      <span className="text-[24px] tracking-[-0.045em] leading-none inline-flex items-baseline">
        <span className={`font-medium ${inverted ? "text-[#B8C4D4]" : "text-[#3B4C5E]"}`}>tu</span>
        <span className={`font-extrabold ${inverted ? "text-[#FF3B44]" : "text-[#D6101E]"}`}>amor</span>
      </span>
    </span>
  );
}

function LogoOption3({ inverted = false, scale = 1 }: { inverted?: boolean; scale?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none" style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M32 8C44 19 52 29 52 40C52 51 43 58 32 58C21 58 12 51 12 40C12 29 20 19 32 8Z"
          fill="#ECC45A"
        />
        <path
          d="M32 19C40.5 27 46 34 46 42.5C46 50.5 39.8 56 32 56C24.2 56 18 50.5 18 42.5C18 34 23.5 27 32 19Z"
          fill="#E66E2E"
        />
        <path
          d="M32 30C37 35.5 40 40 40 45.5C40 50.5 36.4 54 32 54C27.6 54 24 50.5 24 45.5C24 40 27 35.5 32 30Z"
          fill="#D6101E"
        />
      </svg>
      <span className="leading-none inline-flex items-baseline">
        <span
          className={`serif italic text-[29px] tracking-[-0.02em] pr-0.5 ${
            inverted ? "text-[#E6DDD3]" : "text-[#4A423C]"
          }`}
        >
          tu
        </span>
        <span
          className={`text-[24px] font-extrabold tracking-[-0.045em] ${
            inverted ? "text-[#FF3B44]" : "text-[#D6101E]"
          }`}
        >
          amor
        </span>
      </span>
    </span>
  );
}

function LogoOption4({ inverted = false, scale = 1 }: { inverted?: boolean; scale?: number }) {
  const id = useId();
  return (
    <span className="inline-flex items-baseline select-none relative" style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
      <span
        className={`serif italic text-[31px] leading-none tracking-[-0.02em] ${
          inverted ? "text-[#E5DCD2]" : "text-[#3D3632]"
        }`}
      >
        tu
      </span>
      <svg width="10" height="24" viewBox="0 0 10 24" fill="none" className="mx-[1px] self-start -mt-0.5" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2CC66" />
            <stop offset="50%" stopColor="#E66E2E" />
            <stop offset="100%" stopColor="#D6101E" />
          </linearGradient>
        </defs>
        <circle cx="5" cy="6" r="4" fill={`url(#${id})`} />
      </svg>
      <span
        className={`text-[25px] font-extrabold leading-none tracking-[-0.05em] ${
          inverted ? "text-[#FF3B44]" : "text-[#D6101E]"
        }`}
      >
        amor
      </span>
    </span>
  );
}

function LogoOption5({ inverted = false, scale = 1 }: { inverted?: boolean; scale?: number }) {
  const clipLeft = useId();
  return (
    <span className="inline-flex items-center gap-2.5 select-none" style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
      <svg width="36" height="28" viewBox="0 0 76 56" fill="none" aria-hidden="true">
        <defs>
          <clipPath id={clipLeft}>
            <circle cx="27" cy="28" r="20" />
          </clipPath>
        </defs>
        <circle cx="27" cy="28" r="20" fill={inverted ? "#8BA2C0" : "#4A5D7A"} fillOpacity={inverted ? 0.85 : 0.9} />
        <circle cx="49" cy="28" r="20" fill="#EB9640" />
        <circle cx="49" cy="28" r="20" fill="#D6101E" clipPath={`url(#${clipLeft})`} />
      </svg>
      <span className="text-[24px] tracking-[-0.04em] leading-none inline-flex items-baseline">
        <span className={`font-medium ${inverted ? "text-[#B4C5DC]" : "text-[#4A5D7A]"}`}>tu</span>
        <span className={`font-extrabold ${inverted ? "text-[#FF3B44]" : "text-[#D6101E]"}`}>amor</span>
      </span>
    </span>
  );
}

const OPTIONS = [
  {
    id: 1,
    title: "01 · Órbita Térmica",
    ref: "Ruth Kedar + Mike Matas",
    desc: "Arco aberto em ardósia profunda acolhendo um núcleo que aquece do amarelo dourado ao vermelho incandescente.",
    render: LogoOption1,
  },
  {
    id: 2,
    title: "02 · Dois Traços, Um Encontro",
    ref: "Loren Brichter",
    desc: "Dois traços que se inclinam um para o outro — azul-petróleo calmo encontrando o vermelho vivo com faísca dourada no topo.",
    render: LogoOption2,
  },
  {
    id: 3,
    title: "03 · Brasa em Três Camadas",
    ref: "Mike Matas + Ruth Kedar",
    desc: "Camadas concêntricas que traduzem a evolução térmica (amarelo claro → laranja → vermelho incandescente) + contraste serif/sans.",
    render: LogoOption3,
  },
  {
    id: 4,
    title: "04 · Tipografia Pura + Faísca",
    ref: "Ruth Kedar purista",
    desc: "Sem ícone separado: o próprio nome é o símbolo. tu em serifada itálica suave, amor em geométrica forte, ligados por uma faísca térmica.",
    render: LogoOption4,
  },
  {
    id: 5,
    title: "05 · Fusão de Dois (Venn Térmico)",
    ref: "Julie Zhuo + Ruth Kedar",
    desc: "Dois círculos independentes (ardósia calma + âmbar quente) cujo encontro exato acende no vermelho mais incandescente.",
    render: LogoOption5,
  },
];

export default function Logos() {
  return (
    <div className="grain min-h-[100dvh] bg-background text-foreground">
      <header className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <span className="mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Estudo de Marca · 5 opções
          </span>
          <Link href="/" className="text-sm inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" /> Voltar para a landing
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-14">
        <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.04em]">
          Cinco direções para o <span className="serif italic font-normal text-[#D6101E]">logotipo.</span>
        </h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Todas separam tu e amor em tonalidades distintas e carregam o aquecimento até o vermelho incandescente. Compare no fundo linho claro e no espresso escuro.
        </p>

        <div className="mt-10 space-y-6">
          {OPTIONS.map((opt) => {
            const Comp = opt.render;
            return (
              <section
                key={opt.id}
                className="rounded-3xl border border-border bg-card overflow-hidden"
                data-testid={`logo-option-${opt.id}`}
              >
                <div className="px-6 py-4 border-b border-border flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">{opt.title}</h2>
                    <p className="text-sm text-muted-foreground">{opt.desc}</p>
                  </div>
                  <span className="mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {opt.ref}
                  </span>
                </div>
                <div className="grid md:grid-cols-2">
                  <div className="bg-[#FBF8F3] px-8 py-12 flex items-center justify-center border-b md:border-b-0 md:border-r border-border">
                    <Comp scale={1.35} />
                  </div>
                  <div className="bg-[#191512] px-8 py-12 flex items-center justify-center">
                    <Comp inverted scale={1.35} />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
