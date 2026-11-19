type PhotoSlotProps = {
  /** Qué va en este espacio (solo se ve en el placeholder). */
  label: string;
  hint?: string;
  shape?: "rect" | "circle";
  className?: string;
};

/**
 * Espacio reservado para tus fotos / collages / fotos con marco.
 * Reemplazá el <PhotoSlot /> entero por tu collage o tu <Image />
 * y dale el mismo tamaño con `className` (alto, ancho, aspect-ratio).
 */
export default function PhotoSlot({ label, hint, shape = "rect", className = "" }: PhotoSlotProps) {
  return (
    <div
      className={`photo-slot flex items-center justify-center text-center ${
        shape === "circle" ? "aspect-square rounded-full" : "rounded-2xl"
      } ${className}`}
    >
      <div className="px-4">
        <p className="text-sm font-semibold opacity-70">{label}</p>
        {hint && <p className="mt-1 text-xs opacity-50">{hint}</p>}
      </div>
    </div>
  );
}
