"use client";
import { useEffect, useRef, useState } from "react";
import { FaFileAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const EMAIL = "em882@cornell.edu";

const links = [
  { label: "GitHub", href: "https://github.com/erik-mauricio", icon: FaGithub, external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/erikmauricio/",
    icon: FaLinkedin,
    external: true,
  },
  { label: "Resume", href: "/images/Erik_Mauricio_Resume.pdf", icon: FaFileAlt, external: true },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Clipboard API blocked (permissions, older browsers): fall back to a
      // hidden textarea. If that fails too, the mailto link still works.
      const area = document.createElement("textarea");
      area.value = EMAIL;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      if (!ok) return;
    }
    setCopied(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <footer className="w-full bg-base-100 px-4 pb-10 pt-8 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-[1.75rem] bg-base-200 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="link link-hover font-mono text-base font-bold text-primary"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="btn btn-outline btn-xs rounded-full font-mono font-normal"
              aria-label={copied ? "Email copied" : "Copy email address"}
            >
              {copied ? "copied ✓" : "copy"}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
          <p className="font-mono text-sm text-base-content/70">
            open to winter / summer 2027 SWE internships
          </p>
        </div>

        <nav aria-label="Elsewhere" className="flex gap-3">
          {links.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="btn btn-circle btn-primary transition-transform hover:-translate-y-0.5"
            >
              <Icon className="size-5" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
