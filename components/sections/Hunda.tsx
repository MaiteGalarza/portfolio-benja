import Eyebrow from "@/components/ui/Eyebrow";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { hunda, images } from "@/data/content";

export default function Hunda() {
  return (
    <section id="proyectos" className="bg-[var(--bm-brown)] py-24 text-[var(--bm-cream)] lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="font-display text-[length:clamp(2.25rem,3.6vw,3.4rem)] leading-none tracking-[-0.05em]">
                {hunda.logo}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow className="mt-5 text-[var(--bm-mint)]">{hunda.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={180}>
              <h2 className="mt-3 font-display text-[length:clamp(2.75rem,6.3vw,5.75rem)] leading-[0.98] tracking-[-0.04em]">
                {hunda.title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>
            <Reveal delay={260}>
              <p className="mt-8 max-w-[34rem] text-base leading-7 opacity-90 md:text-lg md:leading-8">{hunda.text}</p>
            </Reveal>
            <Reveal delay={340}>
              <a
                href={hunda.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-block text-sm font-medium text-[var(--bm-mint)] underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {hunda.link.label} ↗
              </a>
            </Reveal>
          </div>

          <Reveal dir="right">
            <PhotoSlot
              shape="none"
              fit="contain"
              label="Mockup de hunda"
              hint="Las dos ventanas de navegador (landing + dashboard)"
              src={images.hundaMockup}
              alt="Landing y dashboard de hunda"
              className="h-[340px] w-full rounded-2xl md:h-[620px]"
            />
          </Reveal>
        </div>

        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal dir="left">
            <PhotoSlot
              label="Foto del grupo"
              src={images.hundaTeam}
              alt="Brigitte, Maite y Benjamín"
              className="h-[300px] w-full md:h-[420px]"
            />
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow className="text-[var(--bm-mint)]">{hunda.team.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h3 className="mt-3 font-display text-[length:clamp(2rem,3.4vw,3.2rem)] leading-tight tracking-[-0.02em]">
                {hunda.team.title}
              </h3>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-[32rem] text-base leading-7 opacity-90 md:text-lg md:leading-8">
                {hunda.team.text}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
