import { Tag } from "@/shared/ui/tag";

type SkillTagsProps = {
  labelledBy: string;
  items: string[];
};

export function SkillTags({ labelledBy, items }: SkillTagsProps) {
  return (
    <ul aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          <Tag className="cursor-default text-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm">
            {item}
          </Tag>
        </li>
      ))}
    </ul>
  );
}
