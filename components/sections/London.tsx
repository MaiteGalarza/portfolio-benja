import FlightPath from "@/components/london/FlightPath";
import StoryBlock from "@/components/london/StoryBlock";
import CountUp from "@/components/ui/CountUp";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import Stat from "@/components/ui/Stat";
import { images, london } from "@/data/content";

export default function London() {
  return (
    <section id="londres" className="relative overflow-hidden bg-[var(--bm-navy)] text-white">
      {/* Fondo: la foto del ala ocupa el principio de la sección y se funde con el azul */}
      <div className="absolute inset-x-0 top-0 h-[560px] md:h-[640px]">
        <PhotoSlot
          shape="none"
          label="Foto del ala del avión (fondo)"
          hint="Ocupa todo el ancho, arriba de la sección"
          src={images.londonBackground}
          alt="Ala de un avión al atardecer"
          className="h-full w-full"
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-[var(--bm-navy)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6">
        <div className="relative flex min-h-[520px] flex-col justify-end md:min-h-[590px]">
          <FlightPath
            from={london.route.from}
            to={london.route.to}
            className="pointer-events-none absolute inset-x-0 top-20 w-full md:top-24"
          />

          <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
            {/* Card transparente con los datos */}
            <Reveal>
              <div className="inline-flex divide-x divide-white/20 rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md">
                {london.stats.map((s) => (
                  <Stat
                    key={s.label}
                    label={s.label}
                    value={s.type === "count" ? <CountUp to={s.to!} suffix={s.suffix} /> : s.value}
                  />
                ))}
              </div>
            </Reveal>
            <Reveal dir="right" delay={150}>
              <p className="text-sm md:pb-2 md:text-base">{london.caption}</p>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <h2 className="mt-6 font-display text-[length:clamp(3.5rem,9.8vw,8.8rem)] leading-none">
            {london.title}
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20 pb-28 md:space-y-24">
          {london.story.map((text, i) => (
            <StoryBlock
              key={i}
              text={text}
              slotLabel={`Collage ${i + 1}`}
              src={images.londonCollages[i]}
              reverse={i % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
