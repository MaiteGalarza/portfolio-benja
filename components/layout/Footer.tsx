import { site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[var(--bm-navy-deep)] px-6 py-6 text-[var(--bm-cream)]">
      <div className="mx-auto flex max-w-7xl justify-end text-xs opacity-60">
        <p>
          {site.name} · Portfolio {site.year}
        </p>
      </div>
    </footer>
  );
}
