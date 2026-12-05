"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export default function Experience() {
  const [open, setOpen] = useState<string | null>(profile.experience[0].org);

  return (
    <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
      {profile.experience.map((e, i) => {
        const isOpen = open === e.org;
        return (
          <Reveal key={e.org} delay={i * 0.05}>
            <article className="grid gap-6 py-10 md:grid-cols-[220px_1fr] md:gap-12">
              <div>
                <p className="font-mono text-[12px] text-mute">{e.dates}</p>
                <p className="mt-1 font-mono text-[12px] text-mute">{e.place}</p>
              </div>

              <div>
                <h3 className="text-xl font-medium tracking-tight text-ink">
                  {e.role} <span className="text-mute">·</span> <span className="text-ink2">{e.org}</span>
                </h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink2">{e.detail}</p>

                <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/[0.06] bg-white/[0.06] sm:grid-cols-4">
                  {e.highlights.map((h) => (
                    <div key={h.label} className="bg-bg px-4 py-4">
                      <dt className="sr-only">{h.label}</dt>
                      <dd className="text-lg font-medium tracking-tight text-ink">{h.value}</dd>
                      <dd className="mt-1 text-[12px] leading-snug text-mute">{h.label}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  onClick={() => setOpen(isOpen ? null : e.org)}
                  aria-expanded={isOpen}
                  className="mt-6 inline-flex items-center gap-2 text-[13px] text-ink2 transition-colors hover:text-ink"
                >
                  <span className={cn("inline-block transition-transform", isOpen && "rotate-45")}>+</span>
                  {isOpen ? "Hide details" : "What I did"}
                </button>

                <div className={cn("grid transition-all duration-500", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <ul className="overflow-hidden">
                    {e.bullets.map((b) => (
                      <li key={b} className="relative mt-3 max-w-3xl pl-5 text-[14.5px] leading-relaxed text-ink2 first:mt-5">
                        <span className="absolute left-0 top-[11px] h-px w-2.5 bg-accent/70" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
