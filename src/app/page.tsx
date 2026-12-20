"use client";
import { useState } from "react";

import ExperienceTimeline from "./component-library/ExperienceTimeline";
import Footer from "./component-library/Footer";
import Hero from "./component-library/Hero";
import ProjectsSection from "./component-library/ProjectsSection";
import Section from "./component-library/Section";
import SkillsSection from "./component-library/SkillsSection";
import { useTheme } from "./context/ThemeContext";
import { experiences } from "./data/experiences";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === "dusk";

  const navLinks = ["Skills", "Experience", "Projects"];

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-primary text-sm font-medium text-primary-content focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:px-5 focus:py-3"
      >
        Skip to content
      </a>
      <div className="sticky top-0 z-50 hidden md:flex w-full justify-center bg-base-100/90 px-4 py-3 backdrop-blur transition-colors">
        <div className="navbar w-auto rounded-full border border-base-300 bg-base-200 px-3 py-1">
          <div className="navbar-center">
            <ul className="menu menu-horizontal gap-1">
              {navLinks.map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase()}`}
                    className="rounded-xl text-sm font-medium"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="navbar-end ml-2">
            <label className="swap swap-rotate btn btn-ghost btn-circle btn-sm">
              <input
                type="checkbox"
                checked={isDark}
                onChange={toggleTheme}
                aria-label="Toggle theme"
              />
              <svg
                className="swap-on size-5 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M5.64 17l-.71.71a1 1 0 101.41 1.41l.71-.71A1 1 0 005.64 17zM5 12a1 1 0 00-1-1H3a1 1 0 100 2h1a1 1 0 001-1zm8-9a1 1 0 00-1 1v1a1 1 0 102 0V4a1 1 0 00-1-1zm7.66 2.34a1 1 0 00-1.41 0l-.71.71a1 1 0 101.41 1.41l.71-.71a1 1 0 000-1.41zM17 5.64a1 1 0 00.71-.29l.71-.71a1 1 0 10-1.41-1.41l-.71.71A1 1 0 0017 5.64zM12 6a6 6 0 100 12 6 6 0 000-12zm9 5h-1a1 1 0 100 2h1a1 1 0 100-2zm-3.36 6.36a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41zM12 18a1 1 0 00-1 1v1a1 1 0 102 0v-1a1 1 0 00-1-1z" />
              </svg>
              <svg
                className="swap-off size-5 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M21.64 13a1 1 0 00-1.05-.14 8.05 8.05 0 01-3.37.73 8.15 8.15 0 01-8.14-8.1 8.59 8.59 0 01.7-3.4 1 1 0 00-1.31-1.31 10.14 10.14 0 108.73 18.3 10.1 10.1 0 005.5-5.1 1 1 0 00-.06-.98z" />
              </svg>
            </label>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-50 md:hidden navbar bg-base-100 px-6 border-b border-base-300 transition-colors">
        <div className="navbar-start">
          <span className="font-display text-base font-semibold tracking-tight text-base-content">
            Erik Mauricio
          </span>
        </div>
        <div className="navbar-end gap-1">
          <label className="swap swap-rotate btn btn-ghost btn-circle size-11">
            <input
              type="checkbox"
              checked={isDark}
              onChange={toggleTheme}
              aria-label="Toggle theme"
            />
            <svg
              className="swap-on size-5 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M5.64 17l-.71.71a1 1 0 101.41 1.41l.71-.71A1 1 0 005.64 17zM5 12a1 1 0 00-1-1H3a1 1 0 100 2h1a1 1 0 001-1zm8-9a1 1 0 00-1 1v1a1 1 0 102 0V4a1 1 0 00-1-1zm7.66 2.34a1 1 0 00-1.41 0l-.71.71a1 1 0 101.41 1.41l.71-.71a1 1 0 000-1.41zM17 5.64a1 1 0 00.71-.29l.71-.71a1 1 0 10-1.41-1.41l-.71.71A1 1 0 0017 5.64zM12 6a6 6 0 100 12 6 6 0 000-12zm9 5h-1a1 1 0 100 2h1a1 1 0 100-2zm-3.36 6.36a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41zM12 18a1 1 0 00-1 1v1a1 1 0 102 0v-1a1 1 0 00-1-1z" />
            </svg>
            <svg
              className="swap-off size-5 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M21.64 13a1 1 0 00-1.05-.14 8.05 8.05 0 01-3.37.73 8.15 8.15 0 01-8.14-8.1 8.59 8.59 0 01.7-3.4 1 1 0 00-1.31-1.31 10.14 10.14 0 108.73 18.3 10.1 10.1 0 005.5-5.1 1 1 0 00-.06-.98z" />
            </svg>
          </label>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="btn btn-ghost btn-circle size-11"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <ul className="menu md:hidden sticky top-16 z-40 w-full border-b border-base-300 bg-base-100">
          {navLinks.map((label) => (
            <li key={label}>
              <a
                href={`#${label.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="min-h-16 text-base"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <main id="main" tabIndex={-1} className="w-full outline-none bg-base-100 font-sans transition-colors">
        <Hero />
        <SkillsSection />
        <Section id="experience" title="What I've done">
          <div className="mx-auto max-w-7xl">
            <ExperienceTimeline experiences={experiences} />
          </div>
        </Section>
        <ProjectsSection />
        <Footer />
      </main>
    </>
  );
}
