import {
  Lightbulb,
  Monitor,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  outils: Wrench,
  notions: Lightbulb,
};

type SkillCardHeaderProps = {
  id: string;
  title: string;
  count: number;
};

export function SkillCardHeader({ id, title, count }: SkillCardHeaderProps) {
  const Icon = ICONS[id] ?? Sparkles;

  return (
    <header className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-background text-foreground ring-1 ring-border transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <h3
          id={`skill-${id}-title`}
          className="text-xl font-medium tracking-tight text-foreground"
        >
          {title}
        </h3>
      </div>
      <span className="font-mono text-xs text-muted-foreground sm:text-sm">
        {count}
      </span>
    </header>
  );
}
