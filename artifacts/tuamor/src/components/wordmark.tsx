import { PILLARS } from "@/lib/brand";

export function Wordmark({ lit = 6, className = "" }: { lit?: number; className?: string }) {
  return (
    <span className={`inline-flex font-extrabold tracking-[-0.04em] ${className}`}>
      {PILLARS.map((p, i) => (
        <span key={p.l} style={{ color: i < lit ? p.color : undefined }} className="transition-colors duration-500">
          {p.l}
        </span>
      ))}
    </span>
  );
}
