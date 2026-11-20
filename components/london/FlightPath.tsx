"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";

type Airport = { code: string; city: string };

type FlightPathProps = {
  from: Airport;
  to: Airport;
  className?: string;
};

// Puntos de salida y llegada dentro del viewBox (1182 x 300)
const START = { x: 100, y: 235 };
const END = { x: 1060, y: 75 };
const PATH = "M100 235 C 330 225, 470 20, 700 15 S 960 85, 1060 75";

/**
 * Ruta de vuelo BUE → LHR: la línea se dibuja sola y un avioncito la recorre.
 * Va encima de la foto del ala.
 */
export default function FlightPath({ from, to, className = "" }: FlightPathProps) {
  const { ref, inView } = useInView<SVGSVGElement>();
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!inView) return;
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!path || !plane) return;

    const total = path.getTotalLength();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 1 : 3800;
    path.style.strokeDasharray = String(total);

    const place = (progress: number) => {
      const len = total * progress;
      const point = path.getPointAtLength(len);
      const ahead = path.getPointAtLength(Math.min(total, len + 1));
      const angle = (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI;
      plane.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      path.style.strokeDashoffset = String(total - len);
      // el avión desaparece al llegar a LHR
      plane.style.opacity = progress >= 0.995 ? "0" : "1";
    };

    let raf = 0;
    let start: number | null = null;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min(1, (t - start) / duration);
      place(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 1182 300"
      className={`${className} transition-opacity duration-700 ${inView ? "opacity-100" : "opacity-0"}`}
      fill="none"
      aria-hidden
    >
      <path ref={pathRef} d={PATH} stroke="#fff" strokeWidth="3" strokeLinecap="round" />

      {/* Aeropuertos */}
      {[
        { p: START, a: from },
        { p: END, a: to },
      ].map(({ p, a }) => (
        <g key={a.code} textAnchor="middle" fill="#fff">
          <circle cx={p.x} cy={p.y} r="16" fillOpacity="0.22" />
          <circle cx={p.x} cy={p.y} r="7" />
          <text
            x={p.x}
            y={p.y + 38}
            fontSize="17"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {a.code}
          </text>
          <text x={p.x} y={p.y + 55} fontSize="12" opacity="0.75">
            {a.city}
          </text>
        </g>
      ))}

      {/* Avioncito */}
      <g ref={planeRef} style={{ transition: "opacity 0.4s" }}>
        <path
          d="M22 0 L10 -2 L-2 -16 L-7 -16 L-3 -2 L-14 -2 L-18 -7 L-21 -7 L-19 0 L-21 7 L-18 7 L-14 2 L-3 2 L-7 16 L-2 16 L10 2 Z"
          fill="#fff"
        />
      </g>
    </svg>
  );
}
