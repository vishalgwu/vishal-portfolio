import Archive from "@/components/Archive";
import Experience from "@/components/Experience";
import HeroCanvas from "@/components/HeroCanvas";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import Work from "@/components/Work";
import { asset } from "@/lib/assets";
import { profile, projects } from "@/lib/data";

const heroStats = [
  { value: "94%", label: "Coupa-to-ERP purchase-order auto-match" },
  { value: "−55%", label: "Reviewer prep time, 11 → 5 minutes" },
  { value: "9 days", label: "From controller workshops to working prototype" },
  { value: "61 → 68%", label: "Lead-scoring precision at Zoho, recall held at 72%" },
];

const path = [
  { year: "2021", role: "Data Analyst", org: "Cactus Communications", note: "SQL reconciliation and operational reporting" },
  { year: "2022", role: "ML Engineer", org: "Zoho", note: "Leakage-safe lead scoring behind CRM APIs" },
  { year: "2024", role: "M.S. Data Science", org: "George Washington University", note: "Agents, retrieval and LLM reliability research" },
  { year: "2026", role: "Forward Deployed Engineer", org: "Snowflake", note: "Customer-facing AI integration for finance" },
];

const approach = [
  {
    step: "Discover",
    title: "Workshops before code",
    body: "I start with the people who own the process. Six controller workshops turned 18 purchase-order exceptions into matching, approval and posting rules that could be tested.",
  },
  {
    step: "Prototype",
    title: "Something real, quickly",
    body: "A working prototype in nine days, measured on 80 paired invoice trials, so the conversation moves from opinions to evidence.",
  },
  {
    step: "Integrate",
    title: "Fit their systems",
    body: "FastAPI services reconcile POs, receipts and invoices over REST and emit idempotent, schema-validated ERP journal payloads. Retries never double-post.",
  },
  {
    step: "Govern",
    title: "Humans approve what matters",
    body: "Confidence thresholds, amount limits and vendor allowlists are deterministic code, not prompts. 22% of accruals go to a controller before anything posts.",
  },
  {
    step: "Harden",
    title: "Ship it and keep it running",
    body: "Docker, GitHub Actions and AWS EC2, with automated API tests and structured logs. Nine pilot integration failures traced and resolved.",
  },
];

