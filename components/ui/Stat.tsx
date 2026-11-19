import type { ReactNode } from "react";

export default function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl font-extrabold md:text-4xl">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-widest opacity-60">{label}</p>
    </div>
  );
}
