import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { contact, site } from "@/data/content";

export default function Contact() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-[var(--bm-navy-deep)] text-[var(--bm-cream)]">
      {/* TODO: foto de fondo (ala del avión al atardecer) */}
      <PhotoSlot
        label="Foto de fondo"
        hint="Ocupa toda la sección"
        className="absolute inset-0 rounded-none"
      />

      <div className="relative mx-auto flex min-h-[520px] max-w-6xl flex-col items-center justify-end px-6 pb-16 pt-32 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(3.5rem,12vw,9rem)] font-extrabold leading-none tracking-tight">
            {contact.title}
          </h2>
        </Reveal>

        <Reveal delay={200} className="mt-10 flex flex-col items-center gap-3 text-sm font-medium sm:flex-row sm:gap-10">
          <a
            href={`mailto:${site.email}`}
            className="border-b border-transparent pb-0.5 transition-colors hover:border-[var(--bm-cream)]"
          >
            {site.email}
          </a>
          <a
            href={site.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-transparent pb-0.5 transition-colors hover:border-[var(--bm-cream)]"
          >
            {site.linkedin.label}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
