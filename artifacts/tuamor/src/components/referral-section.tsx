import { ArrowRight } from "lucide-react";
import { Houses } from "@/components/neighborhood";

export function ReferralSection({ onCta }: { onCta: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <section className="border-y border-[#d9cbb9] bg-[#efe4d3] px-5 py-16 sm:px-10 sm:py-20" aria-labelledby="vizinhanca-titulo" data-testid="section-vizinhanca">
      <div className="mx-auto max-w-[640px] text-center">
        <p className="landing-kicker justify-center text-[#b05a3c]">VIZINHANÇA DO JOÃO-DE-BARRO</p>
        <h2 id="vizinhanca-titulo" className="serif mt-5 text-4xl leading-[1.02] text-[#382319] sm:text-5xl">Construa a vizinhança</h2>
        <p className="mt-5 text-base leading-relaxed text-[#6d5949] sm:text-lg">Chame 3 pessoas e ganhe 1 mês de Premium. Quem você chamar ganha 14 dias grátis.</p>
        <div className="mt-8"><Houses ready={0} size="h-24" /></div>
        <a href="#lista" onClick={onCta} className="mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#a63f2b] px-7 text-sm font-semibold text-[#fff8ed] transition hover:-translate-y-0.5 hover:bg-[#873321] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237]" data-testid="button-vizinhanca-cta">Entrar na lista e ganhar meu link <ArrowRight className="h-4 w-4" /></a>
      </div>
    </section>
  );
}
