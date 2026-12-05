import { projects } from "@/entities/project";
import { ProjectCard } from "./project-card";

export function ProjectsGrid() {
  return (
    <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6">
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
