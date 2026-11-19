import BoardingPass from "@/components/interair/BoardingPass";
import Eyebrow from "@/components/ui/Eyebrow";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { interAir } from "@/data/content";

export default function InterAir() {
  return (
    <section
      id="interair"
      className="bg-gradient-to-b from-[var(--bm-sky)] to-[#8fb6e0] py-24 text-[var(--bm-navy)]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <Reveal dir="scale">
            <BoardingPass {...interAir.pass} />
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <Reveal key={n} delay={n * 120}>
                {/* TODO: fotos con marco del curso */}
                <PhotoSlot label={`Foto ${n}`} className="h-36 w-full md:h-44" />
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <Eyebrow>{interAir.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-3 font-display text-6xl font-extrabold md:text-8xl">{interAir.title}</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-md text-base leading-7">{interAir.text}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
