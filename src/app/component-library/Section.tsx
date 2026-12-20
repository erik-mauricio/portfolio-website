import { ReactNode } from "react";

import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  /** Controls shown on the heading row, right-aligned (e.g. a view switch). */
  actions?: ReactNode;
  className?: string;
};

/** The shared shell every content section uses: same spacing, width and heading. */
export default function Section({ id, title, children, actions, className = "" }: SectionProps) {
  return (
    <section id={id} className={`w-full scroll-mt-20 px-6 py-10 sm:px-8 lg:px-12 ${className}`}>
      <Reveal className="mx-auto mb-6 flex max-w-7xl flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl font-bold text-base-content">{title}</h2>
        {actions}
      </Reveal>
      {children}
    </section>
  );
}
