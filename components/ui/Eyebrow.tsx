import type { ReactNode } from "react";

/** Texto chico en mayúsculas sobre los títulos. El color/opacidad se pasa por className. */
export default function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.2em] md:text-[13px] ${className}`}>{children}</p>
  );
}
