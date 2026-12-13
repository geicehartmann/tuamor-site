import { useId } from "react";
import { PILLARS } from "@/lib/brand";

export function Logo({
  size = "md",
  inverted = false,
  className = "",
}: {
  size?: "xs" | "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}) {
  const gradId = useId();
  const tuSize = size === "xs" ? "text-[18px]" : size === "sm" ? "text-[23px]" : size === "lg" ? "text-[34px]" : "text-[28px]";
  const amorSize = size === "xs" ? "text-[14px]" : size === "sm" ? "text-[18px]" : size === "lg" ? "text-[28px]" : "text-[23px]";
  const sparkW = size === "xs" ? 6 : size === "sm" ? 8 : size === "lg" ? 11 : 10;
  const sparkH = size === "xs" ? 14 : size === "sm" ? 18 : size === "lg" ? 26 : 22;

  return (
    <span className={`inline-flex items-baseline select-none ${className}`}>
      <span
        className={`serif italic ${tuSize} leading-none tracking-[-0.02em] ${
          inverted ? "text-[#E5DCD2]" : "text-[#3D3632]"
        }`}
      >
        tu
      </span>
      <svg
        width={sparkW}
        height={sparkH}
        viewBox="0 0 10 24"
        fill="none"
        className="mx-[1px] self-start -mt-0.5 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2CC66" />
            <stop offset="50%" stopColor="#E66E2E" />
            <stop offset="100%" stopColor="#D6101E" />
          </linearGradient>
        </defs>
        <circle cx="5" cy="6.5" r="4" fill={`url(#${gradId})`} />
      </svg>
      <span
        className={`${amorSize} font-extrabold leading-none tracking-[-0.05em] ${
          inverted ? "text-[#FF3B44]" : "text-[#D6101E]"
        }`}
      >
        amor
      </span>
    </span>
  );
}

export function Wordmark({ lit = 6, className = "" }: { lit?: number; className?: string }) {
  return (
    <span className={`inline-flex font-bold tracking-[-0.03em] ${className}`}>
      {PILLARS.map((p, i) => (
        <span
          key={p.l}
          style={{ color: i < lit ? p.color : undefined }}
          className="transition-colors duration-500"
        >
          {p.l}
        </span>
      ))}
    </span>
  );
}
