import { skillCategories } from "@/entities/skill";
import { SkillCard } from "./skill-card";

export function SkillsGrid() {
  return (
    <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6">
      {skillCategories.map((category) => (
        <SkillCard key={category.id} category={category} />
      ))}
    </ul>
  );
}
