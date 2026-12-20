import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedin } from "react-icons/fa";

import PapelPicado, { PapelFlag } from "./PapelPicado";

const flags: PapelFlag[] = [
  { word: "hola", fact: "hola! I'm Erik" },
  { word: "Cornell", fact: "CS junior at Cornell, minoring in Information Science" },
  { word: "México", fact: "Mexican roots, Ithaca winters" },
  { word: "Barça", fact: "Visca el Barça, every match" },
  { word: "RAG", fact: "I build retrieval pipelines and search systems" },
  { word: "SHPE", fact: "Corporate Chair for my SHPE chapter" },
  { word: "Drake", fact: "Drake on repeat" },
  { word: "gym", fact: "You'll find me at the gym" },
];

const links = [
  { label: "GitHub", href: "https://github.com/erik-mauricio", icon: FaGithub, external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/erikmauricio/",
    icon: FaLinkedin,
    external: true,
  },
  { label: "Resume", href: "/images/Erik_Mauricio_Resume.pdf", icon: FaFileAlt, external: true },
  { label: "Email", href: "mailto:em882@cornell.edu", icon: FaEnvelope, external: false },
];

export default function Hero() {
  return (
    <section id="about" className="w-full scroll-mt-20 bg-base-100 px-4 pb-16 pt-24 sm:px-8 sm:pt-28">
      <PapelPicado flags={flags} />

      <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-5 text-center">
        <h1 className="font-display text-5xl font-bold text-base-content sm:text-6xl">
          Erik Mauricio
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-base-content/80">
          Hi! I'm a junior at Cornell studying Computer Science. I like Applied AI, NLP, and Full-Stack 
          Development. Currently seeking a Winter/Summer 2027 software
          engineering internship.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {links.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="btn btn-outline btn-sm rounded-full"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
