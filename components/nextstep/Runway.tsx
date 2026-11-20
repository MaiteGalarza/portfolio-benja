import type { CSSProperties } from "react";

const LIGHTS = 12;
const DASHES = 7;
const DEPTH = 1.85; // más alto = más separación entre luces cerca tuyo y más apretadas en el horizonte

/** Convierte un avance s (0 = horizonte, 1 = cerca) en una altura 0..1: lo lejano se junta, lo cercano se separa. */
const persp = (s: number) => Math.pow(s, DEPTH);

/**
 * Pista de aterrizaje en perspectiva: luces laterales que titilan en secuencia
 * y rayas centrales que crecen hacia vos. Solo CSS, sin imágenes.
 */
export default function Runway({ className = "" }: { className?: string }) {
  const lights = Array.from({ length: LIGHTS }, (_, i) => {
    const s = 0.03 + (i / (LIGHTS - 1)) * 0.95;
    const y = persp(s);
    return { y, size: 3 + 16 * Math.pow(y, 1.15), half: 2.5 + 47.5 * y, order: LIGHTS - 1 - i };
  });

  const dashes = Array.from({ length: DASHES }, (_, j) => {
    const s0 = (j + 0.25) / DASHES;
    const s1 = (j + 0.7) / DASHES;
    const y0 = persp(s0);
    const y1 = persp(s1);
    return { top: y0 * 100, height: (y1 - y0) * 100, width: 3 + 9 * y0 };
  });

  return (
    <div className={`relative ${className}`} aria-hidden>
      {/* resplandor en el horizonte */}
      <div className="absolute left-1/2 top-[-70px] h-[230px] w-[80%] -translate-x-1/2 rounded-full bg-[#3f7399]/35 blur-3xl" />

      <div className="runway-asphalt absolute inset-0" />

      {/* raya central */}
      {dashes.map((d, i) => (
        <span
          key={i}
          className="absolute left-1/2 -translate-x-1/2 rounded-[1px] bg-[#e9e7e1]"
          style={{ top: `${d.top}%`, height: `${d.height}%`, width: d.width }}
        />
      ))}

      {/* luces laterales */}
      {lights.map((l, i) =>
        [-1, 1].map((side) => (
          <span
            key={`${i}-${side}`}
            className="approach-light absolute rounded-full bg-[var(--bm-light)]"
            style={
              {
                left: `${50 + side * l.half}%`,
                top: `${l.y * 100}%`,
                width: l.size,
                height: l.size,
                transform: "translate(-50%, -50%)",
                boxShadow: `0 0 ${l.size}px ${l.size / 3}px rgba(255, 231, 160, 0.45)`,
                "--delay": `${l.order * 0.11}s`,
              } as CSSProperties
            }
          />
        ))
      )}
    </div>
  );
}
