import type { EducationMilestone } from "@/entities/education";
import { EducationMilestoneItem } from "./education-milestone";

type EducationMilestonesProps = {
  labelledBy: string;
  milestones: EducationMilestone[];
};

export function EducationMilestones({
  labelledBy,
  milestones,
}: EducationMilestonesProps) {
  return (
    <ol aria-labelledby={labelledBy} className="flex flex-col sm:flex-row">
      {milestones.map((milestone, index) => {
        const next = milestones[index + 1];
        const connectorDone =
          milestone.state === "done" && next?.state === "done";

        return (
          <EducationMilestoneItem
            key={milestone.id}
            milestone={milestone}
            connectorDone={connectorDone}
          />
        );
      })}
    </ol>
  );
}
