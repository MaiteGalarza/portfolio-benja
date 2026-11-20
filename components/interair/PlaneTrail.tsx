"use client";

import { useInView } from "@/hooks/useInView";

// Estela (viewBox 1440 x 900): nace abajo a la derecha y termina en el avión, arriba a la izquierda
const TRAIL = "M1440 838 C 1250 790, 1120 650, 960 500 C 840 385, 720 250, 622 130";

/**
 * Línea blanca que se dibuja sola y deja al avioncito arriba, como en el diseño.
 * Es decorativa: va detrás del contenido (absolute) y no cambia el layout.
 */
export default function PlaneTrail({ className = "" }: { className?: string }) {
  const { ref, inView } = useInView<SVGSVGElement>();

  return (
    <svg
      ref={ref}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMin slice"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        d={TRAIL}
        pathLength={1}
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.9"
        className={`draw-path ${inView ? "is-drawn" : ""}`}
      />
      {/* Avioncito: aparece cuando la línea llega hasta él */}
      <g
        transform="translate(622 130) rotate(-129) scale(1.9)"
        className={`transition-opacity duration-700 ${inView ? "opacity-100" : "opacity-0"}`}
        style={{ transitionDelay: inView ? "2.6s" : "0s" }}
      >
        <path
          d="M22 0 L10 -2 L-2 -16 L-7 -16 L-3 -2 L-14 -2 L-18 -7 L-21 -7 L-19 0 L-21 7 L-18 7 L-14 2 L-3 2 L-7 16 L-2 16 L10 2 Z"
          fill="#fff"
        />
      </g>
    </svg>
  );
}
