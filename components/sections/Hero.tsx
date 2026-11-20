import type { CSSProperties } from "react";
import FadeUp from "@/components/ui/FadeUp";
import PhotoSlot from "@/components/ui/PhotoSlot";
import { hero, images } from "@/data/content";

/** Ocupa exactamente una pantalla en desktop (sin scrollear para verla completa). */
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative h-svh min-h-[640px] overflow-hidden bg-[var(--bm-navy)] text-white lg:min-h-[560px]"
    >
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)] lg:grid-cols-[3fr_2fr] lg:grid-rows-1">
        <div className="flex flex-col justify-center px-6 pb-8 pt-28 sm:px-10 lg:px-16 lg:py-0">
          <h1 className="font-display text-[length:clamp(2.75rem,min(8.4vw,16vh),7.6rem)] uppercase leading-[0.94]">
            <span className="mask-line">
              <span className="mask-line-inner" style={{ "--delay": "100ms" } as CSSProperties}>
                {hero.firstName}
              </span>
            </span>
            <span className="mask-line text-[var(--bm-ice)]">
              <span className="mask-line-inner" style={{ "--delay": "260ms" } as CSSProperties}>
                {hero.lastName}
              </span>
            </span>
          </h1>

          <FadeUp
            as="p"
            delay={700}
            className="mt-[clamp(1.5rem,6vh,4rem)] max-w-[34rem] text-lg font-medium leading-snug md:text-xl"
          >
            {hero.tagline}
          </FadeUp>
          <FadeUp
            as="p"
            delay={850}
            className="mt-5 max-w-[32rem] text-sm leading-6 opacity-75 md:text-base md:leading-7"
          >
            {hero.intro}
          </FadeUp>
        </div>

        {/* Foto a sangre: ocupa toda la mitad derecha, de borde a borde */}
        <div className="clip-in min-h-0" style={{ "--delay": "300ms" } as CSSProperties}>
          <PhotoSlot
            shape="none"
            label="Foto principal"
            hint="Ocupa toda la columna derecha"
            src={images.hero}
            alt="Benjamín Menalled"
            priority
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
