"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/utils";

const links = [
  { id: "chart", label: "Star chart" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-white/[0.06] bg-bg/75 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-page items-center justify-between px-6">
        <a href="#top" className="font-serif text-xl italic text-ink">
          Vishal Fulsundar
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={cn(
                "px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors",
                active === l.id ? "text-ink" : "text-mute hover:text-ink",
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href={asset("resume/")}
            className="pill ml-3"
          >
            Résumé
          </a>
        </div>

        <button
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid h-9 w-9 place-items-center rounded-md border border-white/10 lg:hidden"
        >
          <span className="relative block h-2.5 w-4">
            <span className={cn("absolute left-0 h-px w-4 bg-ink transition-all", open ? "top-1 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-px w-4 bg-ink transition-all", open ? "top-1 -rotate-45" : "top-2.5")} />
          </span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/[0.06] bg-bg/95 px-6 py-4 backdrop-blur-xl lg:hidden">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="block py-2.5 text-sm text-ink2">
              {l.label}
            </a>
          ))}
          <a href={asset("resume/")} className="block py-2.5 text-sm text-ink">
            Résumé →
          </a>
        </div>
      )}
    </header>
  );
}
