import Image from "next/image";

import { Project } from "../data/projects";
import Card from "./Card";
import Chip from "./Chip";

type ProjectCardProps = {
  project: Project;
  variant?: "grid" | "spatial";
};

export default function ProjectCard({ project, variant = "grid" }: ProjectCardProps) {
  const spatial = variant === "spatial";

  return (
    <Card className={`flex-1 ${spatial ? "h-full" : ""}`}>
      <div className="flex h-full flex-col">
        <div className="relative aspect-video w-full bg-base-200">
          <Image
            src={project.imageURI}
            alt={`${project.title} preview`}
            fill
            sizes={spatial ? "(max-width: 640px) 80vw, 26rem" : "(max-width: 1024px) 100vw, 28rem"}
            draggable={false}
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <h3 className="card-title font-display text-lg text-base-content">
            {project.title}
          </h3>
          <p
            className={`text-base leading-relaxed text-base-content/80 ${spatial ? "line-clamp-3" : ""}`}
          >
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {project.techStack.map((tech) => (
              <Chip skill={tech} key={tech} />
            ))}
          </div>
          <div className="card-actions mt-auto pt-1">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="btn btn-outline btn-sm max-sm:[--size:2.75rem] max-sm:[--fontsize:0.875rem] rounded-full max-sm:px-4"
            >
              Github
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                draggable={false}
                className="btn btn-outline btn-sm max-sm:[--size:2.75rem] max-sm:[--fontsize:0.875rem] rounded-full max-sm:px-4"
              >
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