const liveCount = projects.filter((p) => p.demo).length;

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <HeroCanvas />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_30%,rgba(125,196,255,0.10),transparent_70%)]" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
          </div>

          <div className="relative mx-auto flex min-h-[92vh] max-w-page flex-col justify-center px-6 pb-16 pt-32">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[12.5px] text-ink2 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                {profile.currentRole}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-8 max-w-4xl font-serif text-[44px] leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-[84px]">
                I turn messy enterprise workflows into AI systems <em className="text-accent">people can trust.</em>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-[16.5px] leading-relaxed text-ink2">
                I sit with finance and operations teams, learn how the work really happens, then ship FastAPI and LangGraph
                services with grounded retrieval, deterministic guardrails and a human approval step where it counts.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href="#work" className="rounded-md bg-ink px-5 py-2.5 text-[14px] font-medium text-bg transition-opacity hover:opacity-90">
                  See selected work
                </a>
                <a
                  href={asset("resume/")}
                  className="rounded-md border border-white/15 px-5 py-2.5 text-[14px] text-ink transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                >
                  Read résumé
                </a>
                <a href={`mailto:${profile.email}`} className="link-underline ml-2 text-[14px] text-ink2 hover:text-ink">
                  {profile.email}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-4">
                {heroStats.map((s) => (
                  <div key={s.label} className="bg-bg/85 px-5 py-5 backdrop-blur">
                    <dd className="text-2xl font-medium tracking-tight text-ink md:text-[28px]">{s.value}</dd>
                    <dt className="mt-1.5 text-[12.5px] leading-snug text-mute">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <Section
          id="about"
          index="01"
          label="About"
          title={
            <>
              Analyst, then ML engineer, now <em className="text-ink2">forward deployed.</em>
            </>
          }
        >
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <div className="space-y-5 text-[15.5px] leading-relaxed text-ink2">
                <p>
                  My career started in the data: reconciling editorial workflow records with SQL until the dashboards matched
                  reality. At Zoho I moved into machine learning, building lead-scoring models that refused to leak the future
                  into their features and shipping them behind CRM APIs.
                </p>
                <p>
                  Today at Snowflake I work directly with customer finance teams. The job is half engineering and half
                  translation: turning a controller&apos;s exceptions into rules, rules into services, and services into
                  something an auditor can follow.
                </p>
                <p>
                  Outside work I build in the open, with {projects.length} documented projects and {liveCount} live demos, most
                  of them about the same question: how do you make an AI system say <em>“I don&apos;t know”</em> instead of
                  guessing?
                </p>
              </div>
              <div className="mt-10 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset("vishal-small.jpg")}
                  alt="Vishal Fulsundar"
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover grayscale-[30%]"
                />
                <div className="text-[13px]">
                  <p className="text-ink">{profile.name}</p>
                  <p className="text-mute">{profile.location} · Open to conversations</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ol className="relative border-l border-white/[0.08]">
                {path.map((p, i) => (
                  <li key={p.year} className="relative pb-9 pl-8 last:pb-0">
                    <span
                      className={
                        i === path.length - 1
                          ? "absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_0_4px_rgba(125,196,255,0.15)]"
                          : "absolute -left-[4px] top-1.5 h-[7px] w-[7px] rounded-full border border-white/30 bg-bg"
                      }
                    />
                    <p className="font-mono text-[12px] text-mute">{p.year}</p>
                    <p className="mt-1 text-[16px] font-medium text-ink">
                      {p.role} <span className="font-normal text-ink2">· {p.org}</span>
                    </p>
                    <p className="mt-1 text-[13.5px] text-mute">{p.note}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>

        {/* Experience */}
        <Section
          id="experience"
          index="02"
          label="Experience"
          title="Measured outcomes, not responsibilities."
          lede="Numbers come with their denominators: holdout sets, paired trials and reconciliation reports, not estimates."
        >
          <Experience />
        </Section>

        {/* Work */}
        <Section
          id="work"
          index="03"
          label="Selected work"
          title={
            <>
              Systems that ground, gate, <em className="text-ink2">or abstain.</em>
            </>
          }
          lede="Independent builds that follow the same pattern as my client work: typed tools, evidence checks, deterministic policy and a human approval step, all covered by tests and deployed."
        >
          <Work />
        </Section>

        {/* Approach */}
        <Section
          id="approach"
          index="04"
          label="How I work"
          title="A forward-deployed engagement, end to end."
          lede="The same five steps took the Coupa-to-ERP accrual automation from first workshop to pilot."
        >
          <ol className="grid gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-2 lg:grid-cols-5">
            {approach.map((a, i) => (
              <li key={a.step} className="bg-bg p-6 transition-colors hover:bg-surface">
                <Reveal delay={i * 0.06}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {String(i + 1).padStart(2, "0")} {a.step}
                  </p>
                  <h3 className="mt-5 text-[17px] font-medium leading-snug text-ink">{a.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ink2">{a.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        {/* Capabilities */}
        <Section id="capabilities" index="05" label="Capabilities" title="Tools I reach for, and where I learned them.">
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map((g, i) => (
              <Reveal key={g.group} delay={(i % 3) * 0.05}>
                <h3 className="border-b border-white/[0.08] pb-3 text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                  {g.group}
                </h3>
                <p className="mt-4 text-[14px] leading-[1.9] text-ink2">{g.items.join(", ")}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-3">
            <Reveal>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Education</h3>
              <ul className="mt-5 space-y-5">
                {profile.education.map((e) => (
                  <li key={e.school}>
                    <p className="text-[14.5px] text-ink">{e.degree}</p>
                    <p className="mt-0.5 text-[13px] text-mute">
                      {e.school} · {e.dates.replace(/^.*– /, "")}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Research</h3>
              <ul className="mt-5 space-y-5">
                {profile.research.map((r) => (
                  <li key={r.title}>
                    <p className="text-[14.5px] text-ink">{r.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-mute">{r.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Certifications</h3>
              <ul className="mt-5 space-y-5">
                {profile.certifications.map((c) => (
                  <li key={c.name}>
                    <p className="text-[14.5px] text-ink">{c.name}</p>
                    <p className="mt-0.5 text-[13px] text-mute">
                      {c.issuer} · {c.date}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* Projects archive */}
        <Section
          id="projects"
          index="06"
          label="Archive"
          title="Everything else I've built."
          lede="Research, data analysis, teaching material and smaller services. Each links to its source or a live demo."
        >
          <Archive />
        </Section>

        {/* Contact */}
        <section id="contact" className="relative overflow-hidden border-t border-white/[0.06]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(125,196,255,0.10),transparent_70%)]" />
          <div className="relative mx-auto max-w-page px-6 py-28 md:py-40">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                <span className="text-accent">07</span> / Contact
              </p>
              <h2 className="mt-6 max-w-4xl font-serif text-[40px] leading-[1.05] tracking-tight text-ink md:text-[72px]">
                Have a workflow that should be automated, <em className="text-ink2">but can&apos;t afford to be wrong?</em>
              </h2>
              <div className="mt-12 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-md bg-ink px-5 py-3 text-[14px] font-medium text-bg transition-opacity hover:opacity-90"
                >
                  Email me
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-white/15 px-5 py-3 text-[14px] text-ink transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-white/15 px-5 py-3 text-[14px] text-ink transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                >
                  GitHub ↗
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-page flex-col justify-between gap-3 px-6 py-8 text-[12.5px] text-mute sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.location} · Built with Next.js, deployed on GitHub Pages</p>
        </div>
      </footer>
    </>
  );
}
