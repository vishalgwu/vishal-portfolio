"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { profile } from "@/lib/data";
import type { TabId } from "@/lib/types";

const tints = ["bg-lime", "bg-sky", "bg-pink", "bg-sun"];

/** "Currently" card: the live role from the resume, with its four headline numbers. */
export default function NowStrip({ onTab }: { onTab: (t: TabId) => void }) {
  const now = profile.experience[0];
  return (
    <section
      aria-label="Current role"
      className="relative overflow-hidden rounded-3xl border border-line/10 bg-surface p-5 sm:p-7"
    >
      <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky/40 blur-3xl" />
      <div aria-hidden className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-lime/40 blur-3xl" />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="flex items-center gap-2">
            <span className="sticker rotate-[-3deg] bg-lime">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-black" />
              </span>
              Now
            </span>
            <span className="font-hand text-2xl text-brand">what I do all day</span>
          </p>
          <h2 className="mt-2 flex items-center gap-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            <Briefcase className="h-6 w-6 shrink-0 text-brand sm:h-8 sm:w-8" />
            {now.role} <span className="text-ink2">@</span> {now.org}
          </h2>
          <p className="mt-1 text-sm text-ink2">
            {now.dates} · {now.place}
          </p>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90">{profile.summary}</p>
        </div>
        <button
          onClick={() => onTab("about")}
          className="pop-btn inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-sm"
        >
          Full experience <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <dl className="relative mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {now.highlights.map((h, i) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 24, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 220, damping: 18 }}
            whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
            className={`rounded-2xl border-2 border-black p-4 text-black shadow-[4px_4px_0_#000] ${tints[i % tints.length]}`}
          >
            <dd className="font-display text-3xl font-extrabold leading-none tracking-tight sm:text-4xl">{h.value}</dd>
            <dt className="mt-1.5 font-mono text-[11px] font-semibold uppercase leading-snug tracking-wide text-black/70">{h.label}</dt>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
