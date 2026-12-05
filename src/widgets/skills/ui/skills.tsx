import { Container } from "@/shared/ui/container";
import { Divider } from "@/shared/ui/divider";
import { SectionTitle } from "@/shared/ui/section-title";
import { SkillsGrid } from "./skills-grid";

export function Skills() {
  return (
    <section
      id="competences"
      aria-labelledby="competences-title"
      className="scroll-mt-16 pt-12 sm:pt-16 lg:pt-20"
    >
      <Container>
        <SectionTitle id="competences-title">Compétences.</SectionTitle>
        <p className="mt-3 text-base text-muted-foreground sm:text-lg">
          Technologies, outils et pratiques avec lesquels je travaille.
        </p>
        <SkillsGrid />
        <Divider className="mt-12 sm:mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}
