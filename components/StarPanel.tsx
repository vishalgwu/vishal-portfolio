"use client";

import { useEffect, useRef } from "react";
import type { Star } from "@/lib/sky";

function Heading({ children }: { children: string }) {
  return <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{children}</h3>;
}

/** The detail sheet for one star: a project or a role. */
export default function StarPanel({ star, onClose }: { star: Star; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const p = star.project;
  const r = star.role;
  const metrics = p ? p.metrics : (r?.highlights ?? []);
  const points = p ? p.challenges : (r?.bullets ?? []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="star-title"
      className="sheet ml-auto mr-0 h-dvh max-h-dvh w-full max-w-xl border-l border-line/15 bg-surface p-0 text-ink backdrop:bg-black/60"
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            {p ? p.status : r?.dates}
          </p>
          <button onClick={() => ref.current?.close()} className="pill shrink-0">
            Close
          </button>
        </div>

        <h2 id="star-title" className="mt-4 font-serif text-4xl italic leading-tight">
          {p ? p.title : r?.org}
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink2">{p ? p.tagline : `${r?.role} · ${r?.place}`}</p>

        {p && (
          <div className="mt-5 flex flex-wrap gap-5 text-[14px]">
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className="atlas-link">
                Live demo ↗
              </a>
            )}
            <a href={p.repo} target="_blank" rel="noreferrer" className="atlas-link">
              Source ↗
            </a>
            {p.secondary && (
              <a href={p.secondary.url} target="_blank" rel="noreferrer" className="atlas-link">
                {p.secondary.label} ↗
              </a>
            )}
          </div>
        )}

        <p className="mt-6 text-[14.5px] leading-relaxed text-ink2">{p ? p.overview : r?.detail}</p>

        <dl className="mt-7 grid grid-cols-2 gap-px border border-line/10 bg-line/10">
          {metrics.map((m) => (
            <div key={m.label} className="bg-surface px-4 py-3.5">
              <dd className="font-serif text-2xl">{m.value}</dd>
              <dt className="mt-0.5 text-[12px] text-mute">{m.label}</dt>
            </div>
          ))}
        </dl>

        <Heading>{p ? "Engineering decisions" : "What I did"}</Heading>
        <ul className="mt-3 space-y-3">
          {points.map((c) => (
            <li key={c} className="relative pl-5 text-[14px] leading-relaxed text-ink2">
              <span className="absolute left-0 top-[11px] h-px w-2.5 bg-accent/70" />
              {c}
            </li>
          ))}
        </ul>

        {p && (
          <>
            <Heading>Architecture</Heading>
            <pre className="mt-3 overflow-x-auto border border-line/10 bg-bg p-4 font-mono text-[11px] leading-[1.65] text-ink2">
              {p.architecture}
            </pre>
            <Heading>Built with</Heading>
            <p className="mt-3 font-mono text-[12px] leading-[1.9] text-ink2">{p.stack.join("  ·  ")}</p>
          </>
        )}
      </div>
    </dialog>
  );
}
