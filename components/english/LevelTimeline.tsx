"use client";

import { useInView } from "@/hooks/useInView";

type Level = { code: string; note?: string };

type LevelTimelineProps = {
  levels: Level[];
  reachedIndex: number; // hasta qué nivel llegó (línea sólida)
  targetIndex: number; // nivel al que apunta (línea punteada)
  caption?: string;
};

/**
 * Línea de niveles A1…C2:
 * sólida hasta el nivel logrado, punteada hasta el objetivo y tenue hasta el final.
 * Se va dibujando al entrar en pantalla.
 */
export default function LevelTimeline({ levels, reachedIndex, targetIndex, caption }: LevelTimelineProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const last = levels.length - 1;
  const pct = (i: number) => (i / last) * 100;

  return (
    <div ref={ref} className="w-full px-3 pb-2 pt-24">
      <div className="relative h-1">
        {/* Tramo recorrido (sólido) */}
        <div
          className="absolute left-0 h-1 rounded-full bg-white transition-[width] duration-[1800ms] ease-out"
          style={{ width: inView ? `${pct(reachedIndex)}%` : "0%" }}
        />

        {/* Tramo en camino (punteado) */}
        <div
          className="dotted-line absolute transition-opacity duration-700"
          style={{
            left: `${pct(reachedIndex)}%`,
            width: `${pct(targetIndex) - pct(reachedIndex)}%`,
            opacity: inView ? 1 : 0,
            transitionDelay: "1700ms",
          }}
        />

        {/* Tramo pendiente (tenue) */}
        <div
          className="absolute right-0 h-1 rounded-full bg-white/35 transition-opacity duration-700"
          style={{
            left: `${pct(targetIndex)}%`,
            opacity: inView ? 1 : 0,
            transitionDelay: "2000ms",
          }}
        />

        {levels.map((level, i) => {
          const isReached = i < reachedIndex;
          const isCurrent = i === reachedIndex;
          const isTarget = i === targetIndex;
          const isPending = i > targetIndex;

          return (
            <div
              key={level.code}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pct(i)}%` }}
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  inView ? "scale-100 opacity-100" : "scale-0 opacity-0"
                } ${isCurrent ? "h-7 w-7 bg-white" : ""} ${isReached ? "h-4 w-4 bg-white" : ""} ${
                  isTarget ? "spin-slow h-6 w-6 border-[3px] border-dotted border-white" : ""
                } ${isPending ? "h-4 w-4 border-2 border-white/45 bg-[var(--bm-teal)]" : ""}`}
                style={{ transitionDelay: `${i * 260}ms` }}
              />

              <span
                className={`absolute bottom-full left-1/2 -translate-x-1/2 font-display ${
                  isCurrent || isTarget ? "mb-7 text-3xl md:text-4xl" : "mb-6 text-lg md:text-xl"
                } ${isPending ? "opacity-40" : ""}`}
              >
                {level.code}
              </span>

              {level.note && (
                <span className="absolute left-1/2 top-full mt-6 w-32 -translate-x-1/2 text-center text-sm leading-snug">
                  {level.note}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {caption && (
        <p className="mt-28 pl-1 text-[11px] font-medium uppercase tracking-[0.25em] opacity-60">{caption}</p>
      )}
    </div>
  );
}
