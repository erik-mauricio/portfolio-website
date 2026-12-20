"use client";
import { useEffect, useRef, useState } from "react";
import { FaHandPointer } from "react-icons/fa";

export type PapelFlag = {
  /** Shown on the back of the flag when flipped. */
  word: string;
  /** Read out and shown under the banner when the flag is flipped. */
  fact: string;
};

// Cycle the three theme blues so neighbouring flags differ.
const TONES = [
  { face: "fill-primary", text: "fill-primary-content" },
  { face: "fill-secondary", text: "fill-secondary-content" },
  { face: "fill-accent", text: "fill-accent-content" },
];

const MOBILE_FLAGS = 5;
/** The flag that demonstrates flipping and carries the tap hint (visible on phones too). */
const HINT_FLAG = 2;

const FLAG_PATH =
  "M0 0 H100 V112 L91.7 125 L83.3 112 L75 125 L66.7 112 L58.3 125 L50 112 L41.7 125 L33.3 112 L25 125 L16.7 112 L8.3 125 L0 112 Z";

/** Cut-outs for each flag: a small grid of circles and diamonds, varied per flag. */
function Cutouts({ seed }: { seed: number }) {
  const shapes = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cx = 25 + col * 25;
      const cy = 28 + row * 28;
      const diamond = (row + col + seed) % 2 === 0;
      shapes.push(
        diamond ? (
          <path
            key={`${row}-${col}`}
            d={`M${cx} ${cy - 7} L${cx + 7} ${cy} L${cx} ${cy + 7} L${cx - 7} ${cy} Z`}
          />
        ) : (
          <circle key={`${row}-${col}`} cx={cx} cy={cy} r={5} />
        ),
      );
    }
  }
  // A larger centre motif that changes from flag to flag.
  shapes.push(
    seed % 3 === 0 ? (
      <circle key="c" cx={50} cy={56} r={9} />
    ) : seed % 3 === 1 ? (
      <path key="c" d="M50 45 L58 56 L50 67 L42 56 Z" />
    ) : (
      <rect key="c" x={43} y={49} width={14} height={14} rx={2} transform="rotate(45 50 56)" />
    ),
  );
  return <>{shapes}</>;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PapelPicado({ flags }: { flags: PapelFlag[] }) {
  const swingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stateRef = useRef(flags.map(() => ({ angle: 0, velocity: 0 })));
  const lastPointerRef = useRef<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [found, setFound] = useState<Set<number>>(() => new Set());
  const touched = found.size > 0;

  // Spring each flag back to hanging straight, with a faint breeze.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const start = performance.now();
    // A little wave across the string on load, so the flags read as loose.
    const kicks = stateRef.current.map((s, i) =>
      window.setTimeout(() => {
        s.velocity += 1.2;
      }, 400 + i * 90),
    );
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      stateRef.current.forEach((s, i) => {
        const breeze = Math.sin(t * 0.8 + i * 0.9) * 0.4;
        s.velocity += (breeze - s.angle) * 0.05;
        s.velocity *= 0.88;
        s.angle += s.velocity;
        const el = swingRefs.current[i];
        if (el) el.style.transform = `rotate(${s.angle.toFixed(2)}deg)`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      kicks.forEach((k) => window.clearTimeout(k));
    };
  }, []);

  // Brushing the cursor across the banner nudges the flags it passes.
  const onPointerMove = (e: React.PointerEvent) => {
    if (prefersReducedMotion()) return;
    const last = lastPointerRef.current;
    lastPointerRef.current = e.clientX;
    if (last === null) return;
    const dx = e.clientX - last;
    swingRefs.current.forEach((el, i) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left - 10 &&
        e.clientX <= rect.right + 10 &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom + 10;
      if (inside) stateRef.current[i].velocity += Math.max(-1.5, Math.min(1.5, dx * 0.08));
    });
  };

  const toggle = (i: number) => {
    setOpenIndex((current) => (current === i ? null : i));
    setFound((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
    stateRef.current[i].velocity += 1;
  };

  return (
    <div className="w-full">
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          lastPointerRef.current = null;
        }}
        className="relative mx-auto w-full max-w-5xl px-4 sm:px-8"
      >
        {/* The string the flags hang from */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 40"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-10 w-full text-base-content/70"
        >
          <path
            d="M0 4 Q500 44 1000 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ul className="relative flex justify-between">
          {flags.map((flag, i) => {
            const tone = TONES[i % TONES.length];
            const open = openIndex === i;
            // Follow the string's sag: lowest in the middle. Phones show only
            // the first MOBILE_FLAGS flags, so they get their own curve.
            const sagAt = (index: number, count: number) =>
              4 + Math.sin((count > 1 ? index / (count - 1) : 0.5) * Math.PI) * 18;
            return (
              <li
                key={flag.word}
                className={`w-[15%] pt-(--sag-sm) sm:w-[9%] sm:pt-(--sag) ${i >= MOBILE_FLAGS ? "hidden sm:block" : ""}`}
                style={
                  {
                    "--sag": `${sagAt(i, flags.length)}px`,
                    "--sag-sm": `${sagAt(i, Math.min(MOBILE_FLAGS, flags.length))}px`,
                  } as React.CSSProperties
                }
              >
                <div
                  ref={(el) => {
                    swingRefs.current[i] = el;
                  }}
                  className="relative origin-top"
                >
                  {/* Tap hint: a bobbing pointer on one flag until the first flip */}
                  {i === HINT_FLAG && !touched && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-7 left-1/2 z-10 -translate-x-1/4 text-base-content motion-safe:animate-[papel-tap_1.4s_ease-in-out_infinite]"
                    >
                      <FaHandPointer className="size-6 drop-shadow" />
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-pressed={open}
                    aria-label={`Flip flag: ${flag.word}`}
                    className="group block w-full cursor-pointer outline-offset-4 transition-transform duration-200 [perspective:600px] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span
                      className={`relative block aspect-[100/125] w-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${
                        open
                          ? "[transform:rotateY(180deg)]"
                          : "group-hover:[transform:rotateY(32deg)] group-focus-visible:[transform:rotateY(32deg)]"
                      } ${
                        i === HINT_FLAG && !touched && !open
                          ? "motion-safe:animate-[papel-peek_3.2s_ease-in-out_1.6s_infinite]"
                          : ""
                      }`}
                    >
                      {/* Front: cut-paper pattern */}
                      <svg
                        viewBox="0 0 100 125"
                        aria-hidden="true"
                        className="absolute inset-0 size-full [backface-visibility:hidden]"
                      >
                        <defs>
                          <mask id={`papel-cut-${i}`}>
                            <path d={FLAG_PATH} fill="white" />
                            <g fill="black">
                              <Cutouts seed={i} />
                            </g>
                          </mask>
                        </defs>
                        <path d={FLAG_PATH} mask={`url(#papel-cut-${i})`} className={tone.face} />
                      </svg>
                      {/* Back: the word */}
                      <svg
                        viewBox="0 0 100 125"
                        aria-hidden="true"
                        className="absolute inset-0 size-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
                      >
                        <path d={FLAG_PATH} className={tone.face} />
                        <text
                          x="50"
                          y="64"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className={`${tone.text} font-display font-bold`}
                          fontSize={flag.word.length > 6 ? 15 : 19}
                        >
                          {flag.word}
                        </text>
                      </svg>
                    </span>
                  </button>
                  {found.has(i) && !open && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-3 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-base-content/50"
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8 flex flex-col items-center gap-2">
        <p
          aria-live="polite"
          className="min-h-6 text-center font-mono text-sm text-base-content/80"
        >
          {openIndex !== null
            ? flags[openIndex].fact
            : touched
              ? "flip another"
              : "tap a flag to flip it"}
        </p>
        {/* Discovery progress */}
        <div
          className="flex items-center gap-1.5"
          role="img"
          aria-label={`${found.size} of ${flags.length} flags flipped`}
        >
          {flags.map((flag, i) => (
            <span
              key={flag.word}
              className={`size-2 rounded-full transition-colors duration-300 ${
                i >= MOBILE_FLAGS ? "hidden sm:block" : ""
              } ${found.has(i) ? "bg-primary" : "bg-base-300"}`}
            />
          ))}
          <span className="ml-1 font-mono text-xs text-base-content/60">
            {found.size}/<span className="sm:hidden">{Math.min(MOBILE_FLAGS, flags.length)}</span>
            <span className="hidden sm:inline">{flags.length}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
