import { Container } from "@/shared/ui/container";
import { Divider } from "@/shared/ui/divider";
import { SectionTitle } from "@/shared/ui/section-title";
import { EducationList } from "./education-list";

export function Education() {
  return (
    <section
      id="formation"
      aria-labelledby="formation-title"
      className="scroll-mt-16 pt-12 sm:pt-16 lg:pt-20"
    >
      <Container>
        <SectionTitle id="formation-title">Formation.</SectionTitle>
        <p className="mt-3 text-base text-muted-foreground sm:text-lg">
          Mon parcours académique.
        </p>
        <EducationList />
        <Divider className="mt-12 sm:mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}
