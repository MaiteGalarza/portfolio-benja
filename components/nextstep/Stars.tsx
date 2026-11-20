// Generador pseudo-aleatorio con semilla fija: da siempre las mismas estrellas (no rompe el render del servidor).
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seeded(42);
const STARS = Array.from({ length: 70 }, () => ({
  left: rand() * 100,
  top: rand() * 72,
  size: 1 + rand() * 1.4,
  delay: rand() * 4,
  duration: 2.5 + rand() * 3,
}));

/** Campo de estrellas que titilan. */
export default function Stars() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {STARS.map((s, i) => (
        <span
          key={i}
          className="star absolute rounded-full bg-white"
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              "--delay": `${s.delay}s`,
              "--dur": `${s.duration}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
