type BoardingPassProps = {
  airline: string;
  course: string;
  from: string;
  to: string;
  code: string;
};

/** Tarjeta de embarque colgada que se balancea. */
export default function BoardingPass({ airline, course, from, to, code }: BoardingPassProps) {
  return (
    <div className="sway mx-auto w-64">
      {/* hilo */}
      <div className="mx-auto h-20 w-px bg-white/70" />

      <div className="relative rounded-2xl bg-white p-5 text-[var(--bm-navy)] shadow-2xl">
        {/* agujero */}
        <span className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--bm-sky)]" />

        <div className="mt-3 flex items-baseline justify-between">
          <span className="font-display text-xl font-extrabold tracking-tight">{airline}</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest opacity-50">Boarding pass</span>
        </div>

        <p className="mt-4 text-xs font-semibold uppercase leading-snug tracking-wider">{course}</p>

        <div className="mt-4 flex items-center justify-between text-sm font-bold">
          <span>{from}</span>
          <span aria-hidden>→</span>
          <span>{to}</span>
        </div>

        <div className="barcode mt-5 h-12 w-full" />
        <p className="mt-2 text-center text-[10px] font-semibold tracking-[0.3em] opacity-60">{code}</p>
      </div>
    </div>
  );
}
