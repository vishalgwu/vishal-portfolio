import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";
import Reveal from "./Reveal";

/** Case studies chosen to show the forward-deployed pattern: grounded, gated, tested, shipped. */
const picks: { slug: string; context: string }[] = [
  { slug: "resident-os", context: "Multi-tenant product, deployed" },
  { slug: "hr-agentic-rag-copilot", context: "Internal enterprise copilot, deployed" },
  { slug: "fabricops", context: "Infrastructure operations, deployed" },
  { slug: "guardmem", context: "Agent platform governance" },
];

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-5 text-[13px]">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer" className="link-underline text-ink">
          Live demo ↗
        </a>
      )}
      <a href={p.repo} target="_blank" rel="noreferrer" className="link-underline text-ink2 hover:text-ink">
        Source ↗
      </a>
    </div>
  );
}

export default function Work() {
  const items = picks
    .map((x) => ({ ...x, p: projects.find((p) => p.slug === x.slug) }))
    .filter((x): x is typeof x & { p: Project } => Boolean(x.p));

  return (
    <div className="space-y-24 md:space-y-32">
      {items.map(({ p, context }, i) => (
        <Reveal key={p.slug}>
          <article className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                {String(i + 1).padStart(2, "0")} · {context}
              </p>
              <h3 className="mt-4 text-[28px] font-medium leading-tight tracking-tight text-ink">{p.title}</h3>
              <p className="mt-3 font-serif text-xl italic leading-snug text-ink2">{p.tagline}</p>

              <div className="mt-8">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">Engineering decisions</p>
                <ul className="mt-3 space-y-3">
                  {p.challenges.slice(0, 3).map((c) => (
                    <li key={c} className="relative pl-5 text-[14.5px] leading-relaxed text-ink2">
                      <span className="absolute left-0 top-[11px] h-px w-2.5 bg-accent/70" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
                {p.metrics.slice(0, 4).map((m) => (
                  <div key={m.label} className="border-l border-white/10 pl-4">
                    <dd className="text-lg font-medium tracking-tight text-ink">{m.value}</dd>
                    <dt className="mt-0.5 text-[12px] text-mute">{m.label}</dt>
                  </div>
                ))}
              </dl>

              <p className="mt-8 font-mono text-[12px] leading-relaxed text-mute">{p.stack.slice(0, 8).join("  ·  ")}</p>
              <div className="mt-6">
                <Links p={p} />
              </div>
            </div>

            <figure className="self-start overflow-hidden rounded-xl border border-white/[0.08] bg-surface">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
                <span className="font-mono text-[11px] text-mute">architecture</span>
                <span className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                </span>
              </div>
              <pre className="overflow-x-auto px-5 py-5 font-mono text-[11.5px] leading-[1.65] text-ink2">{p.architecture}</pre>
              <figcaption className="border-t border-white/[0.06] px-5 py-3 text-[12px] text-mute">{p.status}</figcaption>
            </figure>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
