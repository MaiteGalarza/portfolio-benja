import Runway from "@/components/nextstep/Runway";
import Stars from "@/components/nextstep/Stars";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { nextStep } from "@/data/content";

export default function NextStep() {
  return (
    <section
      id="proximo-destino"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#06131f_0%,#0e2a44_55%,#0a1c2e_100%)] pt-24 text-white"
    >
      <Stars />

      <div className="relative mx-auto max-w-[1320px] px-6 text-center">
        <Reveal>
          <Eyebrow className="text-[var(--bm-ice)] opacity-80">{nextStep.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-4 font-display text-[length:clamp(2rem,5.6vw,5.1rem)] leading-[1.05]">
            {nextStep.title}
          </h2>
        </Reveal>
        <Reveal delay={180}>
          <p className="mt-4 text-base opacity-80 md:text-lg">{nextStep.meta}</p>
        </Reveal>
        <Reveal delay={260}>
          <p className="mx-auto mt-8 max-w-[44rem] text-[15px] leading-7 opacity-85 md:text-lg md:leading-8">
            {nextStep.text}
          </p>
        </Reveal>
      </div>

      <Reveal className="relative mt-16">
        <Runway className="mx-auto h-[380px] w-full max-w-5xl" />
      </Reveal>
    </section>
  );
}
