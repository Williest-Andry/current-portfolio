import { buildPersonSchema } from "@/entities/profile";
import { JsonLd } from "@/shared/ui/json-ld";
import { Education } from "@/widgets/education";
import { Experience } from "@/widgets/experience";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { Languages } from "@/widgets/languages";
import { Projects } from "@/widgets/projects";
import { Skills } from "@/widgets/skills";

export function HomeView() {
  return (
    <>
      <JsonLd data={buildPersonSchema()} />
      <Header />
      <main className="flex-1">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Languages />
      </main>
      <Footer />
    </>
  );
}
