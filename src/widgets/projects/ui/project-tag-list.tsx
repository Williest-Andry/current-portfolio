import { cn } from "@/shared/lib/utils";
import { Tag } from "@/shared/ui/tag";

type ProjectTagListProps = {
  items: string[];
  label: string;
  className?: string;
};

export function ProjectTagList({
  items,
  label,
  className,
}: ProjectTagListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
