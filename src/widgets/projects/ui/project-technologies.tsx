import { ProjectTagList } from "./project-tag-list";

type ProjectTechnologiesProps = {
  technologies: string[];
};

export function ProjectTechnologies({
  technologies,
}: ProjectTechnologiesProps) {
  return (
    <section>
      <h3 className="text-lg font-medium tracking-tight text-foreground">
        Technologies
      </h3>
      <ProjectTagList
        items={technologies}
        label="Technologies utilisées"
        className="mt-3"
      />
    </section>
  );
}
