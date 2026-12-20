"use client";
import { useSyncExternalStore } from "react";

import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SpatialCarousel from "./SpatialCarousel";

type View = "spatial" | "grid";
const VIEW_KEY = "projects-view";
const VIEW_EVENT = "projects-view-change";
const VIEWS: View[] = ["spatial", "grid"];

const getView = (): View =>
  typeof window !== "undefined" && window.localStorage.getItem(VIEW_KEY) === "grid"
    ? "grid"
    : "spatial";

const subscribe = (callback: () => void) => {
  const onStorage = (e: StorageEvent) => {
    if (e.key === VIEW_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(VIEW_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(VIEW_EVENT, callback);
  };
};

const setView = (view: View) => {
  window.localStorage.setItem(VIEW_KEY, view);
  window.dispatchEvent(new Event(VIEW_EVENT));
};

export default function ProjectsSection() {
  const view = useSyncExternalStore<View>(subscribe, getView, () => "spatial");

  return (
    <section id="projects" className="w-full overflow-x-clip px-8 py-16">
      <div className="mx-auto flex max-w-4xl flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl font-bold text-base-content">
          What I&apos;ve Built
        </h2>
        <div role="tablist" aria-label="Project layout" className="tabs tabs-box tabs-sm">
          {VIEWS.map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              aria-controls="projects-view"
              onClick={() => setView(v)}
              className={`tab font-mono lowercase ${view === v ? "tab-active" : ""}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div
        id="projects-view"
        role="tabpanel"
        key={view}
        className="mt-4 motion-safe:animate-[projects-fade_250ms_ease-out]"
      >
        {view === "spatial" ? (
          <div className="-mx-8">
            <SpatialCarousel projects={projects} />
          </div>
        ) : (
          <div className="mx-auto flex max-w-4xl flex-wrap gap-4">
            {projects.map((project, i) => (
              <Reveal
                key={project.title}
                delay={(i % 2) * 100}
                className="flex w-full lg:w-[calc(50%-0.5rem)]"
              >
                <ProjectCard project={project} variant="grid" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
