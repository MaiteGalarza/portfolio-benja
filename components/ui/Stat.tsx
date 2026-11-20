import type { ReactNode } from "react";

/** Una celda de la card transparente de datos (km, semanas, escuela). */
export default function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="px-4 py-3 md:px-5">
      <p className="font-display text-base md:text-xl">{value}</p>
      <p className="mt-0.5 text-[11px] opacity-65">{label}</p>
    </div>
  );
}
