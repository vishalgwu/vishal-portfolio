"use client";

import { useCallback, useEffect, useState } from "react";
import { allStars, constellations, frame, SKY, type Kind, type Star } from "@/lib/sky";
import { cn } from "@/lib/utils";
import StarPanel from "./StarPanel";

const legend: { id: Kind | "all"; label: string }[] = [
  { id: "all", label: "All stars" },
  { id: "live", label: "Live, open in browser" },
  { id: "code", label: "Code on GitHub" },
  { id: "progress", label: "Still being built" },
  { id: "role", label: "Employment" },
];

const radius = { 1: 3.4, 2: 4.8, 3: 6.6 };
const countOf = (id: Kind | "all") => (id === "all" ? allStars.length : allStars.filter((s) => s.kind === id).length);

/** Faint, fixed background stars. */
const dust = Array.from({ length: 170 }, (_, i) => ({
  x: (i * 619.7) % SKY.w,
  y: (i * 281.3 + (i % 7) * 43) % SKY.h,
  r: i % 11 === 0 ? 1.4 : 0.7,
}));

/** The symbol for a star kind, drawn around (0, 0). */
function Glyph({ kind, r }: { kind: Kind | "all"; r: number }) {
  if (kind === "live") return <circle r={r} className="fill-accent" />;
  if (kind === "code") return <circle r={r - 0.7} className="fill-bg stroke-ink" strokeWidth={1.5} />;
  if (kind === "progress") return <circle r={r - 0.7} className="fill-bg stroke-ink" strokeWidth={1.4} strokeDasharray="2.4 2" />;
  const k = r * 1.5;
  return (
    <path
      d={`M0 ${-k}L${k * 0.24} ${-k * 0.24}L${k} 0L${k * 0.24} ${k * 0.24}L0 ${k}L${-k * 0.24} ${k * 0.24}L${-k} 0L${-k * 0.24} ${-k * 0.24}Z`}
      className={kind === "role" ? "fill-ink" : "fill-accent"}
    />
  );
}

function useViewBox(target: number[]) {
  const [box, setBox] = useState(target);
  const key = target.join(" ");

  useEffect(() => {
    const to = key.split(" ").map(Number);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBox(to);
      return;
    }
    let from: number[] | null = null;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / 650, 1);
      const e = 1 - Math.pow(1 - t, 3);
      setBox((current) => {
        from ??= current;
        return to.map((v, i) => from![i] + (v - from![i]) * e);
      });
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    // Frames stop in background tabs; this guarantees we still arrive.
    const settle = window.setTimeout(() => setBox(to), 800);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
    };
  }, [key]);

  return box;
}

