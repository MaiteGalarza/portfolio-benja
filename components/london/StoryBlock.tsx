import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";

type StoryBlockProps = {
  text: string;
  slotLabel: string;
  /** Ruta de la imagen del collage (viene de `images.londonCollages` en content.ts) */
  src?: string;
  /** true = collage a la derecha / texto a la izquierda */
  reverse?: boolean;
};

/** Bloque texto + collage, alternable de lado. */
export default function StoryBlock({ text, slotLabel, src, reverse = false }: StoryBlockProps) {
  return (
    <div
      className={`grid items-center gap-10 md:gap-16 ${
        reverse ? "md:grid-cols-[1fr_1.25fr]" : "md:grid-cols-[1.25fr_1fr]"
      }`}
    >
      <Reveal dir={reverse ? "right" : "left"} className={reverse ? "md:order-2" : ""}>
        <PhotoSlot
          shape="none"
          fit="contain"
          label={slotLabel}
          hint="Acá va tu collage (ideal: un PNG con fondo transparente)"
          src={src}
          alt={slotLabel}
          className="h-[340px] w-full rounded-2xl md:h-[440px]"
        />
      </Reveal>
      <Reveal dir={reverse ? "left" : "right"} delay={150} className={reverse ? "md:order-1" : ""}>
        <p className="max-w-[28rem] text-[15px] leading-7 opacity-90 md:text-base md:leading-8">{text}</p>
      </Reveal>
    </div>
  );
}
