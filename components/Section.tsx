import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** One framed plate of the atlas: centred title block, a rule, then content. */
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
    <section id={id} className="plate mt-8 sm:mt-12">
      <Reveal className="border-b border-line/15 px-6 py-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
          Plate <span className="text-accent">{index}</span> · {label}
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-[1.08] md:text-5xl">{title}</h2>
        {lede && <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-ink2">{lede}</p>}
      </Reveal>
      <div className="px-5 py-10 sm:px-10 sm:py-14">{children}</div>
    </section>
  );
}