export default function Atlas() {
  const [view, setView] = useState<"chart" | "list">("chart");
  const [focus, setFocus] = useState<string | null>(null);
  const [filter, setFilter] = useState<Kind | "all">("all");
  const [selected, setSelected] = useState<Star | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [help, setHelp] = useState(false);

  const focused = constellations.find((c) => c.id === focus) ?? null;
  const box = useViewBox(frame(focused));
  // Text and stars are sized in chart units, so shrink them as we zoom in.
  const k = box[2] / SKY.w;
  const matches = useCallback((s: Star) => filter === "all" || s.kind === filter, [filter]);

  // Phones can't read the chart comfortably, so they start on the list.
  useEffect(() => {
    if (window.matchMedia("(max-width: 640px)").matches) setView("list");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selected || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest("input, textarea")) return;
      const n = Number(e.key);
      if (e.key === "Escape") {
        setHelp(false);
        setFocus(null);
        return;
      }
      if (e.key === "?") setHelp((h) => !h);
      else if (e.key === "l") setView((v) => (v === "chart" ? "list" : "chart"));
      else if (n >= 1 && n <= constellations.length) {
        setView("chart");
        setFocus(constellations[n - 1].id);
      } else return;
      document.getElementById("chart")?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const pressable = (run: () => void) => ({
    role: "button",
    tabIndex: 0,
    onClick: run,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      run();
    },
  });

  return (
    <div id="chart" className="px-4 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-serif text-lg italic text-accent">
          Each star is a piece of work. Choose a constellation, then a star.
        </p>
        <div className="flex gap-2">
          <button onClick={() => setView(view === "chart" ? "list" : "chart")} className="pill">
            {view === "chart" ? "View as list →" : "← View as chart"}
          </button>
          <button onClick={() => setHelp((h) => !h)} aria-expanded={help} className="pill hidden sm:inline-block">
            ? Shortcuts
          </button>
        </div>
      </div>

      {help && (
        <dl className="mt-4 grid gap-x-8 gap-y-1.5 border border-line/10 p-4 text-[13px] text-ink2 sm:grid-cols-2">
          {[
            [`1 – ${constellations.length}`, "Enter a constellation"],
            ["Tab, then Enter", "Move between stars and open one"],
            ["l", "Switch between chart and list"],
            ["Esc", "Back to the whole sky"],
          ].map(([key, what]) => (
            <div key={key} className="flex gap-3">
              <dt className="w-28 shrink-0 font-mono text-[12px] text-ink">{key}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Key to the stars">
        {legend.map((l) => (
          <button
            key={l.id}
            onClick={() => setFilter(l.id)}
            aria-pressed={filter === l.id}
            className={cn(
              "flex items-center gap-2 border px-3 py-1.5 text-[12.5px] transition-colors",
              filter === l.id ? "border-accent/60 bg-accent/10 text-ink" : "border-line/10 text-ink2 hover:border-line/25",
            )}
          >
            <svg width="14" height="14" viewBox="-8 -8 16 16" aria-hidden>
              <Glyph kind={l.id} r={5} />
            </svg>
            {l.label}
            <span className="font-mono text-[11px] text-mute">{countOf(l.id)}</span>
          </button>
        ))}
      </div>

      {view === "chart" ? (
        <div className="relative mt-4 border border-line/15 bg-bg">
          {focused && (
            <div className="absolute left-3 top-3 z-10 flex items-center gap-2 border border-line/15 bg-surface px-3 py-1.5 text-[12.5px]">
              <button onClick={() => setFocus(null)} className="atlas-link">
                ← Whole sky
              </button>
              <span className="text-mute">/</span>
              <span className="font-serif text-base italic">{focused.name}</span>
            </div>
          )}

          <svg
            viewBox={box.join(" ")}
            className="block aspect-[10/7] w-full select-none"
            role="group"
            aria-label="Star chart of projects and roles"
          >
            <g className="stroke-line/[0.05]" strokeWidth={k}>
              {Array.from({ length: 21 }, (_, i) => (
                <line key={`v${i}`} x1={i * 50} y1={0} x2={i * 50} y2={SKY.h} />
              ))}
              {Array.from({ length: 15 }, (_, i) => (
                <line key={`h${i}`} x1={0} y1={i * 50} x2={SKY.w} y2={i * 50} />
              ))}
            </g>
            <g className="fill-line/20">
              {dust.map((d, i) => (
                <circle key={i} cx={d.x} cy={d.y} r={d.r * k} />
              ))}
            </g>

            {constellations.map((c) => {
              const inside = focus === c.id;
              const dimmed = focus !== null && !inside;
              return (
                <g key={c.id} className={cn("transition-opacity duration-500", dimmed && "pointer-events-none opacity-10")}>
                  <ellipse
                    cx={c.cx}
                    cy={c.cy}
                    rx={c.rx + 22}
                    ry={c.ry + 22}
                    className={cn(
                      "fill-accent/0 stroke-line/15 outline-none transition-colors",
                      !focus && "cursor-pointer hover:fill-accent/[0.04] hover:stroke-accent/50 focus-visible:stroke-accent",
                    )}
                    strokeWidth={k}
                    strokeDasharray={`${4 * k} ${6 * k}`}
                    {...(focus ? {} : { ...pressable(() => setFocus(c.id)), "aria-label": `Enter ${c.name}` })}
                  />
                  <g className="pointer-events-none stroke-line/20" strokeWidth={k}>
                    {c.edges.map(([a, b]) => (
                      <line key={`${a}-${b}`} x1={c.stars[a].x} y1={c.stars[a].y} x2={c.stars[b].x} y2={c.stars[b].y} />
                    ))}
                  </g>

                  {c.stars.map((s) => {
                    const on = matches(s);
                    const hot = hover === s.id;
                    const named = inside || hot || (!focus && s.mag === 3 && Boolean(s.project));
                    const left = s.label.anchor === "end";
                    return (
                      <g
                        key={s.id}
                        transform={`translate(${s.x} ${s.y})`}
                        className={cn("star cursor-pointer outline-none transition-opacity", !on && "opacity-15")}
                        onPointerEnter={() => setHover(s.id)}
                        onPointerLeave={() => setHover(null)}
                        onFocus={() => setHover(s.id)}
                        onBlur={() => setHover(null)}
                        aria-label={`${s.name}: ${s.line}`}
                        {...pressable(() => (inside ? setSelected(s) : setFocus(c.id)))}
                        tabIndex={inside ? 0 : -1}
                      >
                        <g transform={`scale(${inside ? k * 1.35 : k})`}>
                          <circle r={14} className="fill-transparent" />
                          <circle r={radius[s.mag] + 6} className={cn("fill-none stroke-accent", !hot && "opacity-0")} />
                          <Glyph kind={s.kind} r={radius[s.mag]} />
                        </g>
                        <text
                          x={(left ? -11 : 11) * k}
                          y={-8 * k}
                          fontSize={13 * k}
                          textAnchor={left ? "end" : "start"}
                          className="fill-mute font-serif italic"
                        >
                          {s.greek}
                        </text>
                        {named && (
                          <text
                            x={s.label.dx * k}
                            y={s.label.dy * k}
                            fontSize={(inside || hot ? 17 : 14) * k}
                            textAnchor={s.label.anchor}
                            className="pointer-events-none fill-ink stroke-bg font-serif"
                            strokeWidth={4 * k}
                            paintOrder="stroke"
                          >
                            {s.name}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {!inside && (
                    <g className="pointer-events-none" textAnchor="middle">
                      <text x={c.cx} y={c.cy + c.ry + 36} fontSize={23 * k} className="fill-ink stroke-bg font-serif italic" strokeWidth={5 * k} paintOrder="stroke">
                        {c.name}
                      </text>
                      <text x={c.cx} y={c.cy + c.ry + 51} fontSize={9.5 * k} className="fill-mute stroke-bg font-mono uppercase tracking-widest" strokeWidth={4 * k} paintOrder="stroke">
                        {c.sub}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="mt-6 grid gap-x-10 gap-y-10 md:grid-cols-2">
          {constellations.map((c) => {
            const rows = c.stars.filter(matches);
            if (!rows.length) return null;
            return (
              <section key={c.id} aria-label={c.name}>
                <h3 className="border-b border-line/15 pb-2 font-serif text-2xl italic">
                  {c.name} <span className="font-mono text-[11px] not-italic text-mute">{rows.length}</span>
                </h3>
                <ul>
                  {rows.map((s) => (
                    <li key={s.id} className="border-b border-line/[0.06]">
                      <button onClick={() => setSelected(s)} className="group flex w-full gap-3 py-3 text-left">
                        <svg width="16" height="16" viewBox="-8 -8 16 16" className="mt-1 shrink-0" aria-hidden>
                          <Glyph kind={s.kind} r={5} />
                        </svg>
                        <span>
                          <span className="block font-serif text-lg leading-snug text-ink group-hover:text-accent">{s.name}</span>
                          <span className="block text-[13px] leading-relaxed text-mute">{s.line}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {selected && <StarPanel star={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
