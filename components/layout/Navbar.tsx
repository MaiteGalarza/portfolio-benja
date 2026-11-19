"use client";

import { useEffect, useState } from "react";
import { navLinks, sectionIds, site } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);

  // Sombra / compactar al scrollear
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Link activo según la sección visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between transition-all duration-500 ${
          scrolled ? "translate-y-0" : "translate-y-1"
        }`}
      >
        <a
          href="#inicio"
          className="nav-glass flex h-11 w-11 items-center justify-center rounded-xl font-display text-sm font-extrabold text-[var(--bm-cream)] transition-transform hover:scale-105"
          aria-label="Ir al inicio"
        >
          {site.initials}
        </a>

        <nav className="nav-glass hidden items-center gap-1 rounded-full p-1 md:flex">
          {navLinks.map((link) => {
            const isActive = link.match.includes(active);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--bm-cream)] text-[var(--bm-navy)]"
                    : "text-[var(--bm-cream)] hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contacto"
            className="nav-glass rounded-full px-5 py-2.5 text-sm font-medium text-[var(--bm-cream)] transition-colors hover:bg-white/20"
          >
            Contacto
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="nav-glass flex h-11 w-11 items-center justify-center rounded-xl text-[var(--bm-cream)] md:hidden"
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="nav-glass mx-auto mt-2 flex max-w-7xl flex-col rounded-2xl p-2 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-[var(--bm-cream)] hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
