import Atlas from "@/components/Atlas";
import Experience from "@/components/Experience";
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
      <main id="top" className="mx-auto max-w-page px-3 pt-20 sm:px-6">
        {/* Title plate and star chart */}
        <div className="plate">
          <header className="border-b border-line/15 px-6 py-10 text-center sm:py-14">
            <h1 className="font-serif text-5xl italic leading-none sm:text-7xl">{profile.name}</h1>
            <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.26em] text-ink2">{profile.currentRole}</p>
          </header>

          <div className="grid gap-8 border-b border-line/15 px-6 py-8 sm:px-10 lg:grid-cols-[1.6fr_1fr]">
            <p className="font-serif text-[21px] leading-[1.55] text-ink2">
              I&apos;m a{" "}
              <a href="#experience" className="atlas-link">
                Forward Deployed Engineer at Snowflake
              </a>
              . I turn messy enterprise workflows into AI systems people can trust, like{" "}
              <a href="#approach" className="atlas-link">
                Coupa-to-ERP accrual automation
              </a>{" "}
              with a human approval step. This site maps that work as a star chart: the day job, {projects.length} projects
              and {liveCount} live demos, including{" "}
              <a href="https://tento-resident-os.vercel.app/" target="_blank" rel="noreferrer" className="atlas-link">
                Tento Resident OS
              </a>{" "}
              and{" "}
              <a href="https://fabric-ops-ai-infrastructure-missio.vercel.app/" target="_blank" rel="noreferrer" className="atlas-link">
                FabricOps
              </a>
              .
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-center border-l border-accent/40 pl-6">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <dd className="font-serif text-3xl">{s.value}</dd>
                  <dt className="mt-1 text-[12px] leading-snug text-mute">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <Atlas />
        </div>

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
              <ol className="relative border-l border-line/[0.08]">
                {path.map((p, i) => (
                  <li key={p.year} className="relative pb-9 pl-8 last:pb-0">
                    <span
                      className={
                        i === path.length - 1
                          ? "absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_0_4px_rgba(125,196,255,0.15)]"
                          : "absolute -left-[4px] top-1.5 h-[7px] w-[7px] rounded-full border border-line/30 bg-bg"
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
          <ol className="grid gap-px overflow-hidden rounded-xl border border-line/[0.07] bg-line/[0.07] md:grid-cols-2 lg:grid-cols-5">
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
                <h3 className="border-b border-line/[0.08] pb-3 text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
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

        {/* Contact */}
        <Section
          id="contact"
          index="06"
          label="Contact"
          title={
            <>
              Have a workflow that should be automated, <em className="text-ink2">but can&apos;t afford to be wrong?</em>
            </>
          }
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="pill pill-solid">
              Email me
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="pill">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="pill">
              GitHub ↗
            </a>
            <a href={asset("resume/")} className="pill">
              Résumé →
            </a>
          </div>
          <p className="mt-6 text-center font-mono text-[12px] text-mute">{profile.email}</p>
        </Section>
      </main>

      <footer className="px-6 py-10 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </>
  );
}
