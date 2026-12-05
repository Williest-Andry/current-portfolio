import type { Project } from "@/entities/project";
import { Sheet, SheetTrigger } from "@/shared/ui/sheet";
import { ProjectDetail } from "./project-detail";
import { ProjectMedia } from "./project-media";
import { ProjectTagList } from "./project-tag-list";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { title, summary, image, initials, badges } = project;

  return (
    <Sheet>
      <article className="group relative flex h-full flex-col gap-4 rounded-2xl bg-muted p-4 ring-offset-2 ring-offset-background transition-transform duration-300 ease-out has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100 sm:p-6">
        <ProjectMedia
          src={image}
          alt={`Aperçu du projet ${title}`}
          initials={initials}
          sizes="(min-width: 640px) 520px, 100vw"
        />

        <div className="flex flex-1 flex-col gap-2">
          <h3 className="text-xl font-medium tracking-tight text-foreground">
            <SheetTrigger className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-2xl">
              {title}
            </SheetTrigger>
          </h3>
          <p className="text-base leading-relaxed text-muted-foreground">
            {summary}
          </p>
        </div>

        <ProjectTagList
          items={badges}
          label="Stack principal"
          className="pt-1"
        />
      </article>

      <ProjectDetail project={project} />
    </Sheet>
  );
}
