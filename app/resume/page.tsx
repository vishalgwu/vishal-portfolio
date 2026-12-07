import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import { profile, projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume | Vishal Fulsundar",
};

const flagship = ["resident-os", "hr-agentic-rag-copilot", "roastcast", "fabricops", "story-steer-studio", "storyflow", "kv-cache-benchmarks"];

function H({ children }: { children: string }) {
  return <h2 className="mb-1.5 mt-5 border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-widest text-slate-600">{children}</h2>;
}

export default function ResumePage() {
  const picks = flagship
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="mx-auto max-w-3xl bg-white px-6 py-10 text-[12.5px] leading-relaxed text-slate-800 sm:my-8 sm:rounded-xl sm:px-10 sm:shadow-2xl print:my-0 print:max-w-none print:p-0 print:shadow-none">
      <div className="no-print mb-6 flex items-center justify-between">
        <a href="../" className="text-sm font-medium text-slate-500 hover:text-slate-900">
          ← Back to portfolio
        </a>
        <PrintButton />
      </div>

      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{profile.name}</h1>
        <p className="text-sm font-medium text-slate-600">{profile.currentRole}</p>
        <p className="mt-1 text-xs text-slate-600">
          {profile.email} · {profile.location} · {profile.linkedin.replace("https://www.", "")} · {profile.github.replace("https://", "")}
        </p>
      </header>

      <H>Summary</H>
      <p>{profile.summary}</p>

      <H>Technical Skills</H>
      {profile.skills.map((g) => (
        <p key={g.group} className="mb-0.5">
          <strong>{g.group}:</strong> {g.items.join(", ")}
        </p>
      ))}

      <H>Professional Experience</H>
      {profile.experience.map((e) => (
        <section key={e.org} className="mb-3 break-inside-avoid">
          <p className="flex justify-between gap-4">
            <span>
              <strong>{e.role}</strong>, <em>{e.org}</em>
            </span>
            <span className="shrink-0 text-slate-600">
              {e.dates} | {e.place}
            </span>
          </p>
          <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
            {e.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}

      <H>Education</H>
      {profile.education.map((e) => (
        <p key={e.school} className="flex justify-between gap-4">
          <span>
            <strong>{e.degree}</strong>, <em>{e.school}</em>
          </span>
          <span className="shrink-0 text-slate-600">
            {e.dates} | {e.place}
          </span>
        </p>
      ))}

      <H>Selected Projects</H>
      {picks.map((p) => (
        <div key={p.slug} className="mb-2 break-inside-avoid">
          <p>
            <strong>{p.title}</strong> <span className="text-slate-500">({p.repo.replace("https://", "")})</span>
            {p.demo && <span className="text-slate-500"> · live: {p.demo.replace("https://", "")}</span>}
          </p>
          <p className="text-slate-700">
            {p.tagline}. {p.metrics.slice(0, 3).map((m) => `${m.label}: ${m.value}`).join("; ")}.
          </p>
        </div>
      ))}

      <H>Research</H>
      {profile.research.map((r) => (
        <p key={r.title} className="mb-1">
          <strong>{r.title}.</strong> {r.detail}
        </p>
      ))}
    </main>
  );
}
