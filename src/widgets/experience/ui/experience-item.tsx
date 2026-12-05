import type { Experience } from "@/entities/experience";
import { ExperienceHeader } from "./experience-header";
import { ExperienceHighlights } from "./experience-highlights";
import { ExperienceMarker } from "./experience-marker";
import { ExperienceMeta } from "./experience-meta";
import { ExperienceStack } from "./experience-stack";
import { ExperienceStatus } from "./experience-status";

type ExperienceItemProps = {
  experience: Experience;
};

export function ExperienceItem({ experience }: ExperienceItemProps) {
  const {
    id,
    role,
    company,
    location,
    period,
    summary,
    highlights,
    stack,
    link,
    status,
  } = experience;

  return (
    <li
      aria-labelledby={`${id}-title`}
      className="relative ml-[9px] border-l border-border pb-12 pl-6 last:pb-0 sm:pl-8"
    >
      <ExperienceMarker />
      <ExperienceHeader titleId={`${id}-title`} role={role} link={link} />
      <ExperienceMeta company={company} location={location} period={period} />

      <p className="mt-4 max-w-4xl text-base leading-relaxed text-body sm:text-lg">
        {summary}
      </p>

      <ExperienceHighlights highlights={highlights} />
      <ExperienceStack stack={stack} />
      <ExperienceStatus status={status} />
    </li>
  );
}
