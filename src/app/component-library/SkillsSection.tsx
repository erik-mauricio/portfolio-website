import Chip from "./Chip";
import Reveal from "./Reveal";
import Section from "./Section";

const groups = [
  {
    label: "Programming languages",
    items: ["Python", "Java", "TypeScript", "JavaScript", "PostgreSQL", "MSSQL", "MongoDB", "HTML/CSS"],
  },
  {
    label: "Frameworks and libraries",
    items: ["React", "Next.js", "Node.js", "Express.js", "Flask", "PyTest", "Tailwind CSS"],
  },
  {
    label: "Tools and AI",
    items: ["Git", "Docker", "AWS", "REST APIs", "WebSockets", "RAG", "Claude Code"],
  },
];

export default function SkillsSection() {
  return (
    <Section id="skills" title="What I use">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3 lg:gap-10">
        {groups.map(({ label, items }, i) => (
          <Reveal key={label} delay={Math.min(i, 3) * 75}>
            <p className="mb-2 font-bold text-primary">{label}</p>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <Chip skill={item} key={item} variant="skill" />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
