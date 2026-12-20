"use client";
import { useEffect, useRef } from "react";

import { Experience } from "../data/experiences";
import Reveal from "./Reveal";

/** Turn "**Next.js**" markers into bold, skill-colored text. */
function Description({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-bold text-skill">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function ExperienceTimeline({
  experiences,
}: {
  experiences: Experience[];
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<(HTMLSpanElement | null)[]>([]);

  // Fill the rail down to the point 60% of the way down the screen, and light
  // each dot the fill has reached.
  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const reach = window.innerHeight * 0.6 - rect.top;
      const height = Math.max(0, Math.min(rect.height, reach));
      fill.style.height = `${height}px`;
      dotsRef.current.forEach((dot) => {
        if (!dot) return;
        const dotMiddle = dot.getBoundingClientRect().top + 7 - rect.top;
        dot.toggleAttribute("data-lit", dotMiddle <= height);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="relative">
      {/* Rail and its scroll-linked fill */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-[7px] top-2 w-[3px] rounded-full bg-base-300"
      />
      <div
        ref={fillRef}
        aria-hidden="true"
        className="absolute left-[7px] top-2 h-0 w-[3px] rounded-full bg-primary"
      />

      <ol ref={listRef} className="relative">
        {experiences.map((exp, i) => (
          <li key={`${exp.company}-${exp.title}`}>
            <Reveal delay={Math.min(i, 3) * 75} className="relative pb-8 pl-10">
              {/* Dot: filled for current roles, a ring for past ones */}
              {exp.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0.5 top-[7px] size-3.5 rotate-45 rounded-[2px] bg-primary opacity-0 motion-safe:group-data-revealed/reveal:animate-[timeline-pulse_1.4s_ease-out_350ms_2_both]"
                />
              )}
              <span
                ref={(el) => {
                  dotsRef.current[i] = el;
                }}
                aria-hidden="true"
                className={`absolute left-0.5 top-[7px] size-3.5 border-2 transition-colors duration-200 ${
                  exp.isActive
                    ? "rotate-45 rounded-[2px] border-primary bg-primary"
                    : "rounded-full border-base-300 bg-base-100 data-lit:border-primary"
                }`}
              />

              <div className="flex flex-col items-start gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <h3 className="font-display text-lg font-bold text-base-content">
                  {exp.title}{" "}
                  <span className="font-semibold text-primary">@ {exp.company}</span>
                </h3>
                <span
                  className={`shrink-0 font-mono text-sm ${
                    exp.isActive ? "text-primary" : "text-base-content/70"
                  }`}
                >
                  {exp.date}
                  {exp.isActive && <span className="sr-only"> (current role)</span>}
                </span>
              </div>

              <p className="mt-1 text-xs uppercase tracking-widest text-base-content/70">
                {exp.subtitle}
              </p>

              <p className="mt-3 max-w-3xl text-base leading-relaxed text-base-content/80">
                <Description text={exp.description} />
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
