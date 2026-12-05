import { Code, Globe, Play, Smartphone, type LucideIcon } from "lucide-react";
import type { ProjectLink, ProjectLinkKind } from "@/entities/project";

const ICONS: Record<ProjectLinkKind, LucideIcon> = {
  demo: Globe,
  github: Code,
  apk: Smartphone,
  video: Play,
};

type ProjectLinksProps = {
  links: ProjectLink[];
};

export function ProjectLinks({ links }: ProjectLinksProps) {
  if (links.length === 0) return null;

  return (
    <section>
      <h3 className="text-lg font-medium tracking-tight text-foreground">
        Liens
      </h3>
      <ul className="mt-3 space-y-3">
        {links.map(({ kind, label, href }) => {
          const Icon = ICONS[kind];
          return (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground sm:text-base"
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
