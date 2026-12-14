import { PILLARS } from "@/lib/brand";

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;

export function Logo({
  size = "md",
  showMascot = true,
  className = "",
}: {
  size?: "xs" | "sm" | "md" | "lg";
  showMascot?: boolean;
  className?: string;
}) {
  const logoWidth = size === "sm" ? 132 : size === "lg" ? 190 : 158;

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={assetUrl(showMascot ? "tuamor-logo-horizontal.png" : "tuamor-wordmark.png")}
        alt="TUAMOR — micro-ações diárias para o relacionamento"
        className="block h-auto max-h-12 object-contain"
        style={{ width: showMascot ? logoWidth : 76 }}
        draggable={false}
      />
    </span>
  );
}

export function Wordmark({ lit = 6, className = "" }: { lit?: number; className?: string }) {
  return (
    <span className={`brand-type inline-flex tracking-[0.01em] ${className}`}>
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
