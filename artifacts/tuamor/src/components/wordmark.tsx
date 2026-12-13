import { useId } from "react";
import { PILLARS } from "@/lib/brand";

export function BrandMark({ size = 28, inverted = false }: { size?: number; inverted?: boolean }) {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <radialGradient id={gradId} cx="62%" cy="54%" r="60%">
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
      <circle cx="38.5" cy="32.5" r="14.2" fill={`url(#${gradId})`} />
      <circle cx="42.2" cy="28.6" r="3.6" fill="#FBF8F3" fillOpacity="0.65" />
    </svg>
  );
}

export function Logo({
  size = "md",
  inverted = false,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}) {
  const dims = size === "sm" ? 22 : size === "lg" ? 34 : 28;
  const textSize = size === "sm" ? "text-[18px]" : size === "lg" ? "text-[26px]" : "text-[22px]";
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <BrandMark size={dims} inverted={inverted} />
      <span className={`${textSize} tracking-[-0.04em] leading-none inline-flex items-baseline`}>
        <span
          className={`font-medium ${
            inverted ? "text-[#FBF8F3]/80" : "text-[#2B3044]"
          }`}
        >
          tu
        </span>
        <span
          className={`font-extrabold ${
            inverted ? "text-[#FF3B44]" : "text-[#D6101E]"
          }`}
        >
          amor
        </span>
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
