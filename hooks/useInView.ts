"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Devuelve un ref y un boolean `inView` que pasa a true cuando el elemento
 * entra en pantalla. Por defecto se dispara una sola vez.
 */
export function useInView<T extends Element>(once = true) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      // margen inferior chico: así lo que queda al final de la página también aparece
      { threshold: 0.1, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return { ref, inView };
}
