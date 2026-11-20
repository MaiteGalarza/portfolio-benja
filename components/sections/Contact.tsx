import DrawLine from "@/components/ui/DrawLine";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { contact, images, site } from "@/data/content";

// Trazo con el rulo del cierre (viewBox 1440 x 900)
const LOOP =
  "M0 375 C 120 380, 200 330, 300 300 S 450 205, 570 205 S 740 235, 790 272 C 840 320, 868 370, 868 425 C 868 485, 820 530, 757 530 C 695 530, 648 485, 648 425 C 648 360, 700 310, 790 270 C 880 235, 950 250, 1100 230 S 1350 170, 1440 150";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="relative min-h-[100svh] overflow-hidden bg-[var(--bm-navy)] text-white"
    >
      {/* Foto de fondo: ala del avión */}
      <PhotoSlot
        shape="none"
        label="Foto de fondo (ala del avión)"
        hint="Ocupa toda la sección"
        src={images.contactBackground}
        alt="Ala de un avión sobre las nubes"
        className="absolute inset-0 h-full w-full"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(14,42,68,0.55), transparent 50%)" }}
      />

      <DrawLine d={LOOP} viewBox="0 0 1440 900" className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1360px] flex-col justify-end px-6 pb-28 md:px-10">
        <Reveal>
          <h2 className="font-display text-[length:clamp(3.25rem,9.7vw,8.7rem)] leading-none tracking-[-0.01em]">
            {contact.title}
          </h2>
        </Reveal>

        <Reveal delay={200} className="mt-8 flex flex-col gap-3 text-base font-medium sm:flex-row sm:gap-12">
          <a href={`mailto:${site.email}`} className="underline underline-offset-4 transition-opacity hover:opacity-70">
            {site.email}
          </a>
          <a
            href={site.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            {site.linkedin.label}
          </a>
        </Reveal>
      </div>

      <p className="absolute bottom-5 right-6 text-xs opacity-75 md:right-10">
        {site.name} · Portfolio {site.year}
      </p>
    </section>
  );
}
