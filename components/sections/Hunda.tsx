import Eyebrow from "@/components/ui/Eyebrow";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { hunda } from "@/data/content";

export default function Hunda() {
  return (
    <section id="proyectos" className="bg-[var(--bm-brown)] py-24 text-[var(--bm-cream)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <p className="font-display text-3xl font-extrabold lowercase">{hunda.logo}</p>
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow className="mt-8">{hunda.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={180}>
              <h2 className="mt-3 font-display text-5xl font-extrabold leading-none md:text-7xl">{hunda.title}</h2>
            </Reveal>
            <Reveal delay={260}>
              <p className="mt-6 max-w-md text-base leading-7 opacity-90">{hunda.text}</p>
            </Reveal>
            <Reveal delay={340}>
              <a
                href={hunda.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block border-b border-[var(--bm-accent)] pb-0.5 text-sm font-semibold text-[var(--bm-accent)] transition-opacity hover:opacity-70"
              >
                {hunda.link.label} →
              </a>
            </Reveal>
          </div>

          <Reveal dir="right">
            {/* TODO: mockup / captura de la plataforma */}
            <PhotoSlot label="Mockup de hunda" className="h-[320px] w-full md:h-[420px]" />
          </Reveal>
        </div>

        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal dir="left">
            {/* TODO: foto del grupo */}
            <PhotoSlot label="Foto del grupo" className="h-[340px] w-full md:h-[460px]" />
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow>{hunda.team.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h3 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">{hunda.team.title}</h3>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-md text-base leading-7 opacity-90">{hunda.team.text}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
