import { PILLARS } from "@/lib/brand";

export function BrandMark({ size = 28, inverted = false }: { size?: number; inverted?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill={inverted ? "#FBF8F3" : "#191512"} />
      <path
        d="M25 18C18.3726 18 13 23.3726 13 30C13 38.5 21.5 45.5 32 50C35.8 48.3 39.2 46.1 42 43.5C34.5 40.5 29 35.5 29 29C29 24.5 31.2 20.6 34.6 18.2C31.8 18 28.4 18 25 18Z"
        fill="#ECC45A"
      />
      <path
        d="M39 18C45.6274 18 51 23.3726 51 30C51 38.5 42.5 45.5 32 50C28.2 48.3 24.8 46.1 22 43.5C29.5 40.5 35 35.5 35 29C35 24.5 32.8 20.6 29.4 18.2C32.2 18 35.6 18 39 18Z"
        fill="#D6101E"
        fillOpacity="0.94"
      />
      <circle cx="32" cy="29" r="4.5" fill={inverted ? "#191512" : "#FBF8F3"} />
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
  const dims = size === "sm" ? 22 : size === "lg" ? 32 : 26;
  const textSize = size === "sm" ? "text-[17px]" : size === "lg" ? "text-[23px]" : "text-[20px]";
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BrandMark size={dims} inverted={inverted} />
      <span className={`${textSize} font-bold tracking-[-0.045em] leading-none inline-flex`}>
        <span className={inverted ? "text-[#FBF8F3]/75" : "text-[#191512]"}>tu</span>
        <span className={inverted ? "text-[#FF3B44]" : "text-[#D6101E]"}>amor</span>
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
