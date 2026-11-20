import Image from "next/image";

type PhotoSlotProps = {
  /** Qué va en este espacio (solo se ve en el recuadro de reserva). */
  label: string;
  hint?: string;
  /** Ruta de la imagen (ej: "/images/hero.jpg"). Si está vacía se ve el recuadro punteado. */
  src?: string;
  alt?: string;
  /** cover = llena el espacio recortando · contain = se ve entera (ideal para collages en PNG) */
  fit?: "cover" | "contain";
  shape?: "rect" | "circle" | "arch" | "none";
  priority?: boolean;
  className?: string;
};

const shapes = {
  rect: "rounded-2xl",
  circle: "aspect-square rounded-full",
  arch: "rounded-[190px_190px_170px_170px]",
  none: "",
};

/**
 * Espacio para tus fotos / collages / fotos con marco.
 * Se configura desde `images` en data/content.ts: cuando pongas la ruta, la imagen
 * ocupa este mismo espacio. El tamaño lo controla `className`.
 */
export default function PhotoSlot({
  label,
  hint,
  src,
  alt = "",
  fit = "cover",
  shape = "rect",
  priority = false,
  className = "",
}: PhotoSlotProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${shapes[shape]} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className={fit === "cover" ? "object-cover" : "object-contain"}
        />
      </div>
    );
  }

  return (
    <div className={`photo-slot flex items-center justify-center text-center ${shapes[shape]} ${className}`}>
      <div className="px-4">
        <p className="text-sm font-semibold opacity-70">{label}</p>
        {hint && <p className="mt-1 text-xs opacity-50">{hint}</p>}
      </div>
    </div>
  );
}
