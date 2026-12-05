import { Tag } from "@/shared/ui/tag";

type ExperienceStackProps = {
  stack: string[];
};

export function ExperienceStack({ stack }: ExperienceStackProps) {
  if (stack.length === 0) return null;

  return (
    <ul
      aria-label="Technologies utilisées"
      className="mt-5 flex flex-wrap gap-2"
    >
      {stack.map((tech) => (
        <li key={tech}>
          <Tag>{tech}</Tag>
        </li>
      ))}
    </ul>
  );
}
