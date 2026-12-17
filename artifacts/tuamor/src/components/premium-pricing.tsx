import { useState } from "react";
import { PLAN_PREMIUM } from "@/lib/plans";

type Billing = "mensal" | "anual";

/** Seletor Mensal | Anual e preço do Premium. Usado em / e em /comece. */
export function PremiumPricing() {
  const [billing, setBilling] = useState<Billing>("mensal");
  const annual = billing === "anual";
  const opt = (value: Billing, label: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={billing === value}
      onClick={() => setBilling(value)}
      className={`min-h-11 flex-1 rounded-full px-5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c75237] ${billing === value ? "bg-[#d45534] text-[#fff7eb]" : "text-[#a34c34] hover:bg-[#f3dcc3]"}`}
      data-testid={`toggle-billing-${value}`}
    >
      {label}
    </button>
  );
  return (
    <div>
      <div role="radiogroup" aria-label="Cobrança do Premium" className="mt-4 flex max-w-[240px] gap-1 rounded-full border border-[#e0b999] bg-[#fff6e8] p-1">
        {opt("mensal", "Mensal")}
        {opt("anual", "Anual")}
      </div>
      <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1" aria-live="polite">
        <span className="text-5xl font-semibold tracking-[-.05em] text-[#b8432b] sm:text-6xl" data-testid="text-price">{annual ? PLAN_PREMIUM.annual.price : PLAN_PREMIUM.price}</span>
        <span className="text-lg font-medium text-[#a94f34]">{annual ? PLAN_PREMIUM.annual.period : PLAN_PREMIUM.period}</span>
        {annual && <span className="rounded-full bg-[#3a7d6b] px-3 py-1 text-[11px] font-semibold text-white" data-testid="badge-annual-saving">{PLAN_PREMIUM.annual.badge}</span>}
      </div>
      <p className="mt-2 text-sm text-[#9b8470]">{annual ? PLAN_PREMIUM.annual.note : PLAN_PREMIUM.note}</p>
      <p className="mt-1 text-sm text-[#9b8470]">7 dias grátis nos dois planos. Depois, cobrança no cartão de crédito.</p>
    </div>
  );
}
