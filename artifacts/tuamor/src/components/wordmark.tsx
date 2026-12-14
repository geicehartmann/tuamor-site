import { PILLARS } from "@/lib/brand";

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}${name}`;

export function Logo({
  size = "md",
  inverted = false,
  showMascot = true,
  className = "",
}: {
  size?: "xs" | "sm" | "md" | "lg";
  inverted?: boolean;
  showMascot?: boolean;
  className?: string;
}) {
  const textSize =
    size === "xs"
      ? "text-[14px]"
      : size === "sm"
        ? "text-[17px]"
        : size === "lg"
          ? "text-[26px]"
          : "text-[21px]";

  const mascotSize =
    size === "xs"
      ? "h-6"
      : size === "sm"
        ? "h-8"
        : size === "lg"
          ? "h-12"
          : "h-10";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {showMascot && (
        <img
          src={assetUrl("tuamor-mascot.png")}
          alt=""
          aria-hidden="true"
          className={`${mascotSize} w-auto object-contain shrink-0`}
        />
      )}
      <span className={`brand-type ${textSize} tracking-[0.01em] leading-none inline-flex items-baseline`}>
        <span className={inverted ? "text-[#E69E73]" : "text-[#D18156]"}>TU</span>
        <span className={inverted ? "text-[#FF424D]" : "text-[#D81E28]"}>AMOR</span>
      </span>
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
