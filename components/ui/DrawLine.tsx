"use client";

import { useInView } from "@/hooks/useInView";

type DrawLineProps = {
  /** Trazo del path SVG */
  d: string;
  viewBox: string;
  strokeWidth?: number;
  className?: string;
};

/** Línea decorativa que se dibuja sola al entrar en pantalla. */
export default function DrawLine({ d, viewBox, strokeWidth = 8, className = "" }: DrawLineProps) {
  const { ref, inView } = useInView<SVGSVGElement>();

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        d={d}
        pathLength={1}
        stroke="#fff"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        className={`draw-path ${inView ? "is-drawn" : ""}`}
      />
    </svg>
  );
}
