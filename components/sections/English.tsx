import LevelTimeline from "@/components/english/LevelTimeline";
import Reveal from "@/components/ui/Reveal";
import { english } from "@/data/content";

export default function English() {
  return (
    <section id="ingles" className="bg-[var(--bm-teal)] py-24 text-white">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex items-start justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-[length:clamp(4.5rem,10.4vw,9.5rem)] leading-[0.95] tracking-[-0.05em]">
              {english.title}
            </h2>
          </Reveal>
          <Reveal dir="right" delay={150} className="pt-2 text-right md:pt-4">
            <p className="font-display text-[length:clamp(2rem,4.2vw,3.8rem)] leading-none tracking-[-0.02em]">
              {english.years}
            </p>
            <p className="mt-2 text-sm opacity-80">{english.institute}</p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <p className="mt-8 max-w-[34rem] text-lg leading-8 opacity-90">
            {english.text.map((part, i) =>
              part.bold ? (
                <strong key={i} className="font-bold">
                  {part.text}
                </strong>
              ) : (
                <span key={i}>{part.text}</span>
              )
            )}
          </p>
        </Reveal>

        <LevelTimeline
          levels={english.levels}
          reachedIndex={english.reachedIndex}
          targetIndex={english.targetIndex}
          caption={english.scaleLabel}
        />
      </div>
    </section>
  );
}
