import Runway from "@/components/nextstep/Runway";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { nextStep } from "@/data/content";

export default function NextStep() {
  return (
    <section
      id="proximo-destino"
      className="bg-gradient-to-b from-[var(--bm-navy-deep)] to-[var(--bm-navy)] pt-24 text-[var(--bm-cream)]"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <Eyebrow>{nextStep.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-6xl">{nextStep.title}</h2>
        </Reveal>
        <Reveal delay={180}>
          <p className="mt-3 text-sm opacity-70">{nextStep.meta}</p>
        </Reveal>
        <Reveal delay={260}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 opacity-90">{nextStep.text}</p>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <Runway className="mx-auto h-[360px] w-full max-w-3xl" />
      </Reveal>
    </section>
  );
}
