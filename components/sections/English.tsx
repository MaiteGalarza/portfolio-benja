import LevelTimeline from "@/components/english/LevelTimeline";
import Reveal from "@/components/ui/Reveal";
import { english } from "@/data/content";

export default function English() {
  return (
    <section id="ingles" className="bg-[var(--bm-blue)] py-24 text-[var(--bm-cream)]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="font-display text-7xl font-extrabold md:text-9xl">{english.title}</h2>
          </Reveal>
          <Reveal dir="right" delay={150} className="md:text-right">
            <p className="font-display text-5xl font-extrabold">{english.years}</p>
            <p className="text-sm opacity-70">{english.institute}</p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <p className="mt-8 max-w-xl text-base leading-7 opacity-90">{english.text}</p>
        </Reveal>

        <LevelTimeline
          levels={english.levels}
          reachedIndex={english.reachedIndex}
          targetIndex={english.targetIndex}
        />

        <p className="text-xs uppercase tracking-[0.25em] opacity-50">{english.scaleLabel}</p>
      </div>
    </section>
  );
}
