import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** A page section: numbered label, serif heading, optional lede, then content. */
export default function Section({
  id,
  index,
  label,
  title,
  lede,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-page px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            <span className="text-accent">{index}</span> / {label}
          </p>
          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-ink md:text-[54px]">{title}</h2>
          {lede && <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-ink2">{lede}</p>}
        </Reveal>
        <div className="mt-14 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
