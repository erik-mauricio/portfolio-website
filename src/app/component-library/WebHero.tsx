"use client";
import Image from "next/image";
import { CSSProperties, useEffect, useState } from "react";

import { meItem, webItems } from "../data/aboutWeb";
import { profileLinks } from "../data/profile";
import WebSticker from "./WebSticker";

type Point = { x: number; y: number };

const PANEL_ID = "about-web-panel";
const HUB: Point = { x: meItem.x, y: meItem.y };
const TITLE = "ABOUT ME";

export default function WebHero() {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Esc closes the info panel.
  useEffect(() => {
    if (!activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeId]);

  // Clicking the open item again closes its note.
  const select = (id: string) =>
    setActiveId((current) => (current === id ? null : id));

  const close = () => {
    const id = activeId;
    setActiveId(null);
    if (id)
      document.querySelector<HTMLElement>(`[data-web-id="${id}"]`)?.focus();
  };

  // Info panel placement (md+): beside the active item, on the side facing the middle.
  const activeItem = webItems.find((i) => i.id === activeId);
  const anchor: Point = activeItem ? { x: activeItem.x, y: activeItem.y } : HUB;
  const onLeft = activeItem ? anchor.x < 50 : true;
  const gap = activeItem ? 10 : 14;
  const panelStyle = {
    "--pl": onLeft ? `${anchor.x + gap}%` : "auto",
    "--pr": onLeft ? "auto" : `${100 - anchor.x + gap}%`,
    "--pt": `${Math.min(Math.max(anchor.y, 22), 60)}%`,
  } as CSSProperties;

  return (
    <section
      id="about"
      className="w-full scroll-mt-20 bg-base-100 px-3 pb-16 pt-6 transition-colors sm:px-8 md:pt-8"
    >
      <div className="paper-texture relative mx-auto max-w-5xl rounded-[22px_16px_24px_14px/16px_24px_14px_22px] border-[3px] border-base-content/80 bg-base-200 px-3 pb-10 pt-8 text-base-content sm:px-10">
        {/* Title */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <Ticks className="w-8 sm:w-12" />
          <h1 className="relative">
            <span className="sr-only">About Erik Mauricio</span>
            <span
              aria-hidden="true"
              className="torn-paper flex items-center gap-1 bg-[#6B8A3A] px-4 py-2.5 sm:gap-1.5 sm:px-7 sm:py-3"
            >
              {TITLE.split("").map((ch, i) =>
                ch === " " ? (
                  <span key={i} className="w-2 sm:w-4" />
                ) : (
                  <span
                    key={i}
                    className="grid size-8 place-items-center rounded-full bg-[#F6EBDD] font-hand text-xl font-bold text-[#2B2118] shadow-sm sm:size-12 sm:text-3xl"
                    style={{ rotate: `${((i * 37) % 11) - 5}deg` }}
                  >
                    {ch}
                  </span>
                ),
              )}
            </span>
          </h1>
          <Ticks className="w-8 -scale-x-100 sm:w-12" />
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center font-mono text-sm leading-relaxed tracking-wide text-base-content/85 sm:text-base">
          hi! i&apos;m Erik, a Mexican student at Cornell who loves building
          things, solving problems, and expressing personality through design.
          here are a few things that make me me.
        </p>
        <svg
          viewBox="0 0 120 16"
          className="mx-auto mt-2 w-20 text-[#6B8A3A]"
          aria-hidden="true"
        >
          <path
            d="M4 10 Q14 2 24 9 T44 9 T64 9 T84 9 T104 9 L116 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        <p className="mt-1 text-center font-mono text-xs text-base-content/60">
          (click a sticker to learn more)
        </p>

        {/* Stickers */}
        <div className="relative mx-auto mt-2 w-full max-w-3xl">
          <div className="relative aspect-[5/4] w-full">
            {webItems.map((item) => (
              <WebSticker
                key={item.id}
                item={item}
                active={activeId === item.id}
                panelId={PANEL_ID}
                onSelect={select}
              />
            ))}

            {/* ME */}
            <button
              type="button"
              data-web-id={meItem.id}
              onClick={() => select(meItem.id)}
              aria-pressed={activeId === meItem.id}
              aria-controls={PANEL_ID}
              aria-label="Me: Erik"
              className="me-disc group absolute z-10 grid aspect-square w-[25%] -translate-1/2 cursor-pointer place-items-center rounded-[50%_47%_52%_48%/48%_52%_47%_51%] bg-[#B83A32] text-[#F6EBDD] outline-offset-4 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-base-content sm:w-[22%]"
              style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
            >
              <span className="pointer-events-none absolute inset-[5%] rounded-[inherit] border-2 border-dashed border-[#F6EBDD]/50" />
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 size-full"
                aria-hidden="true"
              >
                <g stroke="#F6EBDD" strokeWidth="3" strokeLinecap="round">
                  <line x1="38" y1="17" x2="41" y2="24" />
                  <line x1="50" y1="14" x2="50" y2="22" />
                  <line x1="62" y1="17" x2="59" y2="24" />
                  <line x1="38" y1="83" x2="41" y2="76" />
                  <line x1="50" y1="86" x2="50" y2="78" />
                  <line x1="62" y1="83" x2="59" y2="76" />
                </g>
              </svg>
              <span
                className="font-hand text-[clamp(1.9rem,9vw,5.5rem)] font-bold leading-none tracking-wide"
                aria-hidden="true"
              >
                ME
              </span>
            </button>

          </div>

          {/* Info note: beside the sticker on md+, under the stickers on mobile */}
          <div
            id={PANEL_ID}
            aria-live="polite"
            className="relative z-30 mt-3 md:absolute md:left-(--pl) md:right-(--pr) md:top-(--pt) md:mt-0 md:w-64 md:-translate-y-1/2"
            style={panelStyle}
          >
            {activeId && (
              <div className="card card-sm paper-texture rotate-[-1deg] border-2 border-base-content/70 bg-base-100 shadow-lg">
                <div className="card-body">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="card-title font-hand text-2xl font-bold">
                      {activeItem ? activeItem.label : "That's me!"}
                    </h2>
                    <button
                      type="button"
                      onClick={close}
                      className="btn btn-ghost btn-circle btn-sm -mr-2 -mt-1"
                      aria-label="Close note"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="font-mono text-sm leading-relaxed text-base-content/85">
                    {activeItem ? activeItem.blurb : meItem.blurb}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full bio */}
        <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left md:mt-10">
          <div className="avatar shrink-0">
            <div className="w-24 rotate-[-3deg] rounded-xl border-4 border-[#F6EBDD] shadow-md sm:w-28">
              <Image
                src="/images/headshot.jpg"
                alt="Erik Mauricio"
                width={224}
                height={224}
                preload
              />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-base leading-relaxed text-base-content/80">
              I&apos;m a Computer Science junior at Cornell University minoring
              in Information Science with a concentration in Interactive
              Technologies. I like working in the intersection of AI, NLP, and
              full-stack engineering by building backend systems, retrieval
              pipelines, and LLM-integrated products. Outside of engineering, I
              serve as Corporate Chair for my SHPE chapter, go to the gym, watch
              FC Barcelona, and listen to Drake. Currently, I&apos;m seeking a
              Winter/Summer 2027 internship in software engineering.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-start">
              {profileLinks.map(
                ({ label, accessibleLabel, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={accessibleLabel}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="link link-hover flex items-center gap-1.5 text-sm text-base-content/70"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ticks({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g stroke="#B83A32" strokeWidth="4" strokeLinecap="round">
        <line x1="10" y1="6" x2="22" y2="14" />
        <line x1="4" y1="21" x2="20" y2="21" />
        <line x1="10" y1="35" x2="22" y2="28" />
      </g>
    </svg>
  );
}
