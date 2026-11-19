"use client";

import { useInView } from "@/hooks/useInView";

type Level = { code: string; note?: string };

type LevelTimelineProps = {
  levels: Level[];
  reachedIndex: number; // hasta qué nivel llegó
  targetIndex: number; // nivel al que apunta
};

/** Línea de niveles A1…C2 que se va llenando al entrar en pantalla. */
export default function LevelTimeline({ levels, reachedIndex, targetIndex }: LevelTimelineProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const step = 100 / (levels.length - 1);

  return (
    <div ref={ref} className="mx-auto w-full max-w-4xl px-6 pb-28 pt-20">
      <div className="relative h-1 rounded-full bg-white/20">
        {/* Barra de progreso */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-[var(--bm-cream)] transition-[width] duration-[1800ms] ease-out"
          style={{ width: inView ? `${reachedIndex * step}%` : "0%" }}
        />

        {levels.map((level, i) => {
          const reached = i <= reachedIndex;
          const isTarget = i === targetIndex;
          const isCurrent = i === reachedIndex;

          return (
            <div
              key={level.code}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${i * step}%` }}
            >
              <span
                className={`relative block rounded-full border-2 transition-all duration-500 ${
                  inView ? "scale-100 opacity-100" : "scale-0 opacity-0"
                } ${isCurrent ? "h-5 w-5" : "h-3.5 w-3.5"} ${
                  reached
                    ? "border-[var(--bm-cream)] bg-[var(--bm-cream)]"
                    : "border-white/40 bg-[var(--bm-blue)]"
                } ${isTarget ? "pulse-ring" : ""}`}
                style={{ transitionDelay: `${i * 260}ms` }}
              />

              <span
                className={`absolute bottom-full left-1/2 mb-5 -translate-x-1/2 font-display text-lg font-bold ${
                  reached || isTarget ? "opacity-100" : "opacity-40"
                }`}
              >
                {level.code}
              </span>

              {level.note && (
                <span className="absolute left-1/2 top-full mt-5 w-32 -translate-x-1/2 text-center text-xs leading-snug opacity-80">
                  {level.note}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
