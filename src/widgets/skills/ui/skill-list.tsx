import { Check } from "lucide-react";

type SkillListProps = {
  labelledBy: string;
  items: string[];
};

export function SkillList({ labelledBy, items }: SkillListProps) {
  return (
    <ul
      aria-labelledby={labelledBy}
      className="grid gap-x-8 gap-y-3 sm:grid-cols-2"
    >
      {items.map((item) => (
        <li
          key={item}
          className="group/item flex cursor-default items-start gap-2 text-sm leading-relaxed text-body transition-transform duration-200 hover:translate-x-1 motion-reduce:transition-none motion-reduce:hover:translate-x-0 sm:text-base"
        >
          <Check
            className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover/item:text-success"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
