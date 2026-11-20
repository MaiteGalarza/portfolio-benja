import BoardingPass from "@/components/interair/BoardingPass";
import PlaneTrail from "@/components/interair/PlaneTrail";
import Eyebrow from "@/components/ui/Eyebrow";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { images, interAir } from "@/data/content";

export default function InterAir() {
  return (
    <section
      id="interair"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--bm-sky-top)_0%,var(--bm-sky-bottom)_100%)] py-24 text-[var(--bm-navy)] lg:flex lg:min-h-svh lg:items-center"
    >
      {/* Avioncito con su estela (decorativo, detrás del contenido). Si no lo querés, borrá esta línea. */}
      <PlaneTrail className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-16 px-6 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Reveal dir="scale">
            <BoardingPass {...interAir.pass} />
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[0, 1, 2].map((n) => (
              <Reveal key={n} delay={(n + 1) * 120}>
                <PhotoSlot
                  label={`Foto ${n + 1}`}
                  src={images.interAir[n]}
                  alt={`Aula de Inter Air ${n + 1}`}
                  className="h-36 w-full md:h-44"
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <Eyebrow className="text-[var(--bm-teal)]">{interAir.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-3 font-display text-[length:clamp(3.5rem,9.3vw,8.4rem)] leading-none tracking-[-0.05em]">
              {interAir.title}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-[34rem] text-base leading-7 md:text-lg md:leading-8">{interAir.text}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
