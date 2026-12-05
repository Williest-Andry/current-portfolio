import type { Project } from "@/entities/project";
import { SheetContent, SheetDescription, SheetTitle } from "@/shared/ui/sheet";
import { ProjectAbout } from "./project-about";
import { ProjectDetailFooter } from "./project-detail-footer";
import { ProjectDetailHeader } from "./project-detail-header";
import { ProjectLinks } from "./project-links";
import { ProjectMedia } from "./project-media";
import { ProjectTechnologies } from "./project-technologies";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { title, summary, image, initials, about, technologies, links } =
    project;

  return (
    <SheetContent
      side="right"
      showCloseButton={false}
      className="flex h-full w-full! flex-col gap-0! bg-background p-0! sm:max-w-lg!"
    >
      <ProjectDetailHeader />

      <div className="flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-8">
        <header className="space-y-3">
          <SheetTitle className="text-2xl font-bold tracking-tight text-foreground">
            {title}
          </SheetTitle>
          <SheetDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {summary}
          </SheetDescription>
        </header>

        <ProjectMedia
          src={image}
          alt={`Aperçu du projet ${title}`}
          initials={initials}
          sizes="(min-width: 640px) 450px, 100vw"
        />

        <ProjectAbout paragraphs={about} />
        <ProjectTechnologies technologies={technologies} />
        <ProjectLinks links={links} />
      </div>

      <ProjectDetailFooter link={links[0]} />
    </SheetContent>
  );
}
