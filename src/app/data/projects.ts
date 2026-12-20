export type Project = {
  title: string;
  description: string;
  date: string;
  techStack: string[];
  github: string;
  /** Empty string when there's no live site. */
  live: string;
  imageURI: string;
};

export const projects: Project[] = [
  {
    title: "Sports Discovery Engine",
    description:
      "Full-stack sports discovery engine that interprets natural-language queries through a hybrid BM25/SVD/RAG pipeline, beating the strongest lexical baseline by 24.6% higher NDCG@10.",
    date: "Feb. 2025 – Present",
    techStack: [
      "Next.js",
      "TypeScript",
      "Python",
      "PyTest",
      "BM25",
      "SVD/LSA",
      "RAG",
    ],
    github: "https://github.com/moonlightplague/4300-Sports-Team-Finder",
    live: "https://sports-team-finder.4300showcase.infosci.cornell.edu/",
    imageURI: "/images/sportsteamfinder.png",
  },
  {
    title: "LeetCode Agent",
    description:
      "CLI tool powered by the Claude API that logs LeetCode attempts, identifies weak topics, and recommends what to practice next.",
    date: "June 2025 – Aug. 2025",
    techStack: ["Python", "Claude API"],
    github: "https://github.com/erik-mauricio/leetcode-agent",
    live: "",
    imageURI: "/images/leetcode-agent.png",
  },
  {
    title: "Rethink Food",
    description:
      "Full-stack interactive map platform visualizing NYC meal supply chains across 204 partner organizations, serving 30,000 meals weekly across all five boroughs.",
    date: "June 2025 – Aug. 2025",
    techStack: [
      "Next.js",
      "PostgreSQL",
      "SupaBase",
      "Tailwind CSS",
      "Mapbox GL",
    ],
    github: "https://github.com/cornellh4i/Rethink-Food",
    live: "https://www.rethinkfood.org/",
    imageURI: "/images/rethink.png",
  },
  {
    title: "Tiempos Perfectos",
    description:
      "Full-stack adaptive English-learning app that models learner mastery with Bayesian Knowledge Tracing and adapts real-time AI speaking practice via FastAPI WebSockets.",
    date: "June 2025 – Aug. 2025",
    techStack: [
      "React",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
    ],
    github: "https://github.com/erik-mauricio/tiempos-perfectos",
    live: "",
    imageURI: "/images/tiemposperfectos.png",
  },
  {
    title: "Pelvic Health Association",
    description:
      "Centralized web platform serving as PPAC's digital hub for pelvic pain resources, provider directories, educational content, and community events at Cornell.",
    date: "June 2025 – Aug. 2025",
    techStack: ["React", "MongoDB", "Express.js", "Node.js", "SCSS"],
    github: "https://github.com/cornellh4i/PPAC",
    live: "",
    imageURI: "/images/ppac.png",
  },
];
