import { Container } from "@/shared/ui/container";
import { Divider } from "@/shared/ui/divider";
import { SectionTitle } from "@/shared/ui/section-title";
import { ExperienceTimeline } from "./experience-timeline";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-16 pt-12 sm:pt-16 lg:pt-20"
    >
      <Container>
        <SectionTitle id="experience-title">
          Expérience professionnelle.
        </SectionTitle>
        <ExperienceTimeline />
        <Divider className="mt-12 sm:mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}
