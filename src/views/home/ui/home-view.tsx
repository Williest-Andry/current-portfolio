import { Experience } from "@/widgets/experience";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";

export function HomeView() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Experience />
      </main>
    </>
  );
}
