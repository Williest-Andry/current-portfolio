import { educations } from "@/entities/education";
import { EducationCard } from "./education-card";

export function EducationList() {
  return (
    <ul className="mt-10 space-y-5 sm:mt-14 sm:space-y-6">
      {educations.map((education) => (
        <EducationCard key={education.id} education={education} />
      ))}
    </ul>
  );
}
