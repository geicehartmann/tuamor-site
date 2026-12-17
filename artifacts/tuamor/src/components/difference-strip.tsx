import { Clock, User, Users, Wallet } from "lucide-react";

const POINTS = [
  { Icon: User, title: "Só uma pessoa usa", text: "Você faz a sua parte. Seu par não precisa baixar nada." },
  { Icon: Clock, title: "5 minutos por dia", text: "Um gesto pequeno, que cabe na rotina real." },
  { Icon: Wallet, title: "Cabe no bolso", text: "R$ 9,90 por mês ou R$ 99,00 por ano, com 7 dias grátis para experimentar." },
  { Icon: Users, title: "Para qualquer casal", text: "Em português, feito para a vida a dois no Brasil." },
];

export function DifferenceStrip({ tone = "light" }: { tone?: "light" | "sand" }) {
  return (
    <section className={`border-y border-[#d9cbb9] px-5 py-16 sm:px-10 sm:py-20 ${tone === "sand" ? "bg-[#efe4d3]" : "bg-[#f7f0e5]"}`} aria-labelledby="diferente-titulo" data-testid="section-diferente">
      <div className="mx-auto max-w-[1200px]">
        <p className="landing-kicker justify-center text-center text-[#b05a3c]">POR QUE O TUAMOR É DIFERENTE</p>
        <h2 id="diferente-titulo" className="sr-only">Por que o TuAmor é diferente</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map(({ Icon, title, text }) => (
            <li key={title} className="flex flex-col items-start">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-[#c9a98b] text-[#a34c34]"><Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
              <h3 className="mt-5 text-xl font-semibold tracking-[-.03em] text-[#382319]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6d5949]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
