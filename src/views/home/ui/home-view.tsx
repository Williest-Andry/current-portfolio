import { Education } from "@/widgets/education";
import { Experience } from "@/widgets/experience";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { Projects } from "@/widgets/projects";
import { Skills } from "@/widgets/skills";

export function HomeView() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
    </>
  );
}
