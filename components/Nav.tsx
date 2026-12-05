"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/utils";

const links = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "approach", label: "Approach" },
  { id: "projects", label: "Projects" },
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
        <a href="#top" className="flex items-center gap-3 text-sm font-medium tracking-tight text-ink">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-white/10 font-mono text-[11px] text-ink2">VF</span>
          Vishal Fulsundar
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={cn(
                "rounded-md px-3 py-1.5 text-[13px] transition-colors",
                active === l.id ? "text-ink" : "text-mute hover:text-ink",
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href={asset("resume/")}
            className="ml-3 rounded-md border border-white/15 px-3.5 py-1.5 text-[13px] text-ink transition-colors hover:border-white/30 hover:bg-white/[0.04]"
          >
            Résumé
          </a>
        </div>

        <button
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid h-9 w-9 place-items-center rounded-md border border-white/10 md:hidden"
        >
          <span className="relative block h-2.5 w-4">
            <span className={cn("absolute left-0 h-px w-4 bg-ink transition-all", open ? "top-1 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-px w-4 bg-ink transition-all", open ? "top-1 -rotate-45" : "top-2.5")} />
          </span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/[0.06] bg-bg/95 px-6 py-4 backdrop-blur-xl md:hidden">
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
