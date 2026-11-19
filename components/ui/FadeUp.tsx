import type { CSSProperties, ElementType, ReactNode } from "react";

type FadeUpProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number; // ms
  className?: string;
};

/** Animación de entrada al cargar la página (no depende del scroll). Ideal para el hero. */
export default function FadeUp({ children, as: Tag = "div", delay = 0, className = "" }: FadeUpProps) {
  const Component = Tag as ElementType;
  return (
    <Component style={{ "--delay": `${delay}ms` } as CSSProperties} className={`fade-up ${className}`}>
      {children}
    </Component>
  );
}
