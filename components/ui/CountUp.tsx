"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

type CountUpProps = {
  to: number;
  duration?: number; // ms
  suffix?: string;
  locale?: string;
};

/** Número que sube de 0 a `to` cuando entra en pantalla. 11100 -> "11.100" */
export default function CountUp({ to, duration = 1800, suffix = "", locale = "es-AR" }: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduce ? 1 : duration;

    let raf = 0;
    let start: number | null = null;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min(1, (t - start) / total);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString(locale)}
      {suffix}
    </span>
  );
}
