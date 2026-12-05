import { experiences } from "@/entities/experience";
import { ExperienceItem } from "./experience-item";

export function ExperienceTimeline() {
  return (
    <ol className="mt-10 sm:mt-14">
      {experiences.map((experience) => (
        <ExperienceItem key={experience.id} experience={experience} />
      ))}
    </ol>
  );
}
