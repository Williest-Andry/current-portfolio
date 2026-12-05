import { Building2 } from "lucide-react";
import type { ExperienceLink } from "@/entities/experience";

type ExperienceHeaderProps = {
  titleId: string;
  role: string;
  link?: ExperienceLink;
};

export function ExperienceHeader({
  titleId,
  role,
  link,
}: ExperienceHeaderProps) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <h3
        id={titleId}
        className="flex items-center gap-2 text-lg font-medium tracking-tight text-foreground sm:text-xl"
      >
        {role}
        <Building2
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </h3>

      {link && (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit font-mono text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
        >
          {link.label}
        </a>
      )}
    </div>
  );
}
