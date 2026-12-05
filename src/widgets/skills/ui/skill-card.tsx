import type { SkillCategory, SkillSpan } from "@/entities/skill";
import { cn } from "@/shared/lib/utils";
import { SkillCardHeader } from "./skill-card-header";
import { SkillList } from "./skill-list";
import { SkillTags } from "./skill-tags";

const SPAN_CLASSES: Record<SkillSpan, string> = {
  full: "sm:col-span-2",
  half: "",
};

type SkillCardProps = {
  category: SkillCategory;
};

export function SkillCard({ category }: SkillCardProps) {
  const { id, title, items, display, span } = category;
  const titleId = `skill-${id}-title`;

  return (
    <li
      className={cn(
        "group flex flex-col gap-5 rounded-2xl bg-muted p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6",
        SPAN_CLASSES[span],
      )}
    >
      <SkillCardHeader id={id} title={title} count={items.length} />

      {display === "tags" ? (
        <SkillTags labelledBy={titleId} items={items} />
      ) : (
        <SkillList labelledBy={titleId} items={items} />
      )}
    </li>
  );
}
