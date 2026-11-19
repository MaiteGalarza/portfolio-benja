"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";

/**
 * Línea de vuelo que se dibuja sola y un avioncito que la recorre.
 * Va encima de la foto del ala (position absolute, inset-0).
 */
export default function FlightPath({ className = "" }: { className?: string }) {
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
    const duration = reduce ? 0 : 3800;
    path.style.strokeDasharray = String(total);

    const place = (progress: number) => {
      const len = total * progress;
      const point = path.getPointAtLength(len);
      const ahead = path.getPointAtLength(Math.min(total, len + 1));
      const angle = (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI;
      plane.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      path.style.strokeDashoffset = String(total - len);
    };

    let raf = 0;
    let start: number | null = null;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = duration === 0 ? 1 : Math.min(1, (t - start) / duration);
      place(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 1000 300"
      className={`${className} transition-opacity duration-500 ${inView ? "opacity-100" : "opacity-0"}`}
      fill="none"
      aria-hidden
    >
      <path
        ref={pathRef}
        d="M20 270 C 260 40, 620 20, 980 110"
        stroke="#f6eddb"
        strokeWidth="2"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      <g ref={planeRef}>
        <path
          d="M22 0 L10 -2 L-2 -16 L-7 -16 L-3 -2 L-14 -2 L-18 -7 L-21 -7 L-19 0 L-21 7 L-18 7 L-14 2 L-3 2 L-7 16 L-2 16 L10 2 Z"
          fill="#f6eddb"
        />
      </g>
    </svg>
  );
}
