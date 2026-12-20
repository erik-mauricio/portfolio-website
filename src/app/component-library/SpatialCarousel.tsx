"use client";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import { Project } from "../data/projects";
import ProjectCard from "./ProjectCard";

const COPIES = 3; // render the list three times; we live in the middle copy
const MAX_TILT = 28; // degrees of rotateY at the edge of the viewport
const MAX_DEPTH = 70; // px pushed back at the edge
const DRAG_THRESHOLD = 6; // px before a mouse press counts as a drag
const GLIDE_MS = 450; // arrow / keyboard / drag-release glide

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SpatialCarousel({ projects }: { projects: Project[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const frameRef = useRef(0);
  const settleTimerRef = useRef<number | undefined>(undefined);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const suppressClickRef = useRef(false);
  // Our own glide animation. The browser's smooth scrolling kept dropping
  // requests on this strip, so arrows, keys and drag releases animate here.
  const glideRef = useRef<{ frame: number; target: number }>({ frame: 0, target: -1 });

  const items = Array.from({ length: COPIES }, (_, copy) =>
    projects.map((project, i) => ({ project, copy, key: `${copy}-${i}` })),
  ).flat();

  /** Width of one full copy of the list, in px. */
  const copyWidth = () => {
    const cards = cardsRef.current;
    const first = cards[0];
    const nextCopy = cards[projects.length];
    return first && nextCopy ? nextCopy.offsetLeft - first.offsetLeft : 0;
  };

  const centerOf = (card: HTMLElement) => card.offsetLeft + card.offsetWidth / 2;

  /** Index of the card closest to the middle of the strip. */
  const activeIndex = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return 0;
    const mid = scroller.scrollLeft + scroller.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const dist = Math.abs(centerOf(card) - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  };

  // Tilt and recede each card by its distance from the center: the cylinder look.
  const paint = useCallback(() => {
    frameRef.current = 0;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const half = scroller.clientWidth / 2 || 1;
    const mid = scroller.scrollLeft + half;
    const flat = prefersReducedMotion();
    const active = activeIndex();

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      card.toggleAttribute("data-active", i === active);
      // Transform an inner element: tilting the snap target itself would move
      // its snap point every frame and make the browser keep re-snapping.
      const face = card.firstElementChild as HTMLElement | null;
      if (!face) return;
      if (flat) {
        face.style.transform = "";
        face.style.opacity = "";
        return;
      }
      const d = Math.max(-1.4, Math.min(1.4, (centerOf(card) - mid) / half));
      const a = Math.min(Math.abs(d), 1);
      face.style.transform = `perspective(1100px) translateZ(${(-a * MAX_DEPTH).toFixed(1)}px) rotateY(${(-d * MAX_TILT).toFixed(2)}deg) scale(${(1 - a * 0.06).toFixed(3)})`;
      face.style.opacity = (1 - a * 0.35).toFixed(3);
    });
    // activeIndex reads refs only, so it is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const schedulePaint = useCallback(() => {
    if (!frameRef.current) frameRef.current = requestAnimationFrame(paint);
  }, [paint]);

  // Once the strip stops, jump back into the middle copy if we've drifted out of it.
  const recenterLoop = useCallback(() => {
    const scroller = scrollerRef.current;
    const first = cardsRef.current[0];
    if (!scroller || !first || dragRef.current.active || glideRef.current.frame) return;
    const width = copyWidth();
    if (!width) return;
    const pos = scroller.scrollLeft + scroller.clientWidth / 2 - first.offsetLeft;
    if (pos < width) scroller.scrollLeft += width;
    else if (pos >= width * 2) scroller.scrollLeft -= width;
    schedulePaint();
    // copyWidth reads refs only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schedulePaint]);

  const scrollToCard = useCallback(
    (index: number, smooth = true) => {
      const scroller = scrollerRef.current;
      const card = cardsRef.current[index];
      if (!scroller || !card) return;
      const glide = glideRef.current;
      cancelAnimationFrame(glide.frame);
      glide.frame = 0;

      const from = scroller.scrollLeft;
      const to = centerOf(card) - scroller.clientWidth / 2;
      if (!smooth || prefersReducedMotion() || Math.abs(to - from) < 1) {
        glide.target = -1;
        scroller.scrollLeft = to;
        return;
      }

      // Snapping would fight the per-frame updates, so pause it while gliding.
      scroller.style.scrollSnapType = "none";
      glide.target = index;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / GLIDE_MS);
        scroller.scrollLeft = from + (to - from) * easeOutCubic(t);
        if (t < 1) {
          glide.frame = requestAnimationFrame(tick);
          return;
        }
        glide.frame = 0;
        glide.target = -1;
        scroller.style.scrollSnapType = "";
        recenterLoop();
      };
      glide.frame = requestAnimationFrame(tick);
    },
    [recenterLoop],
  );

  // Mid-glide, step from where we're heading, not from where we are.
  const step = (dir: 1 | -1) => {
    const { target } = glideRef.current;
    scrollToCard((target >= 0 ? target : activeIndex()) + dir);
  };

  // Start on the first project of the middle copy.
  useLayoutEffect(() => {
    scrollToCard(projects.length, false);
    paint();
  }, [projects.length, scrollToCard, paint]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const hasScrollEnd = "onscrollend" in window;
    const glide = glideRef.current;

    const onScroll = () => {
      schedulePaint();
      if (!hasScrollEnd) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = window.setTimeout(recenterLoop, 150);
      }
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    if (hasScrollEnd) scroller.addEventListener("scrollend", recenterLoop);

    // Keep the same card centered when the window resizes.
    let lastActive = activeIndex();
    const observer = new ResizeObserver(() => {
      scrollToCard(lastActive, false);
      paint();
    });
    observer.observe(scroller);
    const trackActive = () => {
      lastActive = activeIndex();
    };
    scroller.addEventListener("scroll", trackActive, { passive: true });

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      scroller.removeEventListener("scroll", trackActive);
      if (hasScrollEnd) scroller.removeEventListener("scrollend", recenterLoop);
      observer.disconnect();
      window.clearTimeout(settleTimerRef.current);
      cancelAnimationFrame(glide.frame);
      glide.frame = 0;
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    };
    // activeIndex reads refs only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paint, schedulePaint, recenterLoop, scrollToCard]);

  // Mouse drag to scroll (touch and trackpads scroll natively).
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScroll: scroller.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const scroller = scrollerRef.current;
    if (!drag.active || !scroller) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      drag.moved = true;
      scroller.setPointerCapture(e.pointerId);
      scroller.style.scrollSnapType = "none";
      scroller.style.cursor = "grabbing";
    }
    scroller.scrollLeft = drag.startScroll - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const scroller = scrollerRef.current;
    if (!drag.active || !scroller) return;
    drag.active = false;
    if (!drag.moved) return;
    suppressClickRef.current = true;
    if (scroller.hasPointerCapture(e.pointerId)) scroller.releasePointerCapture(e.pointerId);
    scroller.style.cursor = "";
    const target = activeIndex();
    scroller.style.scrollSnapType = "";
    scrollToCard(target);
  };

  // A drag that ends over a link shouldn't open it.
  const onClickCapture = (e: React.MouseEvent) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects, use the left and right arrow keys to browse"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
        className="relative flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto py-10 outline-offset-4 select-none [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-scrollbar]:hidden"
      >
        {items.map(({ project, copy, key }, i) => {
          const clone = copy !== 1;
          return (
            <div
              key={key}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              aria-hidden={clone || undefined}
              inert={clone}
              className="flex w-[min(80vw,26rem)] shrink-0 snap-center [&[data-active]_.card]:border-primary/50"
            >
              <div className="flex w-full will-change-transform">
                <ProjectCard project={project} variant="spatial" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Soft edges so cards fade into the page */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-base-100 to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-base-100 to-transparent sm:w-24" />

      <div className="mt-2 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          className="btn btn-circle btn-outline btn-sm max-sm:[--size:2.75rem]"
          aria-label="Previous project"
        >
          <FiArrowLeft className="size-4 max-sm:size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          className="btn btn-circle btn-outline btn-sm max-sm:[--size:2.75rem]"
          aria-label="Next project"
        >
          <FiArrowRight className="size-4 max-sm:size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
