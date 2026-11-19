"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  dir?: "up" | "left" | "right" | "scale";
  delay?: number; // ms
  className?: string;
};

/** Envuelve cualquier cosa y la anima (fade + desplazamiento) al entrar en pantalla. */
export default function Reveal({
  children,
  as: Tag = "div",
  dir = "up",
  delay = 0,
  className = "",
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const Component = Tag as ElementType;

  return (
    <Component
      ref={ref}
      data-dir={dir}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Component>
  );
}
