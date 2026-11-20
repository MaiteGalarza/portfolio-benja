import Eyebrow from "@/components/ui/Eyebrow";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { about, images } from "@/data/content";

export default function About() {
  return (
    <section id="sobre-mi" className="bg-[var(--bm-cream)] pb-24 pt-28 text-[var(--bm-navy)] lg:pt-36">
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[460px_1fr] lg:gap-24">
          <Reveal dir="scale">
            <PhotoSlot
              shape="arch"
              label="Foto de perfil"
              hint="Recuadro redondeado (arco)"
              src={images.aboutPortrait}
              alt="Benjamín en el patio de un edificio"
              className="mx-auto aspect-[4/5] w-full max-w-[460px]"
            />
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow className="text-[var(--bm-teal)]">{about.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-4 font-display text-[length:clamp(3.5rem,8.3vw,7.5rem)] leading-none tracking-[-0.06em]">
                {about.title}
              </h2>
            </Reveal>
            <div className="mt-8 max-w-[44rem] space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={150 + i * 120}>
                  <p className="text-[15px] leading-7 md:text-[17px] md:leading-8">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-20">
          {/* Collage grande de fotos sueltas con marco */}
          <PhotoSlot
            shape="none"
            fit="contain"
            label="Collage de fotos"
            hint="Acá va tu collage (ideal: un PNG con fondo transparente)"
            src={images.aboutCollage}
            alt="Collage de fotos de viajes, recitales y momentos"
            className="aspect-[6/5] w-full rounded-2xl"
          />
        </Reveal>
      </div>
    </section>
  );
}
