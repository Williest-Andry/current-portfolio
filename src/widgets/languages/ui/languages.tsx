import { Container } from "@/shared/ui/container";
import { Divider } from "@/shared/ui/divider";
import { SectionTitle } from "@/shared/ui/section-title";
import { LanguagesGrid } from "./languages-grid";

export function Languages() {
  return (
    <section
      id="langues"
      aria-labelledby="langues-title"
      className="scroll-mt-16 pt-12 sm:pt-16 lg:pt-20"
    >
      <Container>
        <SectionTitle id="langues-title">Langues.</SectionTitle>
        <p className="mt-3 text-base text-muted-foreground sm:text-lg">
          Mes langues et mon niveau dans chacune.
        </p>
        <LanguagesGrid />
        <Divider className="mt-12 sm:mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}
