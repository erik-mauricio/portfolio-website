"use client";
import { useSyncExternalStore } from "react";

import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import Section from "./Section";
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
    <Section
      id="projects"
      title="What I've built"
      className="overflow-x-clip"
      actions={
        <div role="tablist" aria-label="Project layout" className="tabs tabs-box tabs-sm">
          {VIEWS.map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              aria-controls="projects-view"
              onClick={() => setView(v)}
              className={`tab font-mono max-sm:h-11 lowercase ${view === v ? "tab-active" : ""}`}
            >
              {v}
            </button>
          ))}
        </div>
      }
    >
      <div
        id="projects-view"
        role="tabpanel"
        key={view}
        className="motion-safe:animate-[projects-fade_250ms_ease-out]"
      >
        {view === "spatial" ? (
          <div className="-mx-6 sm:-mx-8 lg:-mx-12">
            <SpatialCarousel projects={projects} />
          </div>
        ) : (
          <div className="mx-auto flex max-w-7xl flex-wrap gap-4">
            {projects.map((project, i) => (
              <Reveal
                key={project.title}
                delay={(i % 2) * 100}
                className="flex w-full lg:w-[calc(50%-0.5rem)] xl:w-[calc((100%-2rem)/3)]"
              >
                <ProjectCard project={project} variant="grid" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
