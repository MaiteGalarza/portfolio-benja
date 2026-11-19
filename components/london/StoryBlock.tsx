import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";

type StoryBlockProps = {
  text: string;
  slotLabel: string;
  /** true = foto a la derecha / texto a la izquierda */
  reverse?: boolean;
  slotClassName?: string;
};

/** Bloque texto + espacio de fotos, alternable de lado. */
export default function StoryBlock({
  text,
  slotLabel,
  reverse = false,
  slotClassName = "h-[340px] md:h-[400px]",
}: StoryBlockProps) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <Reveal dir={reverse ? "right" : "left"} className={reverse ? "md:order-2" : ""}>
        <PhotoSlot label={slotLabel} hint="Acá va tu collage / fotos con marco" className={`w-full ${slotClassName}`} />
      </Reveal>
      <Reveal dir={reverse ? "left" : "right"} delay={150} className={reverse ? "md:order-1" : ""}>
        <p className="max-w-md text-base leading-7 opacity-90">{text}</p>
      </Reveal>
    </div>
  );
}
