import { Check } from "lucide-react";
import type { EducationMilestone } from "@/entities/education";
import { cn } from "@/shared/lib/utils";

type EducationMilestoneItemProps = {
  milestone: EducationMilestone;
  /** La ligne vers l'étape suivante est pleine seulement si les deux étapes sont validées. */
  connectorDone: boolean;
};

export function EducationMilestoneItem({
  milestone,
  connectorDone,
}: EducationMilestoneItemProps) {
  const { label, date, state } = milestone;
  const done = state === "done";

  return (
    <li className="group/step relative pb-6 pl-8 last:pb-0 sm:flex-1 sm:pb-0 sm:pl-0 sm:pr-4 sm:pt-8">
      {/* Ligne de liaison (verticale sur mobile, horizontale dès sm) */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-4 bottom-0 left-[7px] w-px group-last/step:hidden sm:top-[7px] sm:right-0 sm:bottom-auto sm:left-4 sm:h-px sm:w-auto",
          connectorDone ? "bg-foreground" : "bg-border",
        )}
      />

      {/* Marqueur */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 left-0 flex size-4 items-center justify-center rounded-full transition-transform duration-200 group-hover/step:scale-125 motion-reduce:transition-none motion-reduce:group-hover/step:scale-100 sm:top-0",
          done
            ? "bg-foreground text-background"
            : "animate-pulse border-2 border-dashed border-muted-foreground bg-background motion-reduce:animate-none",
        )}
      >
        {done && <Check className="size-3" strokeWidth={3} />}
      </span>

      <p className="font-mono text-xs text-muted-foreground sm:text-sm">
        {date}
      </p>
      <p
        className={cn(
          "mt-0.5 text-sm font-medium transition-colors sm:text-base",
          done ? "text-foreground" : "text-muted-foreground",
          "group-hover/step:text-foreground",
        )}
      >
        {label}
        <span className="sr-only">
          {done ? " (étape validée)" : " (en attente)"}
        </span>
      </p>
    </li>
  );
}
