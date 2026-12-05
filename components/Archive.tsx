"use client";

import { useMemo, useState } from "react";
import { categories, projects } from "@/lib/data";
import type { CategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";

const featuredSlugs = new Set(["resident-os", "hr-agentic-rag-copilot", "fabricops", "guardmem"]);
const filters: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "agentic", label: "Agents & RAG" },
  { id: "microservices", label: "Services & MLOps" },
  { id: "deeplearning", label: "ML research" },
  { id: "bigdata", label: "Data analysis" },
];

export default function Archive() {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [expanded, setExpanded] = useState(false);

  const rows = useMemo(
    () =>
      projects
        .filter((p) => !featuredSlugs.has(p.slug))
        .filter((p) => filter === "all" || p.categories.includes(filter))
        .sort((a, b) => b.updated.localeCompare(a.updated)),
    [filter],
  );
  const shown = expanded ? rows : rows.slice(0, 12);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[12.5px] transition-colors",
              filter === f.id ? "border-white/25 bg-white/[0.06] text-ink" : "border-white/[0.08] text-mute hover:text-ink2",
            )}
            title={categories.find((c) => c.id === f.id)?.blurb}
          >
            {f.label}
          </button>
        ))}
      </div>

      <table className="mt-8 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            <th className="py-3 pr-4 font-normal">Year</th>
            <th className="py-3 pr-4 font-normal">Project</th>
            <th className="hidden py-3 pr-4 font-normal lg:table-cell">Built with</th>
            <th className="py-3 text-right font-normal">Link</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((p) => (
            <tr key={p.slug} className="group border-b border-white/[0.05] align-top transition-colors hover:bg-white/[0.02]">
              <td className="py-4 pr-4 font-mono text-[12px] text-mute">{p.updated.slice(0, 4)}</td>
              <td className="py-4 pr-4">
                <p className="text-[14.5px] font-medium text-ink">{p.title}</p>
                <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-mute">{p.tagline}</p>
              </td>
              <td className="hidden py-4 pr-4 font-mono text-[12px] leading-relaxed text-mute lg:table-cell">
                {p.stack.slice(0, 4).join(" · ")}
              </td>
              <td className="whitespace-nowrap py-4 text-right text-[13px]">
                {p.demo ? (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="link-underline text-ink">
                    Live ↗
                  </a>
                ) : (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="link-underline text-ink2 hover:text-ink">
                    Code ↗
                  </a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {rows.length > 12 && (
        <button onClick={() => setExpanded((x) => !x)} className="mt-8 text-[13px] text-ink2 transition-colors hover:text-ink">
          {expanded ? "Show fewer" : `Show all ${rows.length} projects`}
        </button>
      )}
    </div>
  );
}
