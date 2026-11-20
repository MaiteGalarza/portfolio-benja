type BoardingPassProps = {
  airline: string;
  course: string;
  dates: string;
  badge: string;
};

/** Tarjeta colgada que se balancea. */
export default function BoardingPass({ airline, course, dates, badge }: BoardingPassProps) {
  return (
    <div className="sway mx-auto w-64">
      {/* hilo */}
      <div className="mx-auto h-20 w-px bg-[var(--bm-navy)]" />

      <div className="relative rounded-3xl bg-white p-5 text-center text-[var(--bm-navy)] shadow-2xl">
        {/* agujero */}
        <span className="absolute left-1/2 top-3 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-[var(--bm-navy)] bg-[var(--bm-sky-top)]" />

        <p className="mt-5 font-display text-2xl tracking-[-0.04em]">{airline}</p>
        <p className="mt-2 text-[10px] font-semibold uppercase leading-snug tracking-[0.18em] text-[var(--bm-teal)]">
          {course}
        </p>
        <p className="mt-3 text-xs font-medium">{dates}</p>
        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--bm-teal)]">{badge}</p>

        <div className="barcode mt-3 h-10 w-full" />
      </div>
    </div>
  );
}
