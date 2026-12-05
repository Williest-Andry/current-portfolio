import { ArrowUpRight } from "lucide-react";
import type { ProjectLink } from "@/entities/project";

type ProjectDetailFooterProps = {
  link?: ProjectLink;
};

export function ProjectDetailFooter({ link }: ProjectDetailFooterProps) {
  if (!link) return null;

  return (
    <div className="border-t border-border bg-primary">
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 items-center justify-center gap-2 font-mono text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:h-16"
      >
        Ouvrir le projet
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}
