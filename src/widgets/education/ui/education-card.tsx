import type { Education } from "@/entities/education";
import { EducationCourses } from "./education-courses";
import { EducationHeading } from "./education-heading";
import { EducationMilestones } from "./education-milestones";
import { EducationWatermark } from "./education-watermark";

type EducationCardProps = {
  education: Education;
};

export function EducationCard({ education }: EducationCardProps) {
  const { id, years, milestones, keyCourses } = education;
  const titleId = `${id}-title`;
  const milestonesId = `${id}-milestones`;

  return (
    <li className="group relative overflow-hidden rounded-2xl bg-muted p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
      <EducationWatermark years={years} />

      <div className="relative flex flex-col gap-8">
        <EducationHeading titleId={titleId} education={education} />

        <div>
          <h4 id={milestonesId} className="sr-only">
            Étapes du parcours
          </h4>
          <EducationMilestones
            labelledBy={milestonesId}
            milestones={milestones}
          />
        </div>

        <EducationCourses courses={keyCourses} />
      </div>
    </li>
  );
}
