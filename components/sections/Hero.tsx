import type { CSSProperties } from "react";
import FadeUp from "@/components/ui/FadeUp";
import PhotoSlot from "@/components/ui/PhotoSlot";
import { hero } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[var(--bm-navy)] text-[var(--bm-cream)]"
    >
      {/* brillo decorativo que flota */}
      <div className="float-slow pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[var(--bm-blue)] opacity-60 blur-3xl" />

      <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-end gap-12 px-6 pb-16 pt-36 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="font-display text-[clamp(3.2rem,9.5vw,8.5rem)] font-extrabold uppercase leading-[0.9] tracking-tight">
            <span className="mask-line">
              <span className="mask-line-inner" style={{ "--delay": "100ms" } as CSSProperties}>
                {hero.firstName}
              </span>
            </span>
            <span className="mask-line">
              <span className="mask-line-inner" style={{ "--delay": "260ms" } as CSSProperties}>
                {hero.lastName}
              </span>
            </span>
          </h1>

          <FadeUp as="p" delay={700} className="mt-8 max-w-md text-lg font-semibold leading-snug">
            {hero.tagline}
          </FadeUp>
          <FadeUp as="p" delay={850} className="mt-4 max-w-md text-sm leading-6 opacity-80">
            {hero.intro}
          </FadeUp>
        </div>

        <div className="clip-in" style={{ "--delay": "300ms" } as CSSProperties}>
          {/* TODO: tu foto principal */}
          <PhotoSlot label="Foto principal" className="h-[420px] w-full lg:h-[640px]" />
        </div>
      </div>
    </section>
  );
}
