import FlightPath from "@/components/london/FlightPath";
import StoryBlock from "@/components/london/StoryBlock";
import CountUp from "@/components/ui/CountUp";
import Eyebrow from "@/components/ui/Eyebrow";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import Stat from "@/components/ui/Stat";
import { london } from "@/data/content";

export default function London() {
  return (
    <section id="londres" className="bg-[var(--bm-navy-deep)] py-24 text-[var(--bm-cream)]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Foto del ala + línea de vuelo animada encima */}
        <Reveal>
          <div className="relative">
            {/* TODO: foto del ala del avión */}
            <PhotoSlot label="Foto del ala del avión" className="h-[340px] w-full md:h-[460px]" />
            <FlightPath className="pointer-events-none absolute inset-0 h-full w-full" />
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="grid grid-cols-3 gap-8">
            {london.stats.map((s) => (
              <Stat
                key={s.label}
                label={s.label}
                value={s.type === "count" ? <CountUp to={s.to!} suffix={s.suffix} /> : s.value}
              />
            ))}
          </Reveal>
          <Reveal dir="right" delay={150}>
            <Eyebrow>{london.eyebrow}</Eyebrow>
          </Reveal>
        </div>

        <Reveal>
          <h2 className="mt-14 font-display text-[clamp(4rem,14vw,11rem)] font-extrabold leading-none tracking-tight">
            {london.title}
          </h2>
        </Reveal>

        <div className="mt-20 space-y-24">
          {london.story.map((text, i) => (
            <StoryBlock key={i} text={text} slotLabel={`Collage ${i + 1}`} reverse={i % 2 === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
