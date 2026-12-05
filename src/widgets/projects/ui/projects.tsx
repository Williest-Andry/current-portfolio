import { Container } from "@/shared/ui/container";
import { Divider } from "@/shared/ui/divider";
import { SectionTitle } from "@/shared/ui/section-title";
import { ProjectsGrid } from "./projects-grid";

export function Projects() {
  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="scroll-mt-16 pt-12 sm:pt-16 lg:pt-20"
    >
      <Container>
        <SectionTitle id="projets-title">Projets.</SectionTitle>
        <p className="mt-3 text-base text-muted-foreground sm:text-lg">
          Une sélection de projets sur lesquels j&apos;ai travaillé.
        </p>
        <ProjectsGrid />
        <Divider className="mt-12 sm:mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}
