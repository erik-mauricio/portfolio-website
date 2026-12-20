import Image from "next/image";
import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedin } from "react-icons/fa";

import PapelPicado, { PapelFlag } from "./PapelPicado";

const flags: PapelFlag[] = [
  {
    word: "Cornell",
    fact: "Junior @ Cornell studying Computer Science with a minor in Information Science",
  },
  {
    word: "México",
    fact: "My ethnicity is Mexican, and I'm originally some SoCal",
  },
  { word: "Barça", fact: "Barcelona is my favorite team" },
  { word: "SHPE", fact: "Love SHPE!! I'm the Corporate Chair for my chapter" },
  {
    word: "Drake",
    fact: "Drake has been my #1 artist on my wrapped for the past 5 years",
  },
];

const links = [
  {
    label: "GitHub",
    href: "https://github.com/erik-mauricio",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/erikmauricio/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "Resume",
    href: "/images/Erik_Mauricio_Resume.pdf",
    icon: FaFileAlt,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:em882@cornell.edu",
    icon: FaEnvelope,
    external: false,
  },
];

export default function Hero() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-20 bg-base-100 px-6 pb-10 pt-24 sm:px-8 sm:pt-28 lg:px-12"
    >
      <PapelPicado flags={flags} />

      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div className="flex flex-col items-start gap-5">
          <h1 className="font-display text-5xl font-bold text-base-content sm:text-6xl">
            Erik Mauricio
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-base-content/80">
            Hi! I&apos;m a junior at Cornell studying Computer Science. I like
            Applied AI, NLP, and Full-Stack Development. Currently seeking a
            Winter/Summer 2027 software engineering internship.
          </p>
          <div className="flex flex-wrap gap-2">
            {links.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="btn btn-outline btn-sm max-sm:[--size:2.75rem] max-sm:[--fontsize:0.875rem] rounded-full max-sm:px-4"
              >
                <Icon className="size-4 max-sm:size-5" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative order-first size-40 shrink-0 overflow-hidden rounded-box border border-base-300 bg-base-200 sm:order-none sm:size-60 lg:size-72 xl:size-80">
          <Image
            src="/images/headshot.jpg"
            alt="Erik Mauricio"
            fill
            priority
            sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 18rem, (min-width: 640px) 15rem, 10rem"
            className="origin-[49%_58%] scale-[1.7] object-cover object-[50%_62%]"
          />
        </div>
      </div>
    </section>
  );
}
