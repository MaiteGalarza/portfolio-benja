import Eyebrow from "@/components/ui/Eyebrow";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { about } from "@/data/content";

export default function About() {
  return (
    <section id="sobre-mi" className="bg-[var(--bm-cream)] py-24 text-[var(--bm-navy)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
          <Reveal dir="scale">
            {/* TODO: foto de perfil */}
            <PhotoSlot shape="circle" label="Foto de perfil" className="mx-auto w-64 lg:w-full" />
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-3 font-display text-6xl font-extrabold text-[var(--bm-blue)] md:text-8xl">
                {about.title}
              </h2>
            </Reveal>
            <div className="mt-8 max-w-2xl space-y-4">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={150 + i * 120}>
                  <p className="text-sm leading-7 md:text-base">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-20">
          {/* TODO: collage de fotos (el grande, con fotos sueltas rotadas) */}
          <PhotoSlot
            label="Collage de fotos"
            hint="Acá va tu collage de fotos sueltas"
            className="h-[420px] w-full md:h-[620px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
